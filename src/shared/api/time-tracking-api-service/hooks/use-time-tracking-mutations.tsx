import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { timeTrackingApiService } from "../time-tracking-api-service";
import { TIME_TRACKING_NOTIFICATIONS } from "../time-tracking-notifications";
import { TIME_TRACKING_KEYS } from "../time-tracking-url";

import type {
  CreateTimeTrackingDto,
  UpdateTimeTrackingDto,
} from "../time-tracking-types";

import { getUserId } from "@/shared/helpers/utils/get-auth-token";
import {
  showSuccessNotification,
  showErrorNotification,
} from "@/shared/helpers/utils/notification-helper";


async function createTimeTrackingRequest(
  _url: string,
  { arg }: { arg: CreateTimeTrackingDto }
) {
  return timeTrackingApiService.createTimeTracking(arg);
}

async function updateTimeTrackingRequest(
  _url: string,
  { arg }: { arg: { id: number; data: UpdateTimeTrackingDto } }
) {
  return timeTrackingApiService.updateTimeTracking(arg.id, arg.data);
}

async function deleteTimeTrackingRequest(
  _url: string,
  { arg }: { arg: number }
) {
  return timeTrackingApiService.deleteTimeTracking(arg);
}

export const useTimeTrackingMutations = () => {
  const { mutate } = useSWRConfig();
  const userId = getUserId();

  const { trigger: createTimeTracking, isMutating: isCreatePending } = useSWRMutation(
    TIME_TRACKING_KEYS.createTimeTracking,
    createTimeTrackingRequest,
    {
      onSuccess: () => {
        showSuccessNotification(
          TIME_TRACKING_NOTIFICATIONS.createTimeTrackingSuccess
        );
        void mutate([TIME_TRACKING_KEYS.getMyTimeTracking, userId]);
      },
      onError: (error: unknown) => {
        showErrorNotification(
          error,
          TIME_TRACKING_NOTIFICATIONS.createTimeTrackingError,
          "Ошибка при создании записи времени"
        );
      },
    }
  );

  const { trigger: updateTimeTracking, isMutating: isUpdatePending } = useSWRMutation(
    TIME_TRACKING_KEYS.updateTimeTracking,
    updateTimeTrackingRequest,
    {
      onSuccess: () => {
        showSuccessNotification(
          TIME_TRACKING_NOTIFICATIONS.updateTimeTrackingSuccess
        );
        void mutate([TIME_TRACKING_KEYS.getMyTimeTracking, userId]);
      },
      onError: (error: unknown) => {
        showErrorNotification(
          error,
          TIME_TRACKING_NOTIFICATIONS.updateTimeTrackingError,
          "Ошибка при обновлении записи времени"
        );
      },
    }
  );

  const { trigger: deleteTimeTracking, isMutating: isDeletePending } = useSWRMutation(
    TIME_TRACKING_KEYS.deleteTimeTracking,
    deleteTimeTrackingRequest,
    {
      onSuccess: () => {
        showSuccessNotification(
          TIME_TRACKING_NOTIFICATIONS.deleteTimeTrackingSuccess
        );
        void mutate([TIME_TRACKING_KEYS.getMyTimeTracking, userId]);
      },
      onError: (error: unknown) => {
        showErrorNotification(
          error,
          TIME_TRACKING_NOTIFICATIONS.deleteTimeTrackingError,
          "Ошибка при удалении записи времени"
        );
      },
    }
  );

  return {
    createTimeTracking,
    isCreatePending,
    updateTimeTracking,
    isUpdatePending,
    deleteTimeTracking,
    isDeletePending,
  };
};
