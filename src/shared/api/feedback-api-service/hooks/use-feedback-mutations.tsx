import { notification } from "antd";
import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { feedbackApiService } from "../feedback-api-service";
import { FEEDBACK_NOTIFICATIONS } from "../feedback-notifications";
import { FEEDBACK_KEYS } from "../feedback-url";

import type { CreateFeedbackDto } from "../feedback-types";

async function createFeedbackRequest(
  _url: string,
  { arg }: { arg: CreateFeedbackDto }
) {
  return feedbackApiService.createFeedback(arg);
}

async function readFeedbackRequest(
  _url: string,
  { arg }: { arg: { id: number } }
) {
  return feedbackApiService.readFeedback(arg.id);
}

async function unreadFeedbackRequest(
  _url: string,
  { arg }: { arg: { id: number } }
) {
  return feedbackApiService.unreadFeedback(arg.id);
}

async function deleteFeedbackRequest(_url: string, { arg }: { arg: number }) {
  return feedbackApiService.deleteFeedback(arg);
}

export const useFeedbackMutations = () => {
  const { mutate } = useSWRConfig();

  const { trigger: createFeedback } = useSWRMutation(
    FEEDBACK_KEYS.createFeedback,
    createFeedbackRequest,
    {
      onSuccess: () => {
        notification.success({
          message: FEEDBACK_NOTIFICATIONS.createFeedbackSuccess,
        });
        mutate([FEEDBACK_KEYS.getFeedback]);
      },
      onError: () => {
        notification.error({
          message: FEEDBACK_NOTIFICATIONS.createFeedbackError,
        });
      },
    }
  );

  const { trigger: readFeedback } = useSWRMutation(
    FEEDBACK_KEYS.readFeedback,
    readFeedbackRequest,
    {
      onSuccess: () => {
        notification.success({
          message: FEEDBACK_NOTIFICATIONS.readFeedbackSuccess,
        });
        mutate([FEEDBACK_KEYS.getFeedback]);
      },
      onError: () => {
        notification.error({
          message: FEEDBACK_NOTIFICATIONS.readFeedbackError,
        });
      },
    }
  );

  const { trigger: unreadFeedback } = useSWRMutation(
    FEEDBACK_KEYS.unreadFeedback,
    unreadFeedbackRequest,
    {
      onSuccess: () => {
        notification.success({
          message: FEEDBACK_NOTIFICATIONS.unreadFeedbackSuccess,
        });
        mutate([FEEDBACK_KEYS.getFeedback]);
      },
    }
  );

  const { trigger: deleteFeedback } = useSWRMutation(
    FEEDBACK_KEYS.deleteFeedback,
    deleteFeedbackRequest,
    {
      onSuccess: () => {
        notification.success({
          message: FEEDBACK_NOTIFICATIONS.deleteFeedbackSuccess,
        });
        mutate([FEEDBACK_KEYS.getFeedback]);
      },
      onError: () => {
        notification.error({
          message: FEEDBACK_NOTIFICATIONS.deleteFeedbackError,
        });
      },
    }
  );

  return {
    createFeedback,
    readFeedback,
    unreadFeedback,
    deleteFeedback,
  };
};
