export const TIME_TRACKING_URL = {
  timeTracking: "/time-tracking",
  timeTrackingById: (id: number) => `/time-tracking/${id}`,
  timeTrackingByUserId: (userId: number) => `/time-tracking/user/${userId}`,
  timeTrackingByProjectId: (projectId: number) =>
    `/time-tracking/project/${projectId}`,
};

export const TIME_TRACKING_KEYS = {
  getTimeTracking: "getTimeTracking",
  getTimeTrackingByUserId: "getTimeTrackingByUserId",
  getTimeTrackingByProjectId: "getTimeTrackingByProjectId",
  updateTimeTracking: "updateTimeTracking",
  deleteTimeTracking: "deleteTimeTracking",
  createTimeTracking: "createTimeTracking",
};
