import { useNavigate } from "react-router-dom";
import useSWRMutation from "swr/mutation";

import { authApiService } from "../auth-api-service";
import { AUTH_NOTIFICATIONS } from "../auth-notifications";
import { AUTH_KEYS } from "../auth-url";

import type { AccountTokens } from "$shared/types/account-tokens";
import type { LoginDto, RegisterDto } from "../auth-types";

import { setAuthTokens } from "$shared/helpers/utils/get-auth-token";
import { getNotificationApi } from "@/shared/helpers/utils/notification-api";

async function registerRequest(_url: string, { arg }: { arg: RegisterDto }) {
  return authApiService.register(arg);
}

async function loginRequest(_url: string, { arg }: { arg: LoginDto }) {
  return authApiService.login(arg);
}

export const useAuthMutations = () => {
  const navigate = useNavigate();
  const notificationApi = getNotificationApi();

  const { trigger: register, isMutating: isRegistering } = useSWRMutation(
    AUTH_KEYS.register,
    registerRequest,
    {
      onSuccess: (data) => {
        // Обрабатываем разные форматы ответа от бекенда
        let tokens: AccountTokens;

        if (typeof data === "string") {
          // Если бекенд возвращает просто строку токена
          tokens = {
            accessToken: data,
            refreshToken: "", // Refresh token может быть в другом месте или отсутствовать
          };
        } else if (data && typeof data === "object") {
          // Если бекенд возвращает объект
          tokens = {
            accessToken:
              (data as AccountTokens).accessToken ||
              (data as { token?: string }).token ||
              "",
            refreshToken:
              (data as AccountTokens).refreshToken ||
              (data as { refresh_token?: string }).refresh_token ||
              "",
          };
        } else {
          notificationApi.error({
            message: "Ошибка: неверный формат ответа от сервера",
            placement: "topLeft",
            duration: 4.5,
          });
          return;
        }

        if (!tokens.accessToken) {
          notificationApi.error({
            message: "Ошибка: токен не получен от сервера",
            placement: "topLeft",
            duration: 4.5,
          });
          return;
        }

        setAuthTokens(tokens);
        notificationApi.success({
          message: AUTH_NOTIFICATIONS.registerSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        navigate("/");
      },
      onError: (error: unknown) => {
        const axiosError = error as {
          response?: { status?: number; data?: { message?: string } };
        };
        const status = axiosError?.response?.status;
        const errorMessage =
          axiosError?.response?.data?.message ||
          AUTH_NOTIFICATIONS.registerError;

        const finalMessage =
          status === 409 ? AUTH_NOTIFICATIONS.registerConflict : errorMessage;

        notificationApi.error({
          message: finalMessage,
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: login, isMutating: isLoggingIn } = useSWRMutation(
    AUTH_KEYS.login,
    loginRequest,
    {
      onSuccess: (data) => {
        // Обрабатываем разные форматы ответа от бекенда
        let tokens: AccountTokens;

        if (typeof data === "string") {
          // Если бекенд возвращает просто строку токена
          tokens = {
            accessToken: data,
            refreshToken: "", // Refresh token может быть в другом месте или отсутствовать
          };
        } else if (data && typeof data === "object") {
          // Если бекенд возвращает объект
          tokens = {
            accessToken:
              (data as AccountTokens).accessToken ||
              (data as { token?: string }).token ||
              "",
            refreshToken:
              (data as AccountTokens).refreshToken ||
              (data as { refresh_token?: string }).refresh_token ||
              "",
          };
        } else {
          notificationApi.error({
            message: "Ошибка: неверный формат ответа от сервера",
            placement: "topLeft",
            duration: 4.5,
          });
          return;
        }

        if (!tokens.accessToken) {
          notificationApi.error({
            message: "Ошибка: токен не получен от сервера",
            placement: "topLeft",
            duration: 4.5,
          });
          return;
        }

        setAuthTokens(tokens);
        notificationApi.success({
          message: AUTH_NOTIFICATIONS.loginSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        navigate("/");
      },
      onError: (error: unknown) => {
        const axiosError = error as {
          response?: { status?: number; data?: { message?: string } };
        };
        const errorMessage =
          axiosError?.response?.data?.message || AUTH_NOTIFICATIONS.loginError;

        notificationApi.error({
          message: errorMessage,
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  return {
    register,
    login,
    isRegistering,
    isLoggingIn,
  };
};
