# YT Watch Later

A full-stack MERN application to save YouTube videos and watch them later.

## Features
- Google OAuth login
- Save YouTube videos by pasting a URL
- Auto-fetches video title and thumbnail
- Delete saved videos
- Persistent storage per user account

## Tech Stack
- **Frontend:** React (Vite), Axios, React Router
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas (Mongoose)
- **Auth:** Google OAuth 2.0 + JWT (httpOnly cookie)

## Setup

### Backend
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
CLIENT_URL=http://localhost:5173
```

```bash
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```
