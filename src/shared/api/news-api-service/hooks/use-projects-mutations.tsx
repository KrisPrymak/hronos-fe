import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { newsApiService } from "../news-api-service";
import { NEWS_NOTIFICATIONS } from "../news-notifications";
import { NEWS_KEYS } from "../news-url";

import type { CreateNewsDto, UpdateNewsDto } from "../news-types";

import { getNotificationApi } from "@/shared/helpers/utils/notification-api";
import { extractErrorMessage } from "@/shared/helpers/utils/notification-helper";


async function createNewsRequest(
  _url: string,
  { arg }: { arg: CreateNewsDto }
) {
  return newsApiService.createNews(arg);
}

async function updateNewsRequest(
  _url: string,
  { arg }: { arg: { id: number; data: UpdateNewsDto } }
) {
  return newsApiService.updateNews(arg.id, arg.data);
}

async function deleteNewsRequest(_url: string, { arg }: { arg: number }) {
  return newsApiService.deleteNews(arg);
}

export const useNewsMutations = () => {
  const { mutate } = useSWRConfig();
  const notificationApi = getNotificationApi();

  const invalidateNewsCache = () => {
    // Инвалидируем все варианты ключей для новостей
    mutate(
      (key) => {
        if (Array.isArray(key)) {
          return key[0] === NEWS_KEYS.getNews;
        }
        return key === NEWS_KEYS.getNews;
      },
      undefined,
      { revalidate: true }
    );
  };

  const { trigger: createNews } = useSWRMutation(
    NEWS_KEYS.createNews,
    createNewsRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: NEWS_NOTIFICATIONS.createNewsSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        invalidateNewsCache();
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          NEWS_NOTIFICATIONS.createNewsError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при создании новости",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: updateNews } = useSWRMutation(
    NEWS_KEYS.updateNews,
    updateNewsRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: NEWS_NOTIFICATIONS.updateNewsSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        invalidateNewsCache();
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          NEWS_NOTIFICATIONS.updateNewsError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при обновлении новости",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  const { trigger: deleteNews } = useSWRMutation(
    NEWS_KEYS.deleteNews,
    deleteNewsRequest,
    {
      onSuccess: () => {
        notificationApi.success({
          message: NEWS_NOTIFICATIONS.deleteNewsSuccess,
          placement: "topLeft",
          duration: 4.5,
        });
        invalidateNewsCache();
      },
      onError: (error: unknown) => {
        const errorMessage = extractErrorMessage(
          error,
          NEWS_NOTIFICATIONS.deleteNewsError
        );
        notificationApi.error({
          message: errorMessage,
          description: "Ошибка при удалении новости",
          placement: "topLeft",
          duration: 4.5,
        });
      },
    }
  );

  return {
    createNews,
    updateNews,
    deleteNews,
  };
};
