# Проверка передачи заголовка Authorization

## Шаги для проверки

### 1. Проверьте, что токен сохранен после логина

Откройте консоль браузера (F12) и выполните:

```javascript
// Проверьте наличие токена
const tokens = localStorage.getItem("tokens");
if (tokens) {
  const parsed = JSON.parse(tokens);
  console.log("✅ Tokens found:", {
    hasAccessToken: !!parsed.accessToken,
    accessTokenLength: parsed.accessToken?.length,
    tokenPreview: parsed.accessToken?.substring(0, 20) + "...",
  });
} else {
  console.log("❌ No tokens found - please login first");
}
```

### 2. Проверьте функцию getAuthHeader

В консоли выполните (после логина):

```javascript
// Симулируем работу getAuthHeader
const tokensString = localStorage.getItem("tokens");
if (tokensString) {
  const tokens = JSON.parse(tokensString);
  const authHeader = `Bearer ${tokens.accessToken}`;

  console.log("✅ Authorization header would be:", authHeader);
  console.log(
    "✅ Format check:",
    authHeader.startsWith("Bearer ") ? "Correct ✅" : "Wrong ❌"
  );
  console.log("✅ Token length:", tokens.accessToken.length);
} else {
  console.log("❌ No tokens found");
}
```

### 3. Отправьте фидбек и проверьте логи

1. Откройте консоль браузера (F12)
2. Перейдите на страницу фидбека
3. Заполните форму и отправьте фидбек
4. Проверьте логи в консоли:

**Ожидаемые логи:**

- `🔧 Interceptor called for:` - interceptor вызван
- `🔑 Auth header created:` - заголовок создан
- `✅ Auth header added to request:` - заголовок добавлен в запрос

**Если видите:**

- `⚠️ No auth header found` - токен не найден
- `❌ CRITICAL: Authorization header was not set correctly!` - проблема с установкой заголовка

### 4. Проверьте Network tab

1. Откройте DevTools → Network
2. Отправьте фидбек
3. Найдите запрос `POST /feedback` (или `POST http://localhost:3001/feedback`)
4. Откройте вкладку **Headers**
5. Прокрутите до секции **Request Headers**

**Должно быть:**

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Если заголовка нет:**

- Проверьте логи в консоли
- Убедитесь, что вы залогинены
- Проверьте, что токен есть в localStorage

### 5. Проверьте ответ сервера

Если сервер возвращает 401:

- Откройте вкладку **Response** в Network tab
- Проверьте сообщение об ошибке
- В консоли будет логирование с деталями запроса

## Возможные проблемы

### Проблема: Interceptor не вызывается

**Симптомы:** Нет логов `🔧 Interceptor called for:`

**Решение:**

- Проверьте, что BaseApiService правильно инициализирован
- Убедитесь, что используется правильный экземпляр axios

### Проблема: Токен не найден

**Симптомы:** Логи `⚠️ No auth header found`

**Решение:**

- Убедитесь, что вы залогинены
- Проверьте localStorage: `localStorage.getItem('tokens')`
- Перелогиньтесь, если токен отсутствует

### Проблема: Заголовок не устанавливается

**Симптомы:** Логи `❌ CRITICAL: Authorization header was not set correctly!`

**Решение:**

- Это может быть проблема с версией axios
- Проверьте версию axios в package.json
- Попробуйте обновить axios до последней версии

### Проблема: Заголовок есть, но сервер возвращает 401

**Симптомы:** В Network tab есть заголовок Authorization, но статус 401

**Решение:**

- Проверьте на бекенде (см. DEBUG_AUTH.md)
- Убедитесь, что токен не истек
- Проверьте JWT_SECRET на бекенде

## Быстрая проверка

Выполните в консоли браузера:

```javascript
// Полная проверка
console.log("=== AUTH CHECK ===");
const tokens = localStorage.getItem("tokens");
if (tokens) {
  const parsed = JSON.parse(tokens);
  const authHeader = `Bearer ${parsed.accessToken}`;
  console.log("✅ Tokens:", "Found");
  console.log("✅ Access Token:", parsed.accessToken ? "Present" : "Missing");
  console.log(
    "✅ Header Format:",
    authHeader.startsWith("Bearer ") ? "Correct" : "Wrong"
  );
  console.log("✅ Header:", authHeader.substring(0, 30) + "...");
} else {
  console.log("❌ Tokens:", "Not found - please login");
}
console.log("==================");
```
