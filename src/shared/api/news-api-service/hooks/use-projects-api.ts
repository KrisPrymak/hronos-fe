import useSWR from "swr";

import { newsApiService } from "../news-api-service";
import { NEWS_KEYS } from "../news-url";

export const useNewsQuery = () => {
  const { data, isLoading } = useSWR([NEWS_KEYS.getNews], () =>
    newsApiService.getNews()
  );

  return {
    isLoading,
    news: data,
  };
};

export const useNewsByIdQuery = (id: number) => {
  const { data, isLoading } = useSWR([NEWS_KEYS.getNewsById, id], () =>
    newsApiService.getNewsById(id)
  );

  return {
    isLoading,
    news: data,
  };
};
