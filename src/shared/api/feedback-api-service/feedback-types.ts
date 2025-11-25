export type FeedbackRating = 1 | 2 | 3 | 4 | 5;

export type FeedbackUser = {
  id: number;
  name: string;
  email: string;
  positionId: number;
  photo?: string;
  departmentId: number;
};

export type Feedback = {
  id: number;
  rating: FeedbackRating;
  text: string;
  isRead: boolean;
  createdAt: string;
  userId: number;
  user: FeedbackUser;
};

export type CreateFeedbackDto = Pick<Feedback, "rating" | "text">;
