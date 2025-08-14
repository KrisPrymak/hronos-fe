export type TimeTracking = {
  id: number;
  date: string;
  hours: number;
  userId: number;
  projectId: number;
  // TODO: в нест приложении убрать user и/или project поле, оно лишнее
};

export type CreateTimeTrackingDto = Omit<TimeTracking, "id">;

export type UpdateTimeTrackingDto = Pick<TimeTracking, "hours" | "date">;
