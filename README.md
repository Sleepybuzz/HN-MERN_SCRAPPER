# HN Reader — MERN Stack Assignment

A full-stack Hacker News scraper and reader built with MongoDB, Express, React, and Node.js.

---

## Features

- **Web Scraper** — Scrapes top 10 HN stories on server start & via `POST /api/scrape`
- **JWT Authentication** — Register / login with bcrypt-hashed passwords
- **Story Feed** — Sorted by points (desc), with pagination (`?page=1&limit=10`)
- **Bookmarks** — Toggle-bookmark per story, persisted to MongoDB, protected route
- **React Context API** — Auth state management across the app

---

## Project Structure

```
hn-mern/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # register, login, getMe
│   │   ├── scraperController.js# scrapeHackerNews, runScraper, scrapeOnStartup
│   │   └── storyController.js  # getAllStories, getStoryById, toggleBookmark
│   ├── middleware/
│   │   ├── auth.js             # JWT protect middleware
│   │   └── errorHandler.js     # Centralised error handler
│   ├── models/
│   │   ├── User.js             # User schema (username, email, password, bookmarks)
│   │   └── Story.js            # Story schema (title, url, points, author, postedAt)
│   ├── routes/
│   │   ├── auth.js             # /api/auth/*
│   │   ├── stories.js          # /api/stories/*
│   │   └── scraper.js          # /api/scrape
│   ├── .env.example
│   ├── package.json
│   └── server.js               # Entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── axiosInstance.js # Axios with auth interceptors
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── Pagination.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   └── StoryCard.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx  # React Context for auth state
    │   ├── pages/
    │   │   ├── BookmarksPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   └── StoriesPage.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── index.js
    └── package.json
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env — set MONGODB_URI and JWT_SECRET
npm install
npm start
```

The server starts on `http://localhost:5000`, connects to MongoDB, and auto-scrapes HN.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

React app runs on `http://localhost:3000` (proxies API calls to port 5000).

---

## API Reference

### Auth

| Method | Endpoint             | Body                          | Auth |
|--------|----------------------|-------------------------------|------|
| POST   | /api/auth/register   | `{username, email, password}` | —    |
| POST   | /api/auth/login      | `{email, password}`           | —    |
| GET    | /api/auth/me         | —                             | ✓    |

### Stories

| Method | Endpoint                   | Query Params        | Auth |
|--------|----------------------------|---------------------|------|
| GET    | /api/stories               | `?page=1&limit=10`  | —    |
| GET    | /api/stories/:id           | —                   | —    |
| POST   | /api/stories/:id/bookmark  | —                   | ✓    |

### Scraper

| Method | Endpoint    | Description                        |
|--------|-------------|------------------------------------|
| POST   | /api/scrape | Trigger a fresh scrape of HN top 10|

---

## Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hn_scraper
JWT_SECRET=change_me_to_a_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:3000
```

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Database  | MongoDB + Mongoose                |
| Backend   | Node.js, Express, JWT, bcryptjs   |
| Scraper   | Axios + Cheerio                   |
| Frontend  | React 18, React Router v6, Axios  |
| Styling   | Plain CSS (IBM Plex fonts)        |
