import type { Request, Response } from 'express';
import {
  OAUTH_STATE_COOKIE,
  OAUTH_STATE_COOKIE_PATHS,
  OAUTH_STATE_MAX_AGE_MS,
  OAuthStateStore,
  consumeOAuthState,
  createOAuthState,
  oauthStateClearOptions,
  oauthStateCookieOptions,
  oauthStatePathCovers,
  readOAuthState,
  resetOAuthStateReplayCache,
  sealOAuthState,
} from './oauth-state.js';

const SECRET = 'test-jwt-secret';

describe('OAuth state', () => {
  const now = 1_700_000_000_000;

  beforeEach(() => {
    resetOAuthStateReplayCache();
    process.env.JWT_SECRET = SECRET;
  });

  it('accepts a signed state before it expires', () => {
    const state = createOAuthState();
    const sealed = sealOAuthState(state, now, SECRET);

    expect(readOAuthState(sealed, state, SECRET, now)).toEqual({ ok: true });
    expect(state).toHaveLength(43);
  });

  it('rejects a missing cookie or callback state', () => {
    const state = createOAuthState();
    const sealed = sealOAuthState(state, now, SECRET);

    expect(readOAuthState(undefined, state, SECRET, now)).toEqual({
      ok: false,
      reason: 'missing',
    });
    expect(readOAuthState(sealed, undefined, SECRET, now)).toEqual({
      ok: false,
      reason: 'missing',
    });
  });

  it('rejects a state that does not match the signed cookie', () => {
    const sealed = sealOAuthState(createOAuthState(), now, SECRET);

    expect(readOAuthState(sealed, createOAuthState(), SECRET, now)).toEqual({
      ok: false,
      reason: 'mismatch',
    });
  });

  it('rejects an expired state', () => {
    const state = createOAuthState();
    const sealed = sealOAuthState(state, now - OAUTH_STATE_MAX_AGE_MS - 1, SECRET);

    expect(readOAuthState(sealed, state, SECRET, now)).toEqual({
      ok: false,
      reason: 'expired',
    });
  });

  it('rejects a tampered signature', () => {
    const state = createOAuthState();
    const sealed = sealOAuthState(state, now, SECRET);
    const tampered = `${sealed.slice(0, -1)}${sealed.endsWith('a') ? 'b' : 'a'}`;

    expect(readOAuthState(tampered, state, SECRET, now)).toEqual({
      ok: false,
      reason: 'tampered',
    });
  });

  it('rejects a signed timestamp moved outside the validity window', () => {
    const state = createOAuthState();
    const sealed = sealOAuthState(state, now + 60_000, SECRET);

    expect(readOAuthState(sealed, state, SECRET, now)).toEqual({
      ok: false,
      reason: 'expired',
    });
  });

  it('rejects reuse of a state that already passed verification', () => {
    const state = createOAuthState();

    expect(consumeOAuthState(state, now)).toBe(true);
    expect(consumeOAuthState(state, now)).toBe(false);
  });

  it('uses a short-lived HttpOnly Lax cookie and Secure only in production', () => {
    const previous = process.env.NODE_ENV;
    process.env.NODE_ENV = 'test';

    for (const path of OAUTH_STATE_COOKIE_PATHS) {
      expect(oauthStateCookieOptions(path)).toEqual({
        httpOnly: true,
        sameSite: 'lax',
        secure: false,
        path,
        maxAge: OAUTH_STATE_MAX_AGE_MS,
      });
      expect(oauthStateClearOptions(path).path).toBe(oauthStateCookieOptions(path).path);
    }

    process.env.NODE_ENV = 'production';
    expect(oauthStateCookieOptions('/auth').secure).toBe(true);
    expect(oauthStateClearOptions('/api/auth')).toEqual({
      httpOnly: true,
      sameSite: 'lax',
      secure: true,
      path: '/api/auth',
    });

    if (previous === undefined) {
      delete process.env.NODE_ENV;
    } else {
      process.env.NODE_ENV = previous;
    }
  });

  it('covers the local backend callback and the Vercel proxy callback', () => {
    expect(oauthStatePathCovers('/auth', '/auth/google/callback')).toBe(true);
    expect(oauthStatePathCovers('/api/auth', '/api/auth/google/callback')).toBe(true);
    expect(oauthStatePathCovers('/api/auth', '/auth/google/callback')).toBe(false);
    expect(oauthStatePathCovers('/auth', '/api/auth/google/callback')).toBe(false);
  });
});

