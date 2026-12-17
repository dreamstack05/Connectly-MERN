# Connectly — MERN Social Media Application

A beginner-friendly full-stack social media starter built with MongoDB, Express, React and Node.js.

## Features
- Register and log in with JWT authentication
- Edit profile (name, bio, avatar URL)
- Create, edit and delete posts
- Upload post images (stored in `backend/uploads`)
- Like/unlike posts
- Add and delete your own comments
- Follow/unfollow users
- Home feed and discover users
- Responsive layout

## Requirements
- Node.js 18+ and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- VS Code

## 1. Start MongoDB
For a local MongoDB installation, start the MongoDB service using Windows Services, or run your MongoDB server as you normally do.

The backend uses this default database:
`mongodb://127.0.0.1:27017/connectly`

## 2. Configure the backend
Open a PowerShell terminal:

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run dev
```

The backend runs at `http://localhost:5000`.
Check `http://localhost:5000/api/health` to verify it is running.

Open `backend/.env` and change `JWT_SECRET` to a long random secret before using the app beyond local development. If you use MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

## 3. Configure the frontend
Open a second PowerShell terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## 4. Test the app
1. Register a new account.
2. Log in.
3. Edit your profile from the Profile page.
4. Create a post and optionally select an image.
5. Like a post and add a comment.
6. Open Discover and follow another account. To test two users, register a second account in another browser profile.
7. Return to Home to see the feed from accounts you follow.

## Project structure
```text
Connectly-MERN/
  backend/
    config/
    middleware/
    models/
    routes/
    uploads/
    .env.example
    server.js
  frontend/
    public/images/
    src/
      components/
      context/
      pages/
      services/
      App.jsx
      main.jsx
      styles.css
```

## Where data is stored
- Users, posts, comments and follow relationships are stored in MongoDB.
- Uploaded post images are stored as files in `backend/uploads/`.
- Each post stores the relative image URL in MongoDB.
- The browser stores the JWT in localStorage for this learning project.

## Notes
- This is a local-development starter, not a production-hardened social network.
- Before public deployment, add rate limiting, stricter validation, secure cookie-based authentication, image size/type scanning, cloud image storage, tests, and production CORS settings.
- Never commit `.env`, real passwords, or private secrets to GitHub.
