import { BaseApiService } from "../base-api-service/base-api-service";

import { REPORTS_URL } from "./reports-url";

class ReportsApiService extends BaseApiService {
  async getUsersCsv() {
    return this.get<string>(REPORTS_URL.usersCsv);
  }

  getUsersJson() {
    return this.get<string>(REPORTS_URL.usersJson);
  }

  getProjectsCsv() {
    return this.get<string>(REPORTS_URL.projectsCsv);
  }

  getProjectsJson() {
    return this.get<string>(REPORTS_URL.projectsJson);
  }

  getFeedbackCsv() {
    return this.get<string>(REPORTS_URL.feedbackCsv);
  }

  getFeedbackJson() {
    return this.get<string>(REPORTS_URL.feedbackJson);
  }
}

export const reportsApiService = new ReportsApiService();
