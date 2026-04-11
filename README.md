# Soccer Stat

Веб-приложение для просмотра футбольных лиг, команд и календаря матчей на базе Football-Data API.

## Технологии

- React 19 + TypeScript
- Vite
- Ant Design
- TanStack Query
- React Router
- Axios
- Dayjs

## Функциональность

- Список лиг с поиском и пагинацией.
- Список команд с поиском и пагинацией.
- Страница календаря матчей для выбранной лиги/команды.
- Фильтрация матчей по диапазону дат.
- Локализация статусов матчей на русский язык.

## Маршруты

- `/leagues` — список лиг.
- `/leagues/:id` — календарь матчей лиги.
- `/teams` — список команд.
- `/teams/:id` — календарь матчей команды.

## Запуск проекта

```bash
npm install
npm run dev
```

## Скрипты

- `npm run dev` — запуск dev-сервера.
- `npm run build` — проверка TypeScript + production build.
- `npm run lint` — проверка ESLint.
- `npm run preview` — локальный preview production-сборки.

## Важные детали

- В dev-режиме используется Vite proxy (`/api -> VITE_API_BASE_URL`), чтобы избежать CORS в браузере.
- При отсутствии обязательных env приложение показывает корректное состояние ошибки конфигурации API.

## Структура проекта

```text
src/
  app/         # конфигурация приложения (layout, router)
  pages/       # страницные компоненты
  widgets/     # крупные UI-блоки (header, grids, table)
  features/    # пользовательские фичи (search, filter)
  entities/    # доменные сущности (league, team, match)
  shared/      # общие утилиты и API-клиент
```
