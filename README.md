# Task Manager

Fullstack task management app.

- **Frontend:** React + Vite (plain JSX, no TypeScript)
- **Backend:** Node.js + Express (REST API)
- **Database:** PostgreSQL

## Project structure

```
task-manager/
  backend/
    src/
      db/
        pool.js        # Postgres connection pool
        schema.sql      # run once to create the tasks table
      controllers/
        tasks.controller.js
      routes/
        tasks.routes.js
      server.js          # Express app entry point
    package.json
    .env.example
  frontend/
    src/
      api/tasks.js        # fetch calls to the backend
      hooks/useTasks.js    # all task state + API logic
      components/          # TaskForm, TaskList, TaskItem, SearchBar, FilterTabs
      App.jsx
    package.json
```

## 1. Database setup

Create a PostgreSQL database (local Postgres or a free [Neon](https://neon.tech) instance both work), then run the schema:

```bash
psql "<your-connection-string>" -f backend/src/db/schema.sql
```

This creates a single `tasks` table:

| column      | type        | notes                     |
|-------------|-------------|---------------------------|
| id          | serial PK   |                           |
| title       | varchar     | required                  |
| description | text        | optional                  |
| completed   | boolean     | defaults to false         |
| created_at  | timestamptz |                           |
| updated_at  | timestamptz |                           |

## 2. Backend setup

```bash
cd backend
cp .env.example .env
# edit .env and set DATABASE_URL to your Postgres connection string
npm install
npm run dev
```

API runs on `http://localhost:5000`.

### API endpoints

| Method | Endpoint                  | Description                          |
|--------|----------------------------|---------------------------------------|
| GET    | `/api/tasks?search=&filter=` | List tasks (search by title, filter by all/active/inactive/completed) |
| POST   | `/api/tasks`                | Create a task (`title`, `description`) |
| PUT    | `/api/tasks/:id`            | Edit a task's title/description       |
| PATCH  | `/api/tasks/:id/toggle`     | Toggle complete/incomplete            |
| DELETE | `/api/tasks/:id`            | Delete a task                         |

Search and filter are handled together in one SQL query (`WHERE title ILIKE ... AND completed = ...`), so combining them just works.

## 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

App runs on `http://localhost:5173` and talks to the API at `http://localhost:5000` (see `API_BASE` in `src/api/tasks.js` — change it if your backend runs elsewhere).

## Notes / assumptions

- The spec lists filters **All / Active / Inactive / Completed**, but the app only tracks one boolean state (`completed`). Since there's no separate concept of "inactive" in the data model, **Active and Inactive both map to "not completed"** — they behave the same. This is called out here rather than inventing an extra status field that wasn't asked for.
- No authentication — not part of the required features.
- Validation: title is required on both add and edit, enforced on the frontend (immediate feedback) and the backend (source of truth, returns `400` if missing).
- Errors from the API (network failure, 404, 400, 500) are caught and shown inline in the UI instead of failing silently.
