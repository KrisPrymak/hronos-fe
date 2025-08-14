import useSWR from "swr";

import { feedbackApiService } from "../feedback-api-service";
import { FEEDBACK_KEYS } from "../feedback-url";

export const useFeedbackQuery = () => {
  const { data, isLoading } = useSWR([FEEDBACK_KEYS.getFeedback], () =>
    feedbackApiService.getFeedback()
  );

  return {
    isLoading,
    feedback: data,
  };
};

export const useFeedbackByIdQuery = (id: number) => {
  const { data, isLoading } = useSWR([FEEDBACK_KEYS.getFeedbackById, id], () =>
    feedbackApiService.getFeedbackById(id)
  );

  return {
    isLoading,
    feedback: data,
  };
};

export const useUnreadFeedbackQuery = () => {
  const { data, isLoading } = useSWR([FEEDBACK_KEYS.getUnreadFeedback], () =>
    feedbackApiService.getUnreadFeedback()
  );

  return {
    isLoading,
    unreadFeedback: data,
  };
};
