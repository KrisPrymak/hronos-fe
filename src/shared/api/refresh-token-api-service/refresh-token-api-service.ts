import axios from "axios";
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
    } catch (error) {
      if (!this.justAuthenticated) {
        console.error("Failed to refresh token:", error);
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
    } catch (error) {
      console.error("Error while checking token expiration:", error);

      return true;
    }
  }

  private memoizedRefreshToken = mem(this.refreshToken, {
    maxAge: 10000,
  });

  refreshTokenInterceptor = async (
    config: AxiosRequestConfig
  ): Promise<InternalAxiosRequestConfig> => {
    config.headers = {
      ...config.headers,
      ...getAuthHeader(),
    };

    const accessToken = getAuthTokens()?.accessToken;

    if (
      config.url !== AUTHORIZATION_URL.refresh &&
      config.url !== AUTHORIZATION_URL.login &&
      accessToken &&
      this.isTokenExpired(accessToken)
    ) {
      try {
        await this.memoizedRefreshToken(getAuthTokens()?.refreshToken);
        config.headers = getAuthHeader();
      } catch (error) {
        console.error("Error refreshing token:", error);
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
