import useSWR from "swr";

import { usersApiService } from "../users-api-service";
import { USERS_KEYS } from "../users-url";

import type { User } from "../users-types";

const EMPTY_USERS: User[] = [];

export const useUsersQuery = () => {
  const { data, isLoading } = useSWR([USERS_KEYS.getUsers], () =>
    usersApiService.getUsers()
  );

  // TODO: Починить на беке приходит просто массив, а не постранично

  return {
    isLoading,
    users: data || EMPTY_USERS,
    // total: data?.total,
    // page: data?.page,
    // limit: data?.limit,
    // totalPages: data?.totalPages,
  };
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
