import { notification } from "antd";
import { useSWRConfig } from "swr";
import useSWRMutation from "swr/mutation";

import { newsApiService } from "../news-api-service";
import { NEWS_NOTIFICATIONS } from "../news-notifications";
import { NEWS_KEYS } from "../news-url";

import type { CreateNewsDto } from "../news-types";

async function createNewsRequest(
  _url: string,
  { arg }: { arg: CreateNewsDto }
) {
  return newsApiService.createNews(arg);
}

async function updateNewsRequest(
  _url: string,
  { arg }: { arg: { id: number; data: CreateNewsDto } }
) {
  return newsApiService.updateNews(arg.id, arg.data);
}

async function deleteNewsRequest(_url: string, { arg }: { arg: number }) {
  return newsApiService.deleteNews(arg);
}

export const useNewsMutations = () => {
  const { mutate } = useSWRConfig();

  const { trigger: createNews } = useSWRMutation(
    NEWS_KEYS.createNews,
    createNewsRequest,
    {
      onSuccess: () => {
        notification.success({
          message: NEWS_NOTIFICATIONS.createNewsSuccess,
        });
        mutate([NEWS_KEYS.getNews]);
      },
      onError: () => {
        notification.error({
          message: NEWS_NOTIFICATIONS.createNewsError,
        });
      },
    }
  );

  const { trigger: updateNews } = useSWRMutation(
    NEWS_KEYS.updateNews,
    updateNewsRequest,
    {
      onSuccess: () => {
        notification.success({
          message: NEWS_NOTIFICATIONS.updateNewsSuccess,
        });
        mutate([NEWS_KEYS.getNews]);
      },
      onError: () => {
        notification.error({
          message: NEWS_NOTIFICATIONS.updateNewsError,
        });
      },
    }
  );

  const { trigger: deleteNews } = useSWRMutation(
    NEWS_KEYS.deleteNews,
    deleteNewsRequest,
    {
      onSuccess: () => {
        notification.success({
          message: NEWS_NOTIFICATIONS.deleteNewsSuccess,
        });
        mutate([NEWS_KEYS.getNews]);
      },
      onError: () => {
        notification.error({
          message: NEWS_NOTIFICATIONS.deleteNewsError,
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
