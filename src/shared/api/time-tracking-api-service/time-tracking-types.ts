export type TimeTracking = {
  id: number;
  date: string;
  hours: number;
  userId: number;
  projectId: number;
};

export type CreateTimeTrackingDto = Pick<TimeTracking, "projectId" | "date" | "hours">;

export type UpdateTimeTrackingDto = Pick<TimeTracking, "hours" | "date">;
