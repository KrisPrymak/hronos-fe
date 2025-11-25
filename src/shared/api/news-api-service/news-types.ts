import type { PageList } from "../types";

export type News = {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  author: string;
};

export type NewsPage = PageList & {
  news: News[];
};

export type CreateNewsDto = Pick<News, "title" | "content" | "author">;

export type UpdateNewsDto = Pick<News, "title" | "content">;
