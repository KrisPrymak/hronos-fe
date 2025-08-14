import { BaseUrl } from "../base-url";

export const TIME_REFRESH_TOKEN = 4 * 60 * 1000;

export const ACCESS_TOKEN_EXPIRE_THRESHOLD = 300000;

export const AUTHORIZATION_URL = {
  join: "accounts/join",
  login: "accounts/login",
  refresh: `${BaseUrl.API}/accounts/refresh-tokens`,
  restorePassword: "accounts/restore-password",
  restorePasswordDemand: "accounts/send-restore-password-demand",
};
