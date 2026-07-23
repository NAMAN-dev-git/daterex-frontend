import type { AuthCredentials, SignupPayload, User } from '@/types';

// Mock authentication service.
// Wire this to FastAPI in a later milestone; the shape is intentionally close
// to a REST contract so swapping implementations is trivial.

const DEMO_USERS = [
  {
    id: 'usr_naman',
    email: 'naman@daterex.io',
    password: 'demo1234',
    fullName: 'Naman Sharma',
    role: 'Workspace Owner',
    avatarUrl: null,
  },
];

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function makeToken(userId: string) {
  return `mock.${userId}.${Date.now().toString(36)}`;
}

export const authService = {
  async login({ email, password }: AuthCredentials): Promise<{ user: User; token: string }> {
    await wait(650);
    const record = DEMO_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    );
    if (!record) {
      throw new Error('Incorrect email or password.');
    }
    const { password: _p, ...user } = record;
    return { user, token: makeToken(user.id) };
  },

  async signup(payload: SignupPayload): Promise<{ user: User; token: string }> {
    await wait(800);
    if (DEMO_USERS.some((u) => u.email.toLowerCase() === payload.email.toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }
    const user: User = {
      id: `usr_${Math.random().toString(36).slice(2, 10)}`,
      email: payload.email,
      fullName: payload.fullName,
      role: 'Workspace Owner',
      avatarUrl: null,
    };
    return { user, token: makeToken(user.id) };
  },

  async requestPasswordReset(email: string): Promise<{ ok: true }> {
    await wait(600);
    if (!email) throw new Error('Email is required.');
    return { ok: true };
  },
};
