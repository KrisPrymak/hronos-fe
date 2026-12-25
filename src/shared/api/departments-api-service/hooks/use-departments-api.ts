import useSWR from "swr";

import { departmentsApiService } from "../departments-api-service";
import { DEPARTMENTS_KEYS } from "../departments-url";

export const useDepartmentsQuery = () => {
  const { data, isLoading, error, mutate } = useSWR([DEPARTMENTS_KEYS.getDepartments], () =>
    departmentsApiService.getDepartments()
  );

  return {
    isLoading,
    departments: data,
    error,
    reload: mutate,
  };
};

export const useDepartmentByIdQuery = (id: number) => {
  const { data, isLoading } = useSWR(
    [DEPARTMENTS_KEYS.getDepartmentById, id],
    () => departmentsApiService.getDepartmentById(id)
  );

  return {
    isLoading,
    department: data,
  };
};
