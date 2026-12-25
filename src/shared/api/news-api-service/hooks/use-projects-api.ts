import useSWR from "swr";

import { newsApiService } from "../news-api-service";
import { NEWS_KEYS } from "../news-url";

export const useNewsQuery = (page: number = 1, limit: number = 10) => {
  const { data, isLoading, error, mutate } = useSWR(
    [NEWS_KEYS.getNews, page, limit],
    () => newsApiService.getNews({ page, limit })
  );

  // Обрабатываем случай, когда API возвращает массив напрямую или объект с полем news
  const newsArray = Array.isArray(data) ? data : data?.news || [];

  return {
    isLoading,
    news: newsArray,
    total: Array.isArray(data) ? data.length : data?.total || 0,
    page: Array.isArray(data) ? page : data?.page || page,
    limit: Array.isArray(data) ? limit : data?.limit || limit,
    totalPages: Array.isArray(data)
      ? Math.ceil(data.length / limit)
      : data?.totalPages || 0,
    error,
    reload: mutate,
  };
};

export const useAllNewsQuery = () => {
  const { data, isLoading, error } = useSWR([NEWS_KEYS.getNews, "all"], () =>
    newsApiService.getAllNews()
  );

  // Обрабатываем случай, когда API возвращает массив напрямую или объект с полем news
  const newsArray = Array.isArray(data) ? data : data?.news || [];

  return {
    isLoading,
    news: newsArray,
    total: Array.isArray(data) ? data.length : data?.total || 0,
    error,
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
