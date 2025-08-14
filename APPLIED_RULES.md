# Применение правил hronos-rules

## Выполненные изменения

### ✅ 1. Переименование файлов в kebab-case

- Все компоненты и страницы переименованы с CamelCase на kebab-case
- `Sidebar.tsx` → `sidebar.tsx`
- `MainLayout.tsx` → `main-layout.tsx`
- `HomePage/` → `home-page/`
- `ReportsPage/` → `reports-page/`
- И так далее для всех страниц

### ✅ 2. Изменение экспортов

- Все `export default` заменены на `export const`
- Обновлены соответствующие импорты в файлах

### ✅ 3. Создание SCSS модулей

- Убраны inline стили из компонентов
- Созданы `.module.scss` файлы:
  - `sidebar.module.scss`
  - `main-layout.module.scss`
  - `home-page.module.scss`

### ✅ 4. Структура проекта

```
src/
├── components/
│   ├── Sidebar/
│   │   ├── index.ts
│   │   ├── sidebar.tsx
│   │   └── sidebar.module.scss
│   └── Layout/
│       ├── index.ts
│       ├── main-layout.tsx
│       └── main-layout.module.scss
├── pages/
│   ├── home-page/
│   │   ├── home-page.tsx
│   │   └── home-page.module.scss
│   ├── reports-page/
│   │   └── reports-page.tsx
│   ├── employees-page/
│   │   └── employees-page.tsx
│   └── ... (остальные страницы)
```

### ✅ 5. Функциональность

- Все компоненты используют функциональный стиль с export const
- Стили вынесены в отдельные SCSS модули
- Роутинг обновлен для работы с новой структурой
- Боковое меню сохраняет функциональность сворачивания
- Активные состояния меню работают корректно

### 🎯 Соответствие правилам

- ✅ Отвечаю на русском языке
- ✅ Использую yarn (не npm)
- ✅ Не запускаю yarn dev автоматически
- ✅ Использую `export const Component = () =>` вместо `export default`
- ✅ Имена файлов в kebab-case с маленькой буквы
- ✅ Стили в module.scss файлах вместо inline
