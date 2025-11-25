import axios, { AxiosHeaders } from "axios";
import { jwtDecode } from "jwt-decode";
import mem from "mem";

import {
  ACCESS_TOKEN_EXPIRE_THRESHOLD,
  AUTHORIZATION_URL,
  TIME_REFRESH_TOKEN,
} from "./refresh-token-constants";

import type { AccountTokens } from "$shared/types/account-tokens";
import type { AuthTokenData } from "./refresh-token-types";
import type { AxiosRequestConfig, InternalAxiosRequestConfig } from "axios";

import {
  clearAuthTokens,
  getAuthHeader,
  getAuthTokens,
  setAuthTokens,
} from "$shared/helpers/utils/get-auth-token";

class RefreshTokenApiService {
  private lastRefreshTime = 0;

  private justAuthenticated = false;

  setLastRefreshTime(value: number) {
    this.lastRefreshTime = value;
  }

  refreshToken = async (refreshToken?: string): Promise<AccountTokens> => {
    try {
      const timeRefresh = Date.now() - this.lastRefreshTime;
      if (timeRefresh < TIME_REFRESH_TOKEN) {
        const authTokens = getAuthTokens();
        if (authTokens) {
          return authTokens;
        }
      }

      if (!refreshToken || this.justAuthenticated) {
        throw new Error("No refresh token or just authenticated");
      }

      const response = await axios.post<AccountTokens>(
        AUTHORIZATION_URL.refresh,
        {
          refreshToken,
        }
      );

      const tokens = response.data;

      setAuthTokens(tokens);
      this.lastRefreshTime = Date.now();

      return response.data;
    } catch {
      if (!this.justAuthenticated) {
        clearAuthTokens();
        window.location.href = "/login";
      }

      return await Promise.reject(new Error("Refresh token error"));
    } finally {
      this.setJustAuthenticated(false);
    }
  };

  private isTokenExpired(token: string): boolean {
    try {
      if (!token) {
        throw new Error("no token");
      }
      const decoded = jwtDecode<AuthTokenData>(token || "");
      const nowUnix = Math.floor(Date.now());

      return decoded.exp < (nowUnix + ACCESS_TOKEN_EXPIRE_THRESHOLD) / 1000;
    } catch {
      return true;
    }
  }

  private memoizedRefreshToken = mem(this.refreshToken, {
    maxAge: 10000,
  });

  refreshTokenInterceptor = async (
    config: AxiosRequestConfig
  ): Promise<InternalAxiosRequestConfig> => {
    // Проверяем, является ли это публичным эндпоинтом (не требует токена)
    const isPublicEndpoint =
      config.url?.includes("/login") ||
      config.url?.includes("/register") ||
      config.url?.includes("/refresh") ||
      config.url?.includes("/auth/login") ||
      config.url?.includes("/auth/register") ||
      config.url === AUTHORIZATION_URL.login ||
      config.url === AUTHORIZATION_URL.join;

    // Инициализируем headers, если их нет
    if (!config.headers) {
      config.headers = {};
    }

    // Устанавливаем Content-Type для POST/PUT/PATCH запросов, если не установлен
    const headersObj = config.headers as Record<string, string>;
    if (
      (config.method === "post" ||
        config.method === "put" ||
        config.method === "patch") &&
      !headersObj["Content-Type"]
    ) {
      headersObj["Content-Type"] = "application/json";
    }

    // Для публичных эндпоинтов не добавляем токен
    if (isPublicEndpoint) {
      return config as InternalAxiosRequestConfig;
    }

    // Получаем токен и формируем заголовок Authorization
    const authHeader = getAuthHeader();
    if (authHeader && authHeader.Authorization) {
      // Правильно устанавливаем заголовок Authorization в формате "Bearer <token>"
      const authorizationValue = authHeader.Authorization;

      // Устанавливаем заголовок напрямую
      headersObj["Authorization"] = authorizationValue;

      // Также пробуем установить через AxiosHeaders, если доступен
      if (config.headers instanceof AxiosHeaders) {
        config.headers.set("Authorization", authorizationValue);
      }
    }

    const accessToken = getAuthTokens()?.accessToken;

    if (
      config.url !== AUTHORIZATION_URL.refresh &&
      config.url !== AUTHORIZATION_URL.login &&
      accessToken &&
      this.isTokenExpired(accessToken)
    ) {
      try {
        await this.memoizedRefreshToken(getAuthTokens()?.refreshToken);
        const updatedAuthHeader = getAuthHeader();
        if (updatedAuthHeader && updatedAuthHeader.Authorization) {
          const headersObj = config.headers as Record<string, string>;
          headersObj["Authorization"] = updatedAuthHeader.Authorization;
          if (config.headers instanceof AxiosHeaders) {
            config.headers.set(
              "Authorization",
              updatedAuthHeader.Authorization
            );
          }
        }
      } catch {
        // Ошибка обновления токена
      } finally {
        this.setJustAuthenticated(false);
      }
    }

    return config as InternalAxiosRequestConfig;
  };

  setJustAuthenticated(value: boolean) {
    this.justAuthenticated = value;
  }
}

export const refreshTokenApiService = new RefreshTokenApiService();
