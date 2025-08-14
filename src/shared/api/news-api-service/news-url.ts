export const NEWS_URL = {
  news: "/news",
  newsById: (id: number) => `/news/${id}`,
};

export const NEWS_KEYS = {
  getNews: "getNews",
  getNewsById: "getNewsById",
  updateNews: "updateNews",
  deleteNews: "deleteNews",
  createNews: "createNews",
};
