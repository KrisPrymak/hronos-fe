import { BaseApiService } from "../base-api-service/base-api-service";

import { AUTH_URL } from "./auth-url";

import type { AuthResponse, LoginDto, RegisterDto } from "./auth-types";

class AuthApiService extends BaseApiService {
  async register(data: RegisterDto) {
    return this.post<AuthResponse>(AUTH_URL.register, data);
  }

  async login(data: LoginDto) {
    return this.post<AuthResponse>(AUTH_URL.login, data);
  }
}

export const authApiService = new AuthApiService();
