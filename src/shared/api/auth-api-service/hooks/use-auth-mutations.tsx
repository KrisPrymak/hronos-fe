import { notification } from "antd";
import { useNavigate } from "react-router-dom";
import useSWRMutation from "swr/mutation";

import { authApiService } from "../auth-api-service";
import { AUTH_NOTIFICATIONS } from "../auth-notifications";
import { AUTH_KEYS } from "../auth-url";

import type { LoginDto, RegisterDto } from "../auth-types";

import { setAuthTokens } from "$shared/helpers/utils/get-auth-token";

async function registerRequest(_url: string, { arg }: { arg: RegisterDto }) {
  return authApiService.register(arg);
}

async function loginRequest(_url: string, { arg }: { arg: LoginDto }) {
  return authApiService.login(arg);
}

export const useAuthMutations = () => {
  const navigate = useNavigate();

  const { trigger: register, isMutating: isRegistering } = useSWRMutation(
    AUTH_KEYS.register,
    registerRequest,
    {
      onSuccess: (data) => {
        setAuthTokens(data);
        notification.success({
          message: AUTH_NOTIFICATIONS.registerSuccess,
        });
        navigate("/");
      },
      onError: (error: unknown) => {
        const status = (error as { response?: { status?: number } })?.response
          ?.status;
        if (status === 409) {
          notification.error({
            message: AUTH_NOTIFICATIONS.registerConflict,
          });
        } else {
          notification.error({
            message: AUTH_NOTIFICATIONS.registerError,
          });
        }
      },
    }
  );

  const { trigger: login, isMutating: isLoggingIn } = useSWRMutation(
    AUTH_KEYS.login,
    loginRequest,
    {
      onSuccess: (data) => {
        setAuthTokens(data);
        notification.success({
          message: AUTH_NOTIFICATIONS.loginSuccess,
        });
        navigate("/");
      },
      onError: () => {
        notification.error({
          message: AUTH_NOTIFICATIONS.loginError,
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
