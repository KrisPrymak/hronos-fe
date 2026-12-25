import useSWR from "swr";

import { timeTrackingApiService } from "../time-tracking-api-service";
import { TIME_TRACKING_KEYS } from "../time-tracking-url";

import { getUserId } from "@/shared/helpers/utils/get-auth-token";

export const useMyTimeTrackingQuery = () => {
  const userId = getUserId();
  const { data, isLoading, error, mutate } = useSWR(
    userId ? [TIME_TRACKING_KEYS.getMyTimeTracking, userId] : null,
    () => timeTrackingApiService.getMyTimeTracking()
  );

  return { isLoading, error, reload: mutate, timeTracking: data };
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
