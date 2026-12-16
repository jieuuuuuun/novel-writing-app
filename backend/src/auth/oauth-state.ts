import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import type { Request, Response } from 'express';

type StoreCallback = (err: Error | null, state?: string) => void;
type VerifyCallback = (
  err: Error | null,
  ok: boolean,
  info?: { message: string },
) => void;

export const OAUTH_STATE_COOKIE = 'oauth_state';
export const OAUTH_STATE_MAX_AGE_MS = 10 * 60 * 1000;
// Local Google callbacks use the backend path /auth/google/callback.
// Production callbacks use the Vercel proxy path /api/auth/google/callback.
export const OAUTH_STATE_COOKIE_PATHS = ['/auth', '/api/auth'] as const;
const CLOCK_SKEW_MS = 5_000;
const STATE_KEY_CONTEXT = 'arcnote-oauth-state-v1';

const usedStates = new Map<string, number>();

export type OAuthStateFailure =
  | 'missing'
  | 'malformed'
  | 'tampered'
  | 'expired'
  | 'mismatch'
  | 'reused';

type OAuthStateResult = { ok: true } | { ok: false; reason: OAuthStateFailure };

export function resetOAuthStateReplayCache(): void {
  usedStates.clear();
}

export function oauthStateCookieOptions(
  path: (typeof OAUTH_STATE_COOKIE_PATHS)[number],
  maxAge = OAUTH_STATE_MAX_AGE_MS,
) {
  return {
    httpOnly: true,
    // Lax is required. Strict would drop the cookie on Google's top-level redirect.
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path,
    maxAge,
  };
}

export function oauthStateClearOptions(
  path: (typeof OAUTH_STATE_COOKIE_PATHS)[number],
) {
  const { maxAge: _maxAge, ...options } = oauthStateCookieOptions(path);
  return options;
}

export function oauthStatePathCovers(cookiePath: string, requestPath: string): boolean {
  if (cookiePath === '/') {
    return requestPath.startsWith('/');
  }

  return requestPath === cookiePath || requestPath.startsWith(`${cookiePath}/`);
}

export function createOAuthState(): string {
  return randomBytes(32).toString('base64url');
}

export function sealOAuthState(
  state: string,
  issuedAt: number,
  secret: string,
): string {
  const payload = `${state}.${issuedAt}`;
  const signature = sign(payload, secret);
  return `${payload}.${signature}`;
}

export function readOAuthState(
  sealed: string | undefined,
  providedState: string | undefined,
  secret: string,
  now: number,
): OAuthStateResult {
  if (!sealed || !providedState) {
    return { ok: false, reason: 'missing' };
  }

  const parts = sealed.split('.');
  if (parts.length !== 3) {
    return { ok: false, reason: 'malformed' };
  }

  const [state, issuedAtText, signature] = parts;
  if (!state || !issuedAtText || !signature || !/^\d+$/.test(issuedAtText)) {
    return { ok: false, reason: 'malformed' };
  }

  const issuedAt = Number(issuedAtText);
  if (!Number.isSafeInteger(issuedAt)) {
    return { ok: false, reason: 'malformed' };
  }

  const expected = sign(`${state}.${issuedAt}`, secret);
  if (!safeEqual(signature, expected)) {
    return { ok: false, reason: 'tampered' };
  }

  if (issuedAt > now + CLOCK_SKEW_MS || now - issuedAt > OAUTH_STATE_MAX_AGE_MS) {
    return { ok: false, reason: 'expired' };
  }

  if (!safeEqual(state, providedState)) {
    return { ok: false, reason: 'mismatch' };
  }

  return { ok: true };
}

export function consumeOAuthState(state: string, now: number): boolean {
  pruneUsedStates(now);
  if (usedStates.has(state)) {
    return false;
  }

  usedStates.set(state, now + OAUTH_STATE_MAX_AGE_MS);
  return true;
}

