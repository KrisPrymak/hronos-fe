import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { timeTrackingApiService } from "../time-tracking-api-service";
import { TIME_TRACKING_NOTIFICATIONS } from "../time-tracking-notifications";
import { TIME_TRACKING_KEYS } from "../time-tracking-url";

import type {
  CreateTimeTrackingDto,
  UpdateTimeTrackingDto,
} from "../time-tracking-types";

import { getNotificationApi } from "@/shared/helpers/utils/notification-api";
import { extractErrorMessage } from "@/shared/helpers/utils/notification-helper";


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
  const notificationApi = getNotificationApi();

  const { trigger: createTimeTracking } = useSWRMutation(
    TIME_TRACKING_KEYS.createTimeTracking,
    createTimeTrackingRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: TIME_TRACKING_NOTIFICATIONS.createTimeTrackingSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([TIME_TRACKING_KEYS.getTimeTracking]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          TIME_TRACKING_NOTIFICATIONS.createTimeTrackingError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при создании записи времени",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: updateTimeTracking } = useSWRMutation(
    TIME_TRACKING_KEYS.updateTimeTracking,
    updateTimeTrackingRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: TIME_TRACKING_NOTIFICATIONS.updateTimeTrackingSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([TIME_TRACKING_KEYS.getTimeTracking]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          TIME_TRACKING_NOTIFICATIONS.updateTimeTrackingError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при обновлении записи времени",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: deleteTimeTracking } = useSWRMutation(
    TIME_TRACKING_KEYS.deleteTimeTracking,
    deleteTimeTrackingRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: TIME_TRACKING_NOTIFICATIONS.deleteTimeTrackingSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([TIME_TRACKING_KEYS.getTimeTracking]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          TIME_TRACKING_NOTIFICATIONS.deleteTimeTrackingError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при удалении записи времени",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  return {
    createTimeTracking,
    updateTimeTracking,
    deleteTimeTracking,
  };
};
