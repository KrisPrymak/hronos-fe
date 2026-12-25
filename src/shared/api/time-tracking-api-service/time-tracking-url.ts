export const TIME_TRACKING_URL = {
  timeTracking: "/time-tracking",
  myTimeTracking: "/time-tracking/my",
  timeTrackingById: (id: number) => `/time-tracking/${id}`,
  timeTrackingByUserId: (userId: number) => `/time-tracking/user/${userId}`,
  timeTrackingByProjectId: (projectId: number) =>
    `/time-tracking/project/${projectId}`,
};

export const TIME_TRACKING_KEYS = {
  getMyTimeTracking: "getMyTimeTracking",
  getTimeTrackingByUserId: "getTimeTrackingByUserId",
  getTimeTrackingByProjectId: "getTimeTrackingByProjectId",
  updateTimeTracking: "updateTimeTracking",
  deleteTimeTracking: "deleteTimeTracking",
  createTimeTracking: "createTimeTracking",
};
