# 🌌 Planets Project
Full-stack space-themed Q&A forum using **MySQL + Express + React (Vite)**

## Folders
- `planetsserver/` — Express API with Sequelize (MySQL). Dev middleware auto-attaches demo user.
- `planetsclient/` — React SPA (Vite).
- `planets_db.sql` — Schema + initial planets.

## Quickstart
1) **MySQL**
- In MySQL Workbench, open `planets_db.sql` and execute it
  **OR** run:
  ```sql
  CREATE DATABASE IF NOT EXISTS planets_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
  ```

2) **Server**
```bash
cd planetsserver
npm install
cp .env.example .env    # Windows: copy .env.example .env
npm run dev
```
- Server at http://localhost:5000

3) **Client**
```bash
cd planetsclient
npm install
cp .env.example .env    # Windows: copy .env.example .env
npm run dev
```
- Client at http://localhost:5173

### Demo Login
- username: `demo`
- password: `Purple-Rings!Planet#49281`