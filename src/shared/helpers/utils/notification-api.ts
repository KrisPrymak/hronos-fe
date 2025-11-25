import type { NotificationInstance } from "antd/es/notification/interface";

let notificationApiInstance: NotificationInstance | null = null;

export const setNotificationApi = (api: NotificationInstance) => {
  notificationApiInstance = api;
};

export const getNotificationApi = (): NotificationInstance => {
  if (!notificationApiInstance) {
    throw new Error(
      "NotificationApi не инициализирован. Убедитесь, что App.useApp() вызван в компоненте верхнего уровня."
    );
  }
  return notificationApiInstance;
};
