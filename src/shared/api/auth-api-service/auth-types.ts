import type { AccountTokens } from "$shared/types/account-tokens";

export type RegisterDto = {
  name: string;
  email: string;
  password: string;
  departmentId: number;
  positionId: string;
};

export type LoginDto = {
  email: string;
  password: string;
};

export type ForgotPasswordDto = {
  email: string;
};

export type ForgotPasswordResponse = {
  token: string;
  message: string;
};

export type ResetPasswordDto = {
  token: string;
  newPassword: string;
};

export type AuthResponse = AccountTokens;
