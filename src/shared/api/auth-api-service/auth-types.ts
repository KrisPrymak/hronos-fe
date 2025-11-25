import type { AccountTokens } from "$shared/types/account-tokens";

export type RegisterDto = {
  name: string;
  email: string;
  departmentId: number;
  positionId: string;
};

export type LoginDto = {
  email: string;
};

export type AuthResponse = AccountTokens;
