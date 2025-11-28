import { notification } from "antd";

import { getNotificationApi } from "./notification-api";

/**
 * Извлекает сообщение об ошибке из ответа API
 */
export const extractErrorMessage = (
  error: unknown,
  defaultMessage: string
): string => {
  const axiosError = error as {
    response?: {
      status?: number;
      data?: {
        message?: string | string[];
        detail?: string;
        error?: string;
      };
    };
  };

  const errorData = axiosError?.response?.data;
  return Array.isArray(errorData?.message)
    ? errorData.message.join(", ")
    : errorData?.message ||
        errorData?.detail ||
        errorData?.error ||
        defaultMessage;
};

/**
 * Получает notificationApi с fallback на статический notification
 */
export const getSafeNotificationApi = () => {
  try {
    return getNotificationApi();
  } catch {
    // Если notificationApi еще не инициализирован, используем статический notification
    return notification;
  }
};

/**
 * Показывает уведомление об успехе
 */
export const showSuccessNotification = (message: string) => {
  const notificationApi = getSafeNotificationApi();
  notificationApi.success({
    message,
    placement: "topLeft",
    duration: 4.5,
  });
};

/**
 * Показывает уведомление об ошибке
 */
export const showErrorNotification = (
  error: unknown,
  defaultMessage: string,
  description?: string
) => {
  const errorMessage = extractErrorMessage(error, defaultMessage);
  const notificationApi = getSafeNotificationApi();
  notificationApi.error({
    message: errorMessage,
    description,
    placement: "topLeft",
    duration: 4.5,
  });
};
