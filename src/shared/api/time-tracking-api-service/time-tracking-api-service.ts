import { BaseApiService } from "../base-api-service/base-api-service";

import { TIME_TRACKING_URL } from "./time-tracking-url";

import type {
  CreateTimeTrackingDto,
  TimeTracking,
  UpdateTimeTrackingDto,
} from "./time-tracking-types";

class TimeTrackingApiService extends BaseApiService {
  async getMyTimeTracking() {
    return this.get<TimeTracking[]>(TIME_TRACKING_URL.myTimeTracking);
  }

  async getTimeTrackingByUserId(userId: number) {
    return this.get<TimeTracking[]>(
      TIME_TRACKING_URL.timeTrackingByUserId(userId)
    );
  }

  async getTimeTrackingByProjectId(projectId: number) {
    return this.get<TimeTracking[]>(
      TIME_TRACKING_URL.timeTrackingByProjectId(projectId)
    );
  }

  async updateTimeTracking(id: number, timeTracking: UpdateTimeTrackingDto) {
    return this.put<void>(TIME_TRACKING_URL.timeTrackingById(id), timeTracking);
  }

  async deleteTimeTracking(id: number) {
    return this.delete<void>(TIME_TRACKING_URL.timeTrackingById(id));
  }

  async createTimeTracking(timeTracking: CreateTimeTrackingDto) {
    return this.post<void>(TIME_TRACKING_URL.timeTracking, timeTracking);
  }
}

export const timeTrackingApiService = new TimeTrackingApiService();
