# Smart Task Manager

Production-ready full-stack task manager built with React (Vite), Node.js/Express, and MongoDB.

Quick start

1. Copy env files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

2. Using Docker (recommended):

```bash
docker compose up --build
```

3. Server API: http://localhost:5000
4. Client UI: http://localhost:5173

What's included

- JWT authentication with bcrypt password hashing
- Task CRUD with priority suggestion and overdue highlighting
- Filtering, search, pagination
- Analytics dashboard (charts)
- Docker and docker-compose for local development

Project structure

- server/: Express API, Mongoose models, middleware
- client/: React app (Vite), components, hooks, services
- docker-compose.yml: mongo + server + client

Notes

- Replace `JWT_SECRET` and `MONGO_URI` in `server/.env` before production deploy.
- Consider adding HTTPS, rate limiting, and CORS tightening before public deployment.
