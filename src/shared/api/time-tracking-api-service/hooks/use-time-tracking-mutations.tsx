import { notification } from "antd";
import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { timeTrackingApiService } from "../time-tracking-api-service";
import { TIME_TRACKING_NOTIFICATIONS } from "../time-tracking-notifications";
import { TIME_TRACKING_KEYS } from "../time-tracking-url";

import type {
  CreateTimeTrackingDto,
  UpdateTimeTrackingDto,
} from "../time-tracking-types";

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

  const { trigger: createTimeTracking } = useSWRMutation(
    TIME_TRACKING_KEYS.createTimeTracking,
    createTimeTrackingRequest,
    {
      onSuccess: () => {
        notification.success({
          message: TIME_TRACKING_NOTIFICATIONS.createTimeTrackingSuccess,
        });
        mutate([TIME_TRACKING_KEYS.getTimeTracking]);
      },
      onError: () => {
        notification.error({
          message: TIME_TRACKING_NOTIFICATIONS.createTimeTrackingError,
        });
      },
    }
  );

  const { trigger: updateTimeTracking } = useSWRMutation(
    TIME_TRACKING_KEYS.updateTimeTracking,
    updateTimeTrackingRequest,
    {
      onSuccess: () => {
        notification.success({
          message: TIME_TRACKING_NOTIFICATIONS.updateTimeTrackingSuccess,
        });
        mutate([TIME_TRACKING_KEYS.getTimeTracking]);
      },
      onError: () => {
        notification.error({
          message: TIME_TRACKING_NOTIFICATIONS.updateTimeTrackingError,
        });
      },
    }
  );

  const { trigger: deleteTimeTracking } = useSWRMutation(
    TIME_TRACKING_KEYS.deleteTimeTracking,
    deleteTimeTrackingRequest,
    {
      onSuccess: () => {
        notification.success({
          message: TIME_TRACKING_NOTIFICATIONS.deleteTimeTrackingSuccess,
        });
        mutate([TIME_TRACKING_KEYS.getTimeTracking]);
      },
      onError: () => {
        notification.error({
          message: TIME_TRACKING_NOTIFICATIONS.deleteTimeTrackingError,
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
