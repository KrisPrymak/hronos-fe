# Система цветовых переменных

## ✅ Что реализовано

### 1. Глобальная система переменных

Создан файл `src/styles/variables.scss` с полной палитрой:

#### Основные цвета

- `--primary-color: #1890ff` - основной синий
- `--primary-hover: #40a9ff` - синий при наведении
- `--primary-active: #096dd9` - синий при нажатии

#### Семантические цвета

- `--success-color: #52c41a` - успех (зеленый)
- `--warning-color: #faad14` - предупреждение (оранжевый)
- `--error-color: #ff4d4f` - ошибка (красный)
- `--info-color: #1890ff` - информация (синий)

#### Нейтральная палитра

- `--white: #ffffff`
- `--gray-1` до `--gray-10` - градации серого
- `--black: #000000`

#### Фоновые цвета

- `--background-light: #f0f2f5` - основной фон
- `--background-white: #ffffff` - белый фон
- `--background-dark: #001529` - темный фон
- `--sidebar-background: #001529` - фон сайдбара

#### Текстовые цвета

- `--text-primary: rgba(0, 0, 0, 0.85)` - основной текст
- `--text-secondary: rgba(0, 0, 0, 0.65)` - вторичный текст
- `--text-disabled: rgba(0, 0, 0, 0.25)` - отключенный текст
- `--text-white: #ffffff` - белый текст

#### Тени и границы

- `--shadow-light`, `--shadow-medium`, `--shadow-dark`
- `--border-radius: 8px`, `--border-radius-small: 4px`
- `--border-color`, `--border-color-dark`

### 2. SCSS модули для всех компонентов

#### Созданы модули:

- `src/styles/variables.scss` - глобальные переменные
- `src/styles/index.scss` - основные стили
- `src/components/Sidebar/sidebar.module.scss`
- `src/components/Layout/main-layout.module.scss`
- `src/pages/home-page/home-page.module.scss`
- `src/pages/work-time-page/work-time-page.module.scss`
- `src/pages/projects-page/projects-page.module.scss`
- `src/pages/calendar-page/calendar-page.module.scss`
- `src/pages/feedback-page/feedback-page.module.scss`
- `src/pages/profile-page/profile-page.module.scss`
- `src/pages/admin-page/admin-page.module.scss`
- `src/pages/news-page/news-page.module.scss`

### 3. Полное удаление inline стилей

❌ **До:** `style={{ color: '#1890ff', fontSize: '16px' }}`
✅ **После:** `className={styles.title}`

### 4. Консистентная система дизайна

- Hover эффекты с `transform: translateY(-2px)`
- Унифицированные тени через переменные
- Семантические цвета для статусов
- Правильная типографика

## 🎨 Как использовать

### В SCSS файлах:

```scss
@import "../../styles/variables.scss";

.button {
  background-color: var(--primary-color);
  color: var(--text-white);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-light);

  &:hover {
    background-color: var(--primary-hover);
    box-shadow: var(--shadow-medium);
  }
}
```

### В компонентах:

```tsx
import styles from "./component.module.scss";

const Component = () => {
  return <div className={styles.button}>Кнопка</div>;
};
```

## 🔧 Преимущества новой системы

1. **Централизованное управление** - все цвета в одном месте
2. **Легкое изменение темы** - поменял переменную → изменился весь интерфейс
3. **Консистентность** - нет разброса в оттенках
4. **Поддержка темной темы** - готовая основа для переключения тем
5. **Лучшая производительность** - CSS переменные быстрее inline стилей
6. **Удобство разработки** - автокомплит в IDE для CSS классов

## 📱 Адаптивность

Все компоненты адаптированы с использованием:

- Переменные для размеров и отступов
- Hover эффекты только для десктопа
- Семантические цвета для разных состояний

## 🚀 Готово к масштабированию

Система подготовлена для:

- Добавления новых цветовых схем
- Переключения между светлой/темной темой
- Кастомизации под бренд
- Добавления новых компонентов
