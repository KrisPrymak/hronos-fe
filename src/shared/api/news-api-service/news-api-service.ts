import { BaseApiService } from "../base-api-service/base-api-service";

import { NEWS_URL } from "./news-url";

import type {
  CreateNewsDto,
  News,
  NewsPage,
  UpdateNewsDto,
} from "./news-types";

class NewsApiService extends BaseApiService {
  async getNews(params?: { page?: number; limit?: number }) {
    // API может возвращать либо массив News[], либо объект NewsPage
    const response = await this.get<NewsPage | News[]>(NEWS_URL.news, {
      params,
    });

    // Если ответ - массив, преобразуем в NewsPage
    if (Array.isArray(response)) {
      const page = params?.page || 1;
      const limit = params?.limit || 10;
      const total = response.length;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedNews = response.slice(startIndex, endIndex);

      return {
        news: paginatedNews,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      } as NewsPage;
    }

    return response;
  }

  async getAllNews() {
    // Получаем все новости с очень большим лимитом
    // API может возвращать либо массив News[], либо объект NewsPage
    const response = await this.get<NewsPage | News[]>(NEWS_URL.news, {
      params: { page: 1, limit: 10000 },
    });

    // Если ответ - массив, преобразуем в NewsPage
    if (Array.isArray(response)) {
      return {
        news: response,
        total: response.length,
        page: 1,
        limit: 10000,
        totalPages: 1,
      } as NewsPage;
    }

    return response;
  }

  async getNewsById(id: number) {
    return this.get<News>(NEWS_URL.newsById(id));
  }

  async updateNews(id: number, news: UpdateNewsDto) {
    return this.put<void>(NEWS_URL.newsById(id), news);
  }

  async deleteNews(id: number) {
    return this.delete<void>(NEWS_URL.newsById(id));
  }

  async createNews(news: CreateNewsDto) {
    return this.post<void>(NEWS_URL.news, news);
  }
}

export const newsApiService = new NewsApiService();
