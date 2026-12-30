# CourseBoard

Журнал учебных заданий на Next.js 16, React 19 и TypeScript. Интерфейс на узбекском языке. Для запуска нужен Node.js 22 или новее.

## Запуск

```bash
npm ci
npm run dev
```

Откройте http://localhost:3000/tasks. Для проверки типов используйте `npm run check`, для сборки и запуска — `npm run build` и `npm start`.

## Структура

| Путь | Назначение |
| --- | --- |
| app/layout.tsx | Шрифт и навигация |
| app/components/Navbar.tsx | Разделы и переключатель темы |
| app/components/Board.tsx | Таблица, параметры URL, закладки, удаление |
| app/components/Editor.tsx | Общая форма создания и изменения |
| app/tasks/page.tsx | Список |
| app/tasks/add/page.tsx | Создание |
| app/tasks/[id]/page.tsx | Динамический маршрут редактирования |
| app/calendar/page.tsx | Расписание по срокам |
| app/saved/page.tsx | Избранные задания |
| app/model.ts | Типы, валидация и справочники |
| app/api/tasks/data.ts | Чтение и запись данных |
| app/globals.css | Адаптивная вёрстка и обе темы |

## API

| Метод | Адрес | Результат |
| --- | --- | --- |
| GET | /api/tasks | items, total, page, pages, limit, counts, all |
| GET | /api/tasks/18 | Одна запись |
| POST | /api/tasks | Новая запись с числовым id, 201 |
| PATCH | /api/tasks/18 | Изменённая запись |
| DELETE | /api/tasks/18 | Пустой ответ, 204 |

Пример выборки — `/api/tasks?q=next&subject=Next.js&sort=due&order=asc&page=1&limit=6`. Для сортировки доступны id, title и due. Дополнительно можно передать status и saved=1. Параметры списка сохраняются в URL. По умолчанию загружается шесть заданий.

Пример тела POST

```json
{
  "title": "Pagination & Sorting",
  "subject": "Next.js",
  "status": "Jarayonda",
  "due": "2027-01-15",
  "description": "Jadvalga sahifalash qo‘shing.",
  "saved": false
}
```

В PATCH передавайте только изменяемые поля. Недопустимые данные возвращают 400, отсутствующая запись — 404.

## Замена тестового хранилища

При первом запросе создаётся .local/tasks.json с 18 заданиями. Он предназначен для локальной разработки с одним процессом и общими для всех пользователей данными. Учётных записей и разграничения доступа пока нет.

Для Supabase создайте таблицу tasks с полями id (integer identity primary key), title, subject, status, description (text), due (date), saved (boolean). Замените в app/api/tasks/data.ts функции listTasks, getTask, saveTask и removeTask. Сохраните их сигнатуры и проверку valid. Для больших наборов данных перенесите фильтрацию, сортировку и выборку страницы из route.ts в запрос к базе.

Настройки подключения храните в .env.local. Перед публикацией настройте авторизацию и политики доступа RLS. Ключи с повышенными правами не должны попадать в браузер.
