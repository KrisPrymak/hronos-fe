import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { feedbackApiService } from "../feedback-api-service";
import { FEEDBACK_NOTIFICATIONS } from "../feedback-notifications";
import { FEEDBACK_KEYS } from "../feedback-url";

import type { CreateFeedbackDto } from "../feedback-types";

import { getNotificationApi } from "@/shared/helpers/utils/notification-api";
import { extractErrorMessage } from "@/shared/helpers/utils/notification-helper";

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
  const notificationApi = getNotificationApi();

  const { trigger: createFeedback } = useSWRMutation(
    FEEDBACK_KEYS.createFeedback,
    createFeedbackRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: FEEDBACK_NOTIFICATIONS.createFeedbackSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([FEEDBACK_KEYS.getFeedback]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          FEEDBACK_NOTIFICATIONS.createFeedbackError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при создании отзыва",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: readFeedback } = useSWRMutation(
    FEEDBACK_KEYS.readFeedback,
    readFeedbackRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: FEEDBACK_NOTIFICATIONS.readFeedbackSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([FEEDBACK_KEYS.getFeedback]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          FEEDBACK_NOTIFICATIONS.readFeedbackError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при отметке отзыва как прочитанного",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: unreadFeedback } = useSWRMutation(
    FEEDBACK_KEYS.unreadFeedback,
    unreadFeedbackRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: FEEDBACK_NOTIFICATIONS.unreadFeedbackSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([FEEDBACK_KEYS.getFeedback]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          FEEDBACK_NOTIFICATIONS.unreadFeedbackError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при отметке отзыва как непрочитанного",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: deleteFeedback } = useSWRMutation(
    FEEDBACK_KEYS.deleteFeedback,
    deleteFeedbackRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: FEEDBACK_NOTIFICATIONS.deleteFeedbackSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        mutate([FEEDBACK_KEYS.getFeedback]);
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          FEEDBACK_NOTIFICATIONS.deleteFeedbackError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при удалении отзыва",
          placement: "topLeft",
          duration: 4.5,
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
