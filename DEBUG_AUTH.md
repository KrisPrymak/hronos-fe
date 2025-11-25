# Отладка проблемы с аутентификацией

## Что проверить на бекенде

### 1. Проверка заголовка Authorization

Убедитесь, что бекенд правильно читает заголовок `Authorization`:

```typescript
// NestJS пример
@Post('/feedback')
@UseGuards(JwtAuthGuard)
async createFeedback(@Request() req, @Body() createFeedbackDto: CreateFeedbackDto) {
  // Проверьте, что req.user или req.userId доступны
  console.log('User from token:', req.user);
  console.log('Headers:', req.headers);
  console.log('Authorization header:', req.headers.authorization);

  // userId должен автоматически извлекаться из токена
  const userId = req.user?.id || req.user?.userId || req.user?.AccountId;

  return this.feedbackService.createFeedback({
    ...createFeedbackDto,
    userId, // userId из токена
  });
}
```

### 2. Проверка JWT Guard

Убедитесь, что JWT Guard правильно настроен:

```typescript
// Проверьте ваш JWT Strategy
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // ✅ Должно быть так
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET,
    });
  }

  async validate(payload: any) {
    // Проверьте, что payload содержит userId
    console.log("JWT Payload:", payload);

    return {
      id: payload.AccountId || payload.userId || payload.sub,
      email: payload.Email || payload.email,
      // ... другие поля
    };
  }
}
```

### 3. Проверка CORS настроек

Убедитесь, что CORS настроен правильно и разрешает заголовок `Authorization`:

```typescript
// main.ts или app.module.ts
app.enableCors({
  origin: "http://localhost:5173", // или ваш фронтенд URL
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"], // ✅ Должен быть Authorization
});
```

### 4. Проверка middleware

Убедитесь, что нет middleware, который удаляет заголовки:

```typescript
// Проверьте, что нет такого кода:
app.use((req, res, next) => {
  delete req.headers.authorization; // ❌ НЕ ДОЛЖНО БЫТЬ
  next();
});
```

## Что проверить на фронтенде

### 1. Проверка токена в localStorage

Откройте консоль браузера и выполните:

```javascript
// Проверьте наличие токена
const tokens = localStorage.getItem("tokens");
console.log("Tokens:", tokens ? JSON.parse(tokens) : "No tokens");

// Проверьте accessToken
const parsed = JSON.parse(tokens);
console.log("Access Token:", parsed?.accessToken);
console.log("Token length:", parsed?.accessToken?.length);

// Проверьте формат заголовка Authorization
const authHeader = `Bearer ${parsed?.accessToken}`;
console.log("Authorization header format:", authHeader);
console.log('Starts with "Bearer "?', authHeader.startsWith("Bearer "));
```

### 1.1. Проверка функции getAuthHeader

В консоли браузера выполните:

```javascript
// Импортируйте функцию (если доступна в глобальной области)
// Или используйте прямое чтение из localStorage:

const tokensString = localStorage.getItem("tokens");
if (tokensString) {
  const tokens = JSON.parse(tokensString);
  const authHeader = `Bearer ${tokens.accessToken}`;

  console.log("✅ Authorization header:", authHeader);
  console.log(
    "✅ Format check:",
    authHeader.startsWith("Bearer ") ? "Correct" : "Wrong"
  );
  console.log("✅ Token length:", tokens.accessToken.length);
} else {
  console.log("❌ No tokens found");
}
```

### 2. Проверка заголовков запроса

В консоли браузера при отправке фидбека вы должны увидеть:

- ✅ `Auth header added to request` - означает, что заголовок добавлен
- ❌ `No auth header found` - означает, что токен не найден

### 3. Проверка Network tab

Откройте DevTools → Network → найдите запрос POST `/feedback`:

- Проверьте вкладку **Headers**
- Должен быть заголовок: `Authorization: Bearer <your-token>`
- Если заголовка нет - проблема на фронтенде
- Если заголовок есть, но бекенд возвращает 401 - проблема на бекенде

## Возможные проблемы и решения

### Проблема 1: Токен не передается

**Симптомы:** В Network tab нет заголовка Authorization

**Решение:**

- Проверьте, что токен сохранен в localStorage
- Проверьте консоль на наличие ошибок
- Убедитесь, что вы залогинены

### Проблема 2: Токен передается, но бекенд возвращает 401

**Симптомы:** В Network tab есть заголовок Authorization, но статус 401

**Возможные причины:**

1. **Токен истек** - проверьте срок действия токена
2. **Неправильный secret** - проверьте JWT_SECRET на бекенде
3. **Неправильный формат токена** - проверьте, что токен начинается с "Bearer "
4. **CORS блокирует заголовок** - проверьте CORS настройки
5. **Guard не настроен** - проверьте, что эндпоинт защищен JwtAuthGuard

### Проблема 3: userId не извлекается из токена

**Симптомы:** Запрос проходит, но userId undefined

**Решение:**

- Проверьте JWT Strategy validate метод
- Убедитесь, что payload содержит нужное поле (AccountId, userId, sub)
- Проверьте, что поле правильно маппится в req.user

## Логи для проверки

На бекенде добавьте логирование:

```typescript
@Post('/feedback')
@UseGuards(JwtAuthGuard)
async createFeedback(@Request() req, @Body() createFeedbackDto: CreateFeedbackDto) {
  console.log('=== FEEDBACK REQUEST ===');
  console.log('Headers:', JSON.stringify(req.headers, null, 2));
  console.log('Authorization:', req.headers.authorization);
  console.log('User from token:', req.user);
  console.log('Body:', createFeedbackDto);
  console.log('========================');

  // Ваш код...
}
```

На фронтенде уже есть логирование в консоли - проверьте их при отправке запроса.
