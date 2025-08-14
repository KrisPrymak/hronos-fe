export type FeedbackRating = 1 | 2 | 3 | 4 | 5;

export type Feedback = {
  id: number;
  rating: FeedbackRating;
  text: string;
  isRead: boolean;
  createdAt: string;
  userId: number;
  // TODO: Убрать user поле, так как есть userId, а также добавить необязательное поле updatedAt
};

export type CreateFeedbackDto = Pick<Feedback, "rating" | "text" | "userId">;
