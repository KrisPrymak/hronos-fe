import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { departmentsApiService } from "../departments-api-service";
import { DEPARTMENTS_NOTIFICATIONS } from "../departments-notifications";
import { DEPARTMENTS_KEYS } from "../departments-url";

import type { CreateUpdateDepartmentDto } from "../departments-types";

import { getNotificationApi } from "@/shared/helpers/utils/notification-api";
import { extractErrorMessage } from "@/shared/helpers/utils/notification-helper";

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
  const notificationApi = getNotificationApi();

  const { trigger: createDepartment } = useSWRMutation(
    DEPARTMENTS_KEYS.createDepartment,
    createDepartmentRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: DEPARTMENTS_NOTIFICATIONS.createDepartmentSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([DEPARTMENTS_KEYS.getDepartments]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          DEPARTMENTS_NOTIFICATIONS.createDepartmentError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при создании департамента",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: updateDepartment } = useSWRMutation(
    DEPARTMENTS_KEYS.updateDepartment,
    updateDepartmentRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: DEPARTMENTS_NOTIFICATIONS.updateDepartmentSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([DEPARTMENTS_KEYS.getDepartments]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          DEPARTMENTS_NOTIFICATIONS.updateDepartmentError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при обновлении департамента",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: deleteDepartment } = useSWRMutation(
    DEPARTMENTS_KEYS.deleteDepartment,
    deleteDepartmentRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: DEPARTMENTS_NOTIFICATIONS.deleteDepartmentSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([DEPARTMENTS_KEYS.getDepartments]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          DEPARTMENTS_NOTIFICATIONS.deleteDepartmentError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при удалении департамента",
          placement: "topLeft",
          duration: 4.5,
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
