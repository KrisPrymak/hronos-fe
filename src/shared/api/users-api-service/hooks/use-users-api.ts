import useSWR from "swr";

import { usersApiService } from "../users-api-service";
import { USERS_KEYS } from "../users-url";

import type { User } from "../users-types";

const EMPTY_USERS: User[] = [];

export const useUsersQuery = () => {
  const { data, isLoading } = useSWR([USERS_KEYS.getUsers], () =>
    usersApiService.getUsers()
  );

  return { isLoading, users: data ?? EMPTY_USERS };
};

export const useUsersPageQuery = (page: number, limit: number) => {
  const { data, isLoading, error, mutate } = useSWR(
    [USERS_KEYS.getUsers, page, limit],
    () => usersApiService.getUsersPage(page, limit),
    { keepPreviousData: true }
  );

  return { data, isLoading, error, reload: mutate };
};

export const useUserByIdQuery = (id: string | null) => {
  const { data, isLoading } = useSWR(
    id ? [USERS_KEYS.getUserById, id] : null,
    () => (id ? usersApiService.getUserById(id) : Promise.resolve(undefined))
  );

  return {
    isLoading,
    user: data,
  };
};
