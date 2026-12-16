import { UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';
import type { Profile } from 'passport-google-oauth20';
import { OAUTH_STATE_COOKIE, OAuthStateStore } from '../oauth-state.js';
import { GoogleStrategy } from './google.strategy.js';

describe('GoogleStrategy', () => {
  let strategy: GoogleStrategy;

  beforeEach(() => {
    process.env.GOOGLE_CLIENT_ID = 'test-client-id';
    process.env.GOOGLE_CLIENT_SECRET = 'test-client-secret';
    process.env.GOOGLE_CALLBACK_URL =
      'http://localhost:3001/auth/google/callback';
    strategy = new GoogleStrategy();
  });

  it('maps a verified Google email onto the app user profile', () => {
    const user = strategy.validate('token', 'refresh', {
      id: 'google-1',
      displayName: 'Author',
      emails: [{ value: 'author@example.com', verified: true }],
    } as Profile);

    expect(user).toEqual({
      googleId: 'google-1',
      email: 'author@example.com',
      name: 'Author',
      emailVerified: true,
    });
  });

  it('does not treat a missing verified flag as true', () => {
    const user = strategy.validate('token', 'refresh', {
      id: 'google-1',
      displayName: 'Author',
      emails: [{ value: 'author@example.com' }],
    } as Profile);

    expect(user.emailVerified).toBe(false);
  });

  it('does not treat a string verified value as true', () => {
    const user = strategy.validate('token', 'refresh', {
      id: 'google-1',
      displayName: 'Author',
      emails: [{ value: 'author@example.com', verified: 'true' as never }],
    } as Profile);

    expect(user.emailVerified).toBe(false);
  });

  it('rejects a Google profile without an email', () => {
    expect(() =>
      strategy.validate('token', 'refresh', {
        id: 'google-1',
        displayName: 'Author',
        emails: [],
      } as Profile),
    ).toThrow(UnauthorizedException);
  });

  it('sends a signed state cookie and the same state to Google', () => {
    process.env.JWT_SECRET = 'test-jwt-secret';
    const cookies: Record<string, string> = {};
    const response = {
      cookie: vi.fn((name: string, value: string) => {
        cookies[name] = value;
      }),
      clearCookie: vi.fn(),
    };
    const redirect = vi.fn();
    const loginStrategy = new GoogleStrategy() as GoogleStrategy & {
      redirect: (location: string) => void;
      _stateStore: OAuthStateStore;
    };
    loginStrategy.redirect = redirect;

    loginStrategy.authenticate(
      { query: {}, res: response, cookies } as unknown as Request,
      {},
    );

    expect(loginStrategy._stateStore).toBeInstanceOf(OAuthStateStore);
    for (const path of ['/auth', '/api/auth']) {
      expect(response.cookie).toHaveBeenCalledWith(
        OAUTH_STATE_COOKIE,
        expect.any(String),
        expect.objectContaining({ httpOnly: true, sameSite: 'lax', path }),
      );
    }
    const location = new URL(redirect.mock.calls[0][0] as string);
    const state = location.searchParams.get('state');
    expect(state).toBeTruthy();
    expect(cookies[OAUTH_STATE_COOKIE]).toContain(`${state}.`);
    expect(cookies[OAUTH_STATE_COOKIE]).not.toBe(state);
  });

  it('does not exchange the Google code when the callback state is invalid', () => {
    process.env.JWT_SECRET = 'test-jwt-secret';
    const fail = vi.fn();
    const getOAuthAccessToken = vi.fn();
    const callbackStrategy = new GoogleStrategy() as GoogleStrategy & {
      fail: typeof fail;
      error: () => void;
      _oauth2: { getOAuthAccessToken: typeof getOAuthAccessToken };
    };
    callbackStrategy.fail = fail;
    callbackStrategy.error = vi.fn();
    callbackStrategy._oauth2.getOAuthAccessToken = getOAuthAccessToken;

    callbackStrategy.authenticate(
      {
        query: { code: 'attacker-code', state: 'attacker-state' },
        cookies: {},
        res: { cookie: vi.fn(), clearCookie: vi.fn() },
      } as unknown as Request,
      {},
    );

    expect(fail).toHaveBeenCalledWith(
      { message: '로그인 요청의 state를 확인할 수 없습니다.' },
      403,
    );
    expect(getOAuthAccessToken).not.toHaveBeenCalled();
  });
});
