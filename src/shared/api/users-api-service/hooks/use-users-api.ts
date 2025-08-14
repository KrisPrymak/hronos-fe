import useSWR from "swr";

import { usersApiService } from "../users-api-service";
import { USERS_KEYS } from "../users-url";

export const useUsersQuery = () => {
  const { data, isLoading } = useSWR([USERS_KEYS.getUsers], () =>
    usersApiService.getUsers()
  );

  return {
    isLoading,
    users: data?.users,
    total: data?.total,
    page: data?.page,
    limit: data?.limit,
    totalPages: data?.totalPages,
  };
};
