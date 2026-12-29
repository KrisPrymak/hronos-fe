import { useNavigate } from "react-router-dom";
import useSWRMutation from "swr/mutation";

import { authApiService } from "../auth-api-service";
import { AUTH_NOTIFICATIONS } from "../auth-notifications";
import { AUTH_KEYS } from "../auth-url";

import type {
  LoginDto,
  RegisterDto,
  ForgotPasswordDto,
  ResetPasswordDto,
} from "../auth-types";

import { setAuthTokens } from "$shared/helpers/utils/get-auth-token";
import { getSafeNotificationApi } from "@/shared/helpers/utils/notification-helper";

async function registerRequest(_url: string, { arg }: { arg: RegisterDto }) {
  return authApiService.register(arg);
}

async function loginRequest(_url: string, { arg }: { arg: LoginDto }) {
  return authApiService.login(arg);
}

async function forgotPasswordRequest(
  _url: string,
  { arg }: { arg: ForgotPasswordDto }
) {
  return authApiService.forgotPassword(arg);
}

async function resetPasswordRequest(
  _url: string,
  { arg }: { arg: ResetPasswordDto }
) {
  return authApiService.resetPassword(arg);
}

export const useAuthMutations = () => {
  const navigate = useNavigate();
  const notificationApi = getSafeNotificationApi();

  const { trigger: register, isMutating: isRegistering } = useSWRMutation(
    AUTH_KEYS.register,
    registerRequest,
    {
      onSuccess: (data) => {
        if (typeof data !== "string" || !data.trim()) {
          notificationApi.error({ message: "Токен не получен от сервера" });
          return;
        }

        setAuthTokens({ accessToken: data.trim() });
        notificationApi.success({
          message: AUTH_NOTIFICATIONS.registerSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        navigate("/");
      },

    }
  );

  const { trigger: login, isMutating: isLoggingIn } = useSWRMutation(
    AUTH_KEYS.login,
    loginRequest,
    {
      onSuccess: (data) => {
        if (typeof data !== "string" || !data.trim()) {
          notificationApi.error({ message: "Токен не получен от сервера" });
          return;
        }

        setAuthTokens({ accessToken: data.trim() });
        notificationApi.success({
          message: AUTH_NOTIFICATIONS.loginSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        navigate("/");
      },
      onError: (error: unknown) => {
        const axiosError = error as {
          code?: string;
          response?: { status?: number; data?: { message?: string } };
        };
        const errorMessage =
          axiosError?.code === "ECONNABORTED" || axiosError?.code === "ETIMEDOUT"
            ? "Сервер не ответил вовремя. Попробуйте войти повторно."
            : !axiosError?.response
              ? "Не удалось связаться с сервером. Проверьте подключение и повторите попытку."
              : axiosError.response.status === 401
                ? AUTH_NOTIFICATIONS.loginError
                : axiosError.response.data?.message || "Не удалось выполнить вход. Попробуйте позже.";

        notificationApi.error({
          message: errorMessage,
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: forgotPassword, isMutating: isForgotPasswordLoading } =
    useSWRMutation(AUTH_KEYS.forgotPassword, forgotPasswordRequest, {
      onError: (error: unknown) => {
        const axiosError = error as {
          response?: { data?: { message?: string } };
        };
        const errorMessage =
          axiosError?.response?.data?.message ||
          "Ошибка при запросе сброса пароля";

        notificationApi.error({
          message: errorMessage,
          placement: "topLeft",
          duration: 4.5,
        });
      },
    });

  const { trigger: resetPassword, isMutating: isResetPasswordLoading } =
    useSWRMutation(AUTH_KEYS.resetPassword, resetPasswordRequest, {
      onSuccess: (data) => {
        notificationApi.success({
          message: "Пароль успешно изменен",
          description: data.message,
          placement: "topLeft",
          duration: 4.5,
        });
        navigate("/login");
      },
      onError: (error: unknown) => {
        const axiosError = error as {
          response?: { data?: { message?: string } };
        };
        const errorMessage =
          axiosError?.response?.data?.message ||
          "Ошибка при сбросе пароля";

        notificationApi.error({
          message: errorMessage,
          placement: "topLeft",
          duration: 4.5,
        });
      },
    });

  return {
    register,
    login,
    forgotPassword,
    resetPassword,
    isRegistering,
    isLoggingIn,
    isForgotPasswordLoading,
    isResetPasswordLoading,
  };
};
