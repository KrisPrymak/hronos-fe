import { notification } from "antd";
import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { departmentsApiService } from "../departments-api-service";
import { DEPARTMENTS_NOTIFICATIONS } from "../departments-notifications";
import { DEPARTMENTS_KEYS } from "../departments-url";

import type { CreateUpdateDepartmentDto } from "../departments-types";

async function createDepartmentRequest(
  _url: string,
  { arg }: { arg: CreateUpdateDepartmentDto }
) {
  return departmentsApiService.createDepartment(arg);
}

async function updateDepartmentRequest(
  _url: string,
  { arg }: { arg: { id: number; data: CreateUpdateDepartmentDto } }
) {
  return departmentsApiService.updateDepartment(arg.id, arg.data);
}

async function deleteDepartmentRequest(_url: string, { arg }: { arg: number }) {
  return departmentsApiService.deleteDepartment(arg);
}

export const useDepartmentsMutations = () => {
  const { mutate } = useSWRConfig();

  const { trigger: createDepartment } = useSWRMutation(
    DEPARTMENTS_KEYS.createDepartment,
    createDepartmentRequest,
    {
      onSuccess: () => {
        notification.success({
          message: DEPARTMENTS_NOTIFICATIONS.createDepartmentSuccess,
        });
        mutate([DEPARTMENTS_KEYS.getDepartments]);
      },
      onError: () => {
        notification.error({
          message: DEPARTMENTS_NOTIFICATIONS.createDepartmentError,
        });
      },
    }
  );

  const { trigger: updateDepartment } = useSWRMutation(
    DEPARTMENTS_KEYS.updateDepartment,
    updateDepartmentRequest,
    {
      onSuccess: () => {
        notification.success({
          message: DEPARTMENTS_NOTIFICATIONS.updateDepartmentSuccess,
        });
        mutate([DEPARTMENTS_KEYS.getDepartments]);
      },
      onError: () => {
        notification.error({
          message: DEPARTMENTS_NOTIFICATIONS.updateDepartmentError,
        });
      },
    }
  );

  const { trigger: deleteDepartment } = useSWRMutation(
    DEPARTMENTS_KEYS.deleteDepartment,
    deleteDepartmentRequest,
    {
      onSuccess: () => {
        notification.success({
          message: DEPARTMENTS_NOTIFICATIONS.deleteDepartmentSuccess,
        });
        mutate([DEPARTMENTS_KEYS.getDepartments]);
      },
      onError: () => {
        notification.error({
          message: DEPARTMENTS_NOTIFICATIONS.deleteDepartmentError,
        });
      },
    }
  );

  return {
    createDepartment,
    updateDepartment,
    deleteDepartment,
  };
};
