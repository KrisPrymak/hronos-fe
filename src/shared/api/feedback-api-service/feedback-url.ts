export const FEEDBACK_URL = {
  feedback: "/feedback",
  feedbackById: (id: number) => `/feedback/${id}`,
  getUnreadFeedback: "/feedback/unread",
  readFeedback: (id: number) => `/feedback/${id}/read`,
  unreadFeedback: (id: number) => `/feedback/${id}/unread`,
};

export const FEEDBACK_KEYS = {
  getFeedback: "getFeedback",
  deleteFeedback: "deleteFeedback",
  createFeedback: "createFeedback",
  getFeedbackById: "getFeedbackById",
  getUnreadFeedback: "getUnreadFeedback",
  readFeedback: "readFeedback",
  unreadFeedback: "unreadFeedback",
};
