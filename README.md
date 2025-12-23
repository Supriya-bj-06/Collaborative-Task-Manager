# Collaborative Task Manager

Full-stack app with React + Tailwind on the client and Node/Express + MongoDB on the server. Features JWT auth, RBAC (manager/user), task CRUD with pagination, activity logs, rate limiting, and Socket.io realtime updates. Managers can create/assign/edit/delete; users can update their own task status. Includes dark mode and drag-and-drop status changes.

## Structure
- `server/` – Express API, MongoDB models, Socket.io
- `client/` – Vite + React frontend with Context API and Tailwind

## Prerequisites
- Node.js 18+
- MongoDB running locally (or provide `MONGO_URI`)

## Setup
1) Install dependencies
```bash
cd "C:/Users/cheth/OneDrive/Desktop/Task Manager/server" && npm install
cd "C:/Users/cheth/OneDrive/Desktop/Task Manager/client" && npm install
```

2) Configure env vars  
Create `server/.env` based on `server/example.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/task_manager
JWT_SECRET=supersecretjwt
CLIENT_ORIGIN=http://localhost:5173
```

3) Run the backend
```bash
cd server
npm run dev
```

4) Run the frontend
```bash
cd client
npm run dev
```

The app will be at `http://localhost:5173` (API at `http://localhost:5000`).

## API Notes
- Auth: `POST /api/auth/signup`, `POST /api/auth/login`
- Tasks: `GET /api/tasks?page=&limit=`, `POST /api/tasks` (manager), `PUT /api/tasks/:id`, `DELETE /api/tasks/:id` (manager)
- Logs: `GET /api/logs?taskId=&page=&limit=`
- Auth header: `Authorization: Bearer <token>`

## Frontend
- Contexts: `AuthContext` for auth/token, `TaskContext` for tasks + sockets, `ThemeContext` for dark mode.
- Pages: Login, Signup, Dashboard (list + pagination), Tasks (drag/drop columns, manager task form).

## Realtime
- Socket.io client registers with `register` event (user id) for targeted task updates. Server broadcasts create/update/delete events to affected users and a global channel.

## Security
- JWT auth + role guard middleware
- Express rate limiter and helmet
- CORS locked to `CLIENT_ORIGIN`

## Testing / lint
- Lint scripts are placeholders; add eslint/prettier as desired.


