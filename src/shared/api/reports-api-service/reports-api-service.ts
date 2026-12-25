import { BaseApiService } from "../base-api-service/base-api-service";

import type { FeedbackReportRow, ProjectReportRow, UserReportRow } from "./reports-types";

import { REPORTS_URL } from "./reports-url";

class ReportsApiService extends BaseApiService {
  async getUsersCsv() {
    return this.get<string>(REPORTS_URL.usersCsv);
  }

  getUsersJson() {
    return this.get<UserReportRow[]>(REPORTS_URL.usersJson);
  }

  getProjectsCsv() {
    return this.get<string>(REPORTS_URL.projectsCsv);
  }

  getProjectsJson() {
    return this.get<ProjectReportRow[]>(REPORTS_URL.projectsJson);
  }

  getFeedbackCsv() {
    return this.get<string>(REPORTS_URL.feedbackCsv);
  }

  getFeedbackJson() {
    return this.get<FeedbackReportRow[]>(REPORTS_URL.feedbackJson);
  }
}

export const reportsApiService = new ReportsApiService();
