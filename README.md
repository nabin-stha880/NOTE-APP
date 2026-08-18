# Collaborative To-Do List REST API

A small, persistent REST API for creating and collaboratively tracking to-do tasks. It uses Node.js, Express, MongoDB, Mongoose, dotenv, and CORS.

## Features

- Persistent MongoDB task storage with timestamps.
- Full create, read, update, and delete API.
- `completed=true|false` filtering.
- Input validation, safe ObjectId handling, JSON parse errors, 404 handling, and centralized error responses.
- Postman collection and `.http` client examples.

## Project structure

```text
src/
  config/database.js       MongoDB connection
  controllers/taskController.js
  middleware/              404 and error handlers
  models/Task.js
  routes/taskRoutes.js
  app.js                   Express configuration
  server.js                startup and shutdown
postman/todo-api.postman_collection.json
api.http
DATABASE_SETUP.md
```

## Installation and environment

1. Clone or download this project, then open its root folder in PowerShell or Windows Terminal.
2. Install dependencies:

   ```powershell
   npm.cmd install
   ```

3. Create a root `.env` file by copying `.env.example`. Configure it for the local MongoDB service:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/collaborative_todo
   ```

4. Start MongoDB if it is not already running. On Windows, open **Services**, find **MongoDB Server (MongoDB)**, and start it.
5. Start the API:

   ```powershell
   npm.cmd run dev
   ```

6. Verify the API in a browser, Postman, or PowerShell at `http://localhost:5000/api/health`.

Expected development startup output:

```text
[nodemon] starting `node src/server.js`
MongoDB connected successfully
Server running on http://localhost:5000
```

Use Postman to test the CRUD endpoints below. `npm.cmd start` runs the same server without nodemon.

The default base URL is `http://localhost:5000`. Environment values are `PORT`, `MONGODB_URI`, and optional `NODE_ENV`.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks?completed=true` | List completed tasks (`false` also supported) |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Partially update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Create task

```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Complete REST API assignment",
  "description": "Finish backend implementation",
  "isCompleted": false,
  "dueDate": "2026-08-25T10:00:00.000Z"
}
```

Successful creation returns HTTP 201 and `{ "success": true, "message": "Task created successfully", "data": { ... } }`. Copy `data.id` from this response for GET ONE, PATCH, and DELETE.

### Update task

```json
{ "title": "Updated task title", "isCompleted": true }
```

`title` is required on create, trimmed, non-empty, and at most 100 characters. `isCompleted` must be a boolean; `dueDate` must be an ISO date string. Send `null` for `description` or `dueDate` to clear it.

## Responses and status codes

Success responses use `{ "success": true, "message": "...", "data": ... }`. Errors use `{ "success": false, "message": "..." }`; validation errors also include an `errors` array.

| Status | Meaning |
| --- | --- |
| 200 | Successful GET or PATCH |
| 201 | Task created |
| 204 | Task deleted (no body) |
| 400 | Invalid JSON, ID, query, or input |
| 404 | Missing task or unknown route |
| 500 | Unexpected server/database error |

## Postman

Import `postman/todo-api.postman_collection.json`. Its `baseUrl` defaults to `http://localhost:5000`; CREATE saves the returned `data.id` in the collection `taskId` variable automatically. Run CREATE first, then GET SINGLE, UPDATE, and DELETE. Each request has a simple status-code test.

## GitHub readiness

`.env` and `node_modules` are ignored. Do not commit credentials or the local MongoDB URI. To publish after reviewing changes:

```bash
git add .
git commit -m "Complete REST API implementation"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
