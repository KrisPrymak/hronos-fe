import useSWR from "swr";

import { feedbackApiService } from "../feedback-api-service";
import { FEEDBACK_KEYS } from "../feedback-url";

export const useFeedbackQuery = (enabled = true) => {
  const { data, error, isLoading, mutate } = useSWR(
    enabled ? [FEEDBACK_KEYS.getFeedback] : null,
    () => feedbackApiService.getFeedback()
  );

  return {
    isLoading,
    feedback: data,
    error,
    reload: mutate,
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
