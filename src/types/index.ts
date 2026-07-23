export interface User {
  id: string;
  email: string;
  fullName: string;
  role: string;
  avatarUrl: string | null;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface SignupPayload {
  fullName: string;
  email: string;
  password: string;
}

export interface Workspace {
  id: string;
  name: string;
  plan: 'Starter' | 'Professional' | 'Enterprise';
}
