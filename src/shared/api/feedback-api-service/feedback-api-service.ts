import { BaseApiService } from "../base-api-service/base-api-service";

import { FEEDBACK_URL } from "./feedback-url";

import type { CreateFeedbackDto, Feedback } from "./feedback-types";

class FeedbackApiService extends BaseApiService {
  async getFeedback() {
    return this.get<Feedback[]>(FEEDBACK_URL.feedback);
  }

  async getFeedbackById(id: number) {
    return this.get<Feedback>(FEEDBACK_URL.feedbackById(id));
  }

  async getUnreadFeedback() {
    return this.get<Feedback>(FEEDBACK_URL.getUnreadFeedback);
  }

  async createFeedback(feedback: CreateFeedbackDto) {
    return this.post<void>(FEEDBACK_URL.feedback, feedback);
  }

  async deleteFeedback(id: number) {
    return this.delete<void>(FEEDBACK_URL.feedbackById(id));
  }

  async readFeedback(id: number) {
    return this.put<void>(FEEDBACK_URL.readFeedback(id));
  }

  async unreadFeedback(id: number) {
    return this.put<void>(FEEDBACK_URL.unreadFeedback(id));
  }
}

export const feedbackApiService = new FeedbackApiService();
