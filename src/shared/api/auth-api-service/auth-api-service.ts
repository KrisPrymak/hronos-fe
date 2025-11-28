import { BaseApiService } from "../base-api-service/base-api-service";

import { AUTH_URL } from "./auth-url";

import type {
  AuthResponse,
  LoginDto,
  RegisterDto,
  ForgotPasswordDto,
  ForgotPasswordResponse,
  ResetPasswordDto,
} from "./auth-types";

class AuthApiService extends BaseApiService {
  async register(data: RegisterDto) {
    return this.post<AuthResponse>(AUTH_URL.register, data);
  }

  async login(data: LoginDto) {
    return this.post<AuthResponse>(AUTH_URL.login, data);
  }

  async forgotPassword(data: ForgotPasswordDto) {
    return this.post<ForgotPasswordResponse>(AUTH_URL.forgotPassword, data);
  }

  async resetPassword(data: ResetPasswordDto) {
    return this.post<{ message: string }>(AUTH_URL.resetPassword, data);
  }
}

export const authApiService = new AuthApiService();
