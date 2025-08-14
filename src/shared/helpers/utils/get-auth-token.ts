import type { AccountTokens } from "$shared/types/account-tokens";

export const setAuthTokens = (tokens: AccountTokens) => {
  localStorage.setItem("tokens", JSON.stringify(tokens));
};

export const clearAuthTokens = () => {
  localStorage.removeItem("tokens");
};

export const getAuthHeader = () => {
  const tokensString = localStorage.getItem("tokens");
  if (!tokensString) return;

  const tokens: AccountTokens = JSON.parse(tokensString) as AccountTokens;

  return { Authorization: `Bearer ${tokens.accessToken}` };
};

export const getAuthTokens = () => {
  const tokensString = localStorage.getItem("tokens");
  if (!tokensString) return;

  const tokens: AccountTokens = JSON.parse(tokensString) as AccountTokens;

  return tokens;
};
