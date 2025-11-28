import axios from "axios";

import { BaseUrl } from "../base-url";
import { refreshTokenApiService } from "../refresh-token-api-service/refresh-token-api-service";

import type { ErrorResponse } from "./base-api-types";
import type { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios";

import { clearAuthTokens } from "$shared/helpers/utils/get-auth-token";

export type CustomError = Error | AxiosError<ErrorResponse>;

export class BaseApiService {
  protected readonly axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: BaseUrl.API,
      headers: {
        Accept: "application/json",
      },
      //   withCredentials: true,
    });

    this.axiosInstance.interceptors.request.use(
      refreshTokenApiService.refreshTokenInterceptor,
      (error) => Promise.reject(error)
    );
  }

  handleErrorApi(error: AxiosError<ErrorResponse>, method?: string) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;

      if (status === 401) {
        // При ошибке 401 всегда перенаправляем на логин
        clearAuthTokens();
        window.location.href = "/login";
        return;
      }

      if (status === 403 && method === "GET") {
        window.location.href = "/no-access";
        return;
      }
    }
  }

  async get<TData>(
    endpoint: string,
    params?: Record<string, unknown>
  ): Promise<TData | undefined> {
    try {
      const response = await this.axiosInstance.get<TData>(endpoint, {
        params,
      });

      return response.data;
    } catch (error) {
      this.handleErrorApi(error as AxiosError<ErrorResponse>, "GET");
      throw error;
    }
  }

  async post<TData>(
    endpoint: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<TData> {
    try {
      const response = await this.axiosInstance.post<TData>(
        endpoint,
        data,
        config
      );

      return response.data;
    } catch (error) {
        this.handleErrorApi(error as AxiosError<ErrorResponse>);
      throw error;
    }
  }

  async patch<TData>(endpoint: string, data?: unknown): Promise<TData> {
    try {
      const response = await this.axiosInstance.patch<TData>(endpoint, data);

      return response.data;
    } catch (error) {
      this.handleErrorApi(error as AxiosError<ErrorResponse>);
      throw error;
    }
  }

  async put<TData>(
    endpoint: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<TData> {
    try {
      const response = await this.axiosInstance.put<TData>(
        endpoint,
        data,
        config
      );

      return response.data;
    } catch (error) {
      this.handleErrorApi(error as AxiosError<ErrorResponse>);
      throw error;
    }
  }

  async delete<TData>(endpoint: string, data?: unknown): Promise<TData> {
    try {
      const response = await this.axiosInstance.delete<TData>(endpoint, {
        data,
      });

      return response.data;
    } catch (error) {
      this.handleErrorApi(error as AxiosError<ErrorResponse>);
      throw error;
    }
  }
}
