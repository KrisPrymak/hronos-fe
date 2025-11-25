import { jwtDecode } from "jwt-decode";

import type { AuthTokenData } from "$shared/api/refresh-token-api-service/refresh-token-types";
import type { AccountTokens } from "$shared/types/account-tokens";

export const setAuthTokens = (tokens: AccountTokens) => {
  localStorage.setItem("tokens", JSON.stringify(tokens));
};

export const clearAuthTokens = () => {
  localStorage.removeItem("tokens");
};

export const getAuthHeader = () => {
  const tokens = getAuthTokens();

  if (!tokens) {
    return;
  }

  if (!tokens.accessToken) {
    return;
  }

  // Убираем возможные пробелы в начале/конце токена
  const cleanToken = tokens.accessToken.trim();

  if (!cleanToken) {
    return;
  }

  // Формируем заголовок в правильном формате: "Bearer <token>"
  const authorizationHeader = `Bearer ${cleanToken}`;

  return { Authorization: authorizationHeader };
};

export const getAuthTokens = (): AccountTokens | undefined => {
  const tokensString = localStorage.getItem("tokens");
  if (!tokensString) return;

  try {
    const parsed = JSON.parse(tokensString);

    // Нормализуем структуру токенов - проверяем разные возможные форматы
    const normalized: AccountTokens = {
      accessToken:
        parsed.accessToken ||
        parsed.token ||
        parsed.access_token ||
        parsed.access,
      refreshToken:
        parsed.refreshToken || parsed.refresh_token || parsed.refresh,
    };

    return normalized;
  } catch {
    return;
  }
};

export const getUserId = (): number | null => {
  const tokens = getAuthTokens();
  if (!tokens?.accessToken) {
    return null;
  }

  try {
    const decoded = jwtDecode<AuthTokenData>(tokens.accessToken);

    // Проверяем разные возможные поля для userId (может быть строкой или числом)
    const accountIdValue =
      decoded.AccountId ||
      (decoded as unknown as { userId?: string | number }).userId ||
      (decoded as unknown as { id?: string | number }).id ||
      (decoded as unknown as { sub?: string | number }).sub;

    if (!accountIdValue) {
      return null;
    }

    // Если уже число, возвращаем его
    if (typeof accountIdValue === "number") {
      return accountIdValue;
    }

    // Если строка, преобразуем в число
    const userId = parseInt(String(accountIdValue), 10);
    if (isNaN(userId)) {
      return null;
    }

    return userId;
  } catch {
    return null;
  }
};
