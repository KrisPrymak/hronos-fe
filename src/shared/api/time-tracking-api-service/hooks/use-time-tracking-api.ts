import useSWR from "swr";

import { timeTrackingApiService } from "../time-tracking-api-service";
import { TIME_TRACKING_KEYS } from "../time-tracking-url";

export const useTimeTrackingQuery = () => {
  const { data, isLoading } = useSWR([TIME_TRACKING_KEYS.getTimeTracking], () =>
    timeTrackingApiService.getTimeTracking()
  );

  return {
    isLoading,
    timeTracking: data,
  };
};

export const useTimeTrackingByUserIdQuery = (userId: number) => {
  const { data, isLoading } = useSWR(
    [TIME_TRACKING_KEYS.getTimeTrackingByUserId, userId],
    () => timeTrackingApiService.getTimeTrackingByUserId(userId)
  );

  return {
    isLoading,
    timeTracking: data,
  };
};

export const useTimeTrackingByProjectIdQuery = (projectId: number) => {
  const { data, isLoading } = useSWR(
    [TIME_TRACKING_KEYS.getTimeTrackingByProjectId, projectId],
    () => timeTrackingApiService.getTimeTrackingByProjectId(projectId)
  );

  return {
    isLoading,
    timeTracking: data,
  };
};
