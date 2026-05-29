# 📚 Library Management System — Backend

A RESTful API backend for a Library Management System built with **Node.js**, **TypeScript**, **Express**, and **TypeORM** backed by **PostgreSQL**.

---

## 🗂️ Project Structure

```
backend/
├── src/
│   ├── index.ts          # App entry point (Express server)
│   ├── data.ts           # TypeORM DataSource configuration
│   ├── models/
│   │   ├── userModel.ts  # User (admin/librarian) entity
│   │   ├── member.ts     # Library member entity
│   │   ├── bookModel.ts  # Book entity
│   │   └── issue.ts      # Issued-book record entity
│   ├── route/
│   │   ├── userRoute.ts     # /users  — CRUD for users
│   │   ├── memberRouter.ts  # /member — CRUD for members
│   │   ├── bookRoutes.ts    # /book   — CRUD for books
│   │   └── isseRoute.ts     # /issued — CRUD for issued books
│   └── view/             # (reserved for view helpers)
├── Dockerfile
├── docker-compose.yml
├── package.json
├── tsconfig.json
└── .env                  # Local env overrides (not committed)
```

---

## ⚙️ Prerequisites

| Tool            | Version  |
|-----------------|----------|
| Docker          | ≥ 24.x   |
| Docker Compose  | ≥ 2.x    |
| Node.js (local) | ≥ 20 LTS |

---

## 🚀 Running with Docker Compose (Recommended)

This is the easiest way to get both the API and the database running with a single command.

```bash
# From the backend/ directory
docker compose up --build
```

| Service    | Container       | Port   |
|------------|-----------------|--------|
| PostgreSQL | `lib_postgres`  | 5432   |
| API Server | `lib_backend`   | 3000   |

> The backend waits for the database health-check to pass before starting.

### Stop services

```bash
docker compose down
```

### Stop and wipe the database volume

```bash
docker compose down -v
```

---

## 💻 Running Locally (without Docker)

### 1. Start a PostgreSQL instance

You can use the DB-only service from Docker Compose:

```bash
docker compose up postgres -d
```

Or point `.env` to any existing PostgreSQL server.

### 2. Configure environment variables

Copy and edit the example file:

```bash
cp .env .env.local
```

Default `.env` values:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=postgres
DB_NAME=crud_db
PORT=3000
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The server auto-restarts on file changes (`ts-node-dev`).

### 5. Build for production

```bash
npm run build    # Compiles TypeScript → dist/
npm start        # Runs the compiled output
```

---

## 🌐 API Endpoints

All routes are relative to `http://localhost:3000`.

### Users — `/users`

| Method | Path        | Description         |
|--------|-------------|---------------------|
| GET    | `/users`    | List all users      |
| POST   | `/users`    | Create a user       |
| PUT    | `/users/:id`| Update a user       |
| DELETE | `/users/:id`| Delete a user       |

### Members — `/member`

| Method | Path           | Description         |
|--------|----------------|---------------------|
| GET    | `/member`      | List all members    |
| POST   | `/member`      | Register a member   |
| PUT    | `/member/:id`  | Update a member     |
| DELETE | `/member/:id`  | Remove a member     |

### Books — `/book`

| Method | Path        | Description       |
|--------|-------------|-------------------|
| GET    | `/book`     | List all books    |
| POST   | `/book`     | Add a book        |
| PUT    | `/book/:id` | Update a book     |
| DELETE | `/book/:id` | Delete a book     |

### Issued Books — `/issued`

| Method | Path           | Description              |
|--------|----------------|--------------------------|
| GET    | `/issued`      | List all issued records  |
| POST   | `/issued`      | Issue a book             |
| PUT    | `/issued/:id`  | Update issue record      |
| DELETE | `/issued/:id`  | Delete issue record      |

---

## 🛠️ Database

TypeORM runs with `synchronize: true` — it **auto-creates / updates tables** on every startup based on entity definitions. This is convenient for development but **should be disabled in production** in favour of proper migrations.

---

## 📄 License

ISC
