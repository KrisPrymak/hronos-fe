import { notification } from "antd";
import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { usersApiService } from "../users-api-service";
import { USERS_NOTIFICATIONS } from "../users-notifications";
import { USERS_KEYS } from "../users-url";

import type { CreateUserDto, UpdateUserDto } from "../users-types";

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

  const { trigger: createUser } = useSWRMutation(
    USERS_KEYS.createUser,
    createUserRequest,
    {
      onSuccess: () => {
        notification.success({
          message: USERS_NOTIFICATIONS.createUserSuccess,
        });
        mutate([USERS_KEYS.getUsers]);
      },
      onError: () => {
        notification.error({
          message: USERS_NOTIFICATIONS.createUserError,
        });
      },
    }
  );

  const { trigger: updateUser } = useSWRMutation(
    USERS_KEYS.updateUser,
    updateUserRequest,
    {
      onSuccess: () => {
        notification.success({
          message: USERS_NOTIFICATIONS.updateUserSuccess,
        });
        mutate([USERS_KEYS.getUsers]);
      },
      onError: () => {
        notification.error({
          message: USERS_NOTIFICATIONS.updateUserError,
        });
      },
    }
  );

  const { trigger: deleteUser } = useSWRMutation(
    USERS_KEYS.deleteUser,
    deleteUserRequest,
    {
      onSuccess: () => {
        notification.success({
          message: USERS_NOTIFICATIONS.deleteUserSuccess,
        });
        mutate([USERS_KEYS.getUsers]);
      },
      onError: () => {
        notification.error({
          message: USERS_NOTIFICATIONS.deleteUserError,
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
