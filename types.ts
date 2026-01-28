export interface UserProfile {
  email: string;
  name?: string;
  avatarUrl?: string;
}

export enum LoginStep {
  EMAIL = 'EMAIL',
  PASSWORD = 'PASSWORD',
  SIGN_UP = 'SIGN_UP',
  PRICING = 'PRICING'
}

export interface ValidationState {
  isValid: boolean;
  message?: string;
}