export class OAuthStateStore {
  store(
    req: Request,
    metaOrCallback: object | StoreCallback,
    callback?: StoreCallback,
  ): void {
    const done = typeof metaOrCallback === 'function' ? metaOrCallback : callback;
    if (!done) {
      throw new Error('OAuth state store requires a callback.');
    }

    const response = responseOf(req);
    if (!response) {
      done(new Error('OAuth state cookie requires a response.'), undefined);
      return;
    }

    const state = createOAuthState();
    const sealed = sealOAuthState(state, Date.now(), requireJwtSecret());
    writeStateCookies(response, sealed);
    done(null, state);
  }

  verify(
    req: Request,
    providedState: string,
    metaOrCallback: object | VerifyCallback,
    callback?: VerifyCallback,
  ): void {
    const done = typeof metaOrCallback === 'function' ? metaOrCallback : callback;
    if (!done) {
      throw new Error('OAuth state verification requires a callback.');
    }

    const response = responseOf(req);
    if (response) {
      clearStateCookies(response);
    }

    const state = typeof providedState === 'string' ? providedState : undefined;
    const secret = requireJwtSecret();
    const now = Date.now();
    const candidates = readStateCookieValues(req);
    let failure: OAuthStateFailure = 'missing';

    for (const sealed of candidates) {
      const result = readOAuthState(sealed, state, secret, now);
      if (result.ok && state && consumeOAuthState(state, now)) {
        done(null, true);
        return;
      }

      failure = result.ok ? 'reused' : result.reason;
      if (failure === 'reused') {
        break;
      }
    }

    done(null, false, { message: failureMessage(failure) });
  }
}

function sign(payload: string, secret: string): string {
  return createHmac('sha256', stateKey(secret)).update(payload).digest('base64url');
}

function stateKey(secret: string): Buffer {
  return createHmac('sha256', secret).update(STATE_KEY_CONTEXT).digest();
}

function safeEqual(left: string, right: string): boolean {
  const leftBytes = Buffer.from(left);
  const rightBytes = Buffer.from(right);
  if (leftBytes.length !== rightBytes.length) {
    return false;
  }

  return timingSafeEqual(leftBytes, rightBytes);
}

function pruneUsedStates(now: number): void {
  for (const [state, expiresAt] of usedStates) {
    if (expiresAt <= now) {
      usedStates.delete(state);
    }
  }
}

function requireJwtSecret(): string {
  const value = process.env.JWT_SECRET?.trim();
  if (!value) {
    throw new Error('Missing required environment variable: JWT_SECRET');
  }

  return value;
}

function writeStateCookies(response: Response, sealed: string): void {
  for (const path of OAUTH_STATE_COOKIE_PATHS) {
    response.cookie(OAUTH_STATE_COOKIE, sealed, oauthStateCookieOptions(path));
  }
}

function clearStateCookies(response: Response): void {
  for (const path of OAUTH_STATE_COOKIE_PATHS) {
    response.clearCookie(OAUTH_STATE_COOKIE, oauthStateClearOptions(path));
  }
}

function responseOf(req: Request): Response | undefined {
  return req.res;
}

function readStateCookieValues(req: Request): string[] {
  const values: string[] = [];
  const header = req.headers?.cookie;

  if (typeof header === 'string') {
    for (const part of header.split(';')) {
      const separator = part.indexOf('=');
      if (separator < 0) {
        continue;
      }

      const name = part.slice(0, separator).trim();
      if (name !== OAUTH_STATE_COOKIE) {
        continue;
      }

      const raw = part.slice(separator + 1).trim();
      if (!raw) {
        continue;
      }

      try {
        values.push(decodeURIComponent(raw));
      } catch {
        values.push(raw);
      }
    }
  }

  const parsed: unknown = req.cookies?.[OAUTH_STATE_COOKIE];
  if (typeof parsed === 'string' && !values.includes(parsed)) {
    values.push(parsed);
  }

  return values;
}

function failureMessage(reason: OAuthStateFailure): string {
  switch (reason) {
    case 'missing':
      return '로그인 요청의 state를 확인할 수 없습니다.';
    case 'expired':
      return '로그인 요청이 만료되었습니다. 다시 로그인해 주세요.';
    case 'mismatch':
      return '로그인 요청의 state가 일치하지 않습니다.';
    case 'reused':
      return '로그인 요청의 state가 이미 사용되었습니다.';
    default:
      return '로그인 요청의 state가 올바르지 않습니다.';
  }
}
