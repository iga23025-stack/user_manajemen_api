# User Management API

Simple REST API with JWT authentication, PostgreSQL, and Cloudinary avatar uploads.

Features:
- Register & Login with JWT
- Protected CRUD endpoints for users
- Upload avatar to Cloudinary
- CORS restricted to configured origins
- Helmet for security headers

Quick start
1. Copy `.env.example` to `.env` and fill values.
2. Install dependencies: `npm install`
3. Create the `users` table in your Postgres DB (see schema in README).
4. Start server: `npm start`

DB schema
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  avatar_url TEXT,
  updated_at TIMESTAMP
);

API Documentation
- A Postman collection is included at `docs/postman_collection.json` (example requests for register, login, users, avatar upload).

Environment
- Copy `.env.example` to `.env` and fill in your secrets: DATABASE_URL, JWT_SECRET, CLOUDINARY_* and CLIENT_ORIGINS. All sensitive configuration must be stored in `.env` and never committed.