describe('OAuthStateStore', () => {
  beforeEach(() => {
    resetOAuthStateReplayCache();
    process.env.JWT_SECRET = SECRET;
    process.env.NODE_ENV = 'test';
  });

  it('stores a signed cookie without a session and accepts that state once', () => {
    const store = new OAuthStateStore();
    const cookies: Record<string, string> = {};
    const response = cookieResponse(cookies);
    const request = { res: response, cookies } as unknown as Request;
    let issued = '';

    store.store(request, (error, state) => {
      expect(error).toBeNull();
      issued = state ?? '';
    });

    request.cookies = { [OAUTH_STATE_COOKIE]: cookies[OAUTH_STATE_COOKIE] };
    const results: Array<{ ok?: boolean; message?: string }> = [];
    const capture = (
      _error: Error | null,
      ok: boolean,
      info?: { message: string },
    ) => {
      results.push({ ok, message: info?.message });
    };

    store.verify(request, issued, capture);
    store.verify(request, issued, capture);

    expect(results).toEqual([
      { ok: true, message: undefined },
      {
        ok: false,
        message: '로그인 요청의 state가 이미 사용되었습니다.',
      },
    ]);
    for (const path of OAUTH_STATE_COOKIE_PATHS) {
      expect(response.cookie).toHaveBeenCalledWith(
        OAUTH_STATE_COOKIE,
        expect.any(String),
        expect.objectContaining({ path }),
      );
      expect(response.clearCookie).toHaveBeenCalledWith(
        OAUTH_STATE_COOKIE,
        expect.objectContaining({ path }),
      );
    }
    expect(request).not.toHaveProperty('session');
  });

  it('clears the cookie and rejects a callback with the wrong state', () => {
    const store = new OAuthStateStore();
    const cookies: Record<string, string> = {};
    const response = cookieResponse(cookies);
    const request = { res: response, cookies } as unknown as Request;
    let issued = '';

    store.store(request, (_error, state) => {
      issued = state ?? '';
    });
    request.cookies = { [OAUTH_STATE_COOKIE]: cookies[OAUTH_STATE_COOKIE] };

    store.verify(request, `${issued}x`, (_error, ok, info) => {
      expect(ok).toBe(false);
      expect(info?.message).toBe('로그인 요청의 state가 일치하지 않습니다.');
    });
    for (const path of OAUTH_STATE_COOKIE_PATHS) {
      expect(response.clearCookie).toHaveBeenCalledWith(
        OAUTH_STATE_COOKIE,
        expect.objectContaining({
          httpOnly: true,
          sameSite: 'lax',
          path,
        }),
      );
    }
  });

  it('accepts the matching cookie when a leftover cookie is also present', () => {
    const store = new OAuthStateStore();
    const cookies: Record<string, string> = {};
    const response = cookieResponse(cookies);
    const request = { res: response, cookies, headers: {} } as unknown as Request;
    let issued = '';

    store.store(request, (_error, state) => {
      issued = state ?? '';
    });

    const current = cookies[OAUTH_STATE_COOKIE];
    const leftover = sealOAuthState(createOAuthState(), Date.now(), SECRET);
    request.headers = {
      cookie: `${OAUTH_STATE_COOKIE}=${leftover}; arcnote_locale=ko; ${OAUTH_STATE_COOKIE}=${current}`,
    };

    store.verify(request, issued, (_error, ok) => {
      expect(ok).toBe(true);
    });
  });
});

function cookieResponse(cookies: Record<string, string>): Response {
  return {
    cookie: vi.fn((name: string, value: string) => {
      cookies[name] = value;
    }),
    clearCookie: vi.fn(),
  } as unknown as Response;
}
