import type { Feedback } from "../feedback-api-service/feedback-types";
import type { Project } from "../projects-api-service/projects-types";
import type { User } from "../users-api-service/users-types";

export type UserReportRow = User & { department?: { name: string } };
export type ProjectReportRow = Project;
export type FeedbackReportRow = Feedback;

export type TimeReportRow = {
  userId: number;
  employee: string;
  projectId: number;
  project: string;
  hours: number;
};
