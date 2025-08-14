export type ErrorResponse = {
  data: {
    detail?: string;
    title?: string;
  };
  status: number;
  statusText: string;
};
