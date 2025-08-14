import { BaseApiService } from "../base-api-service/base-api-service";

import { NEWS_URL } from "./news-url";

import type { CreateNewsDto, News, UpdateNewsDto } from "./news-types";

class NewsApiService extends BaseApiService {
  async getNews() {
    return this.get<News[]>(NEWS_URL.news);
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
