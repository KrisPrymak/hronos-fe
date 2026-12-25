import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { usersApiService } from "../users-api-service";
import { USERS_NOTIFICATIONS } from "../users-notifications";
import { USERS_KEYS } from "../users-url";

import type { CreateUserDto, UpdateUserDto } from "../users-types";

import {
  getSafeNotificationApi,
  extractErrorMessage,
} from "@/shared/helpers/utils/notification-helper";

async function createUserRequest(
  _url: string,
  { arg }: { arg: CreateUserDto }
) {
  return usersApiService.createUser(arg);
}

async function updateUserRequest(
  _url: string,
  { arg }: { arg: { id: string; data: UpdateUserDto } }
) {
  return usersApiService.updateUser(arg.id, arg.data);
}

async function deleteUserRequest(_url: string, { arg }: { arg: string }) {
  return usersApiService.deleteUser(arg);
}

export const useUsersMutations = () => {
  const { mutate } = useSWRConfig();
  const notificationApi = getSafeNotificationApi();

  const { trigger: createUser } = useSWRMutation(
    USERS_KEYS.createUser,
    createUserRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: USERS_NOTIFICATIONS.createUserSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        void mutate((key) => Array.isArray(key) && key[0] === USERS_KEYS.getUsers);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          USERS_NOTIFICATIONS.createUserError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при создании пользователя",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: updateUser } = useSWRMutation(
    USERS_KEYS.updateUser,
    updateUserRequest,
    {
      onSuccess: (_data, _key, config) => {
        notificationApi.success({
          message: USERS_NOTIFICATIONS.updateUserSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        void mutate((key) => Array.isArray(key) && key[0] === USERS_KEYS.getUsers);
        // Получаем userId из аргументов, переданных в trigger
        const userId = (config as { arg?: { id: string } })?.arg?.id;
        if (userId) {
          mutate([USERS_KEYS.getUserById, userId]);
        }
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          USERS_NOTIFICATIONS.updateUserError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при обновлении данных профиля",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: deleteUser } = useSWRMutation(
    USERS_KEYS.deleteUser,
    deleteUserRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: USERS_NOTIFICATIONS.deleteUserSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        void mutate((key) => Array.isArray(key) && key[0] === USERS_KEYS.getUsers);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          USERS_NOTIFICATIONS.deleteUserError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при удалении пользователя",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  return {
    createUser,
    updateUser,
    deleteUser,
  };
};
