import axios from "axios";

import { BaseUrl } from "../base-url";

import type { ErrorResponse } from "./base-api-types";
import type { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios";

import { clearAuthTokens, getAuthHeader } from "$shared/helpers/utils/get-auth-token";

export type CustomError = Error | AxiosError<ErrorResponse>;

export class BaseApiService {
  protected readonly axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: BaseUrl.API,
      timeout: 30000,
      headers: {
        Accept: "application/json",
      },
      //   withCredentials: true,
    });

    this.axiosInstance.interceptors.request.use((config) => {
      if (!config.url?.startsWith("/auth/")) {
        const authorization = getAuthHeader()?.Authorization;
        if (authorization) {
          config.headers.set("Authorization", authorization);
        }
      }
      return config;
    });
  }

  handleErrorApi(error: AxiosError<ErrorResponse>) {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      !error.config?.url?.startsWith("/auth/")
    ) {
      const currentAuthorization = getAuthHeader()?.Authorization;
      if (currentAuthorization && error.config?.headers.get("Authorization") === currentAuthorization) {
        clearAuthTokens();
        window.location.replace("/login");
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
      this.handleErrorApi(error as AxiosError<ErrorResponse>);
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
