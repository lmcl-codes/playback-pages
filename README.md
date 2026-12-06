# 🎧 Playback Pages

**Your soundtrack, one page at a time.**

Playback Pages is a personal music journal where users can document the songs that become part of their lives. Search for music, create journal entries, organize songs into collections, and reflect on your listening experiences through personal insights.

🌐 **Live Website:** https://playback-pages.vercel.app

<img width="3840" height="2160" alt="PLAYBACK_PAGES_1" src="https://github.com/user-attachments/assets/316583b4-4ec5-4918-8e5c-59c8933b1b40" />
<img width="3840" height="2160" alt="PLAYBACK_PAGES_2" src="https://github.com/user-attachments/assets/737664d3-3cb3-4aa8-a6a2-4de0cf2f17e3" />
<img width="3840" height="2160" alt="PLAYBACK_PAGES_3" src="https://github.com/user-attachments/assets/b0803aa9-29f6-42f0-af48-6f0bd39323b9" />

---

## ✨ Features

- **User Authentication** – Register and log in securely using password hashing and JWT-based authentication.
- **Music Search** – Search for songs using the Spotify Web API.
- **Personal Music Journal** – Create, view, edit, and delete journal entries.
- **Collections** – Organize journal entries into personalized music collections.
- **Insights Dashboard** – View statistics and insights about your music journal.
- **Personalization** – Customize profile information and application appearance.
- **Responsive Design** – Access the application across desktop, tablet, and mobile devices.
- **Data Isolation** – Each user has access only to their own journal entries and collections.

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Vite
- React Router
- CSS

### Backend
- Node.js
- Express.js
- TypeScript
- Prisma ORM
- JWT Authentication
- bcrypt

### Database & External API
- PostgreSQL
- Neon PostgreSQL
- Spotify Web API

### Deployment & Tools
- Git and GitHub
- Vercel – Frontend hosting
- Render – Backend hosting
- Neon – Database hosting

## 🏗️ Architecture

Playback Pages uses a client-server architecture.

1. The React frontend handles the user interface and interactions.
2. The Express backend provides REST API endpoints and handles application logic.
3. Prisma ORM manages database operations with PostgreSQL.
4. JWT authentication protects user-specific resources.
5. The Spotify Web API provides music search functionality.

```text
                 ┌──────────────────────┐
                 │       User           │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   React + Vite       │
                 │   Frontend           │
                 │   (Vercel)           │
                 └──────────┬───────────┘
                            │ REST API
                            ▼
                 ┌──────────────────────┐
                 │   Express + Node.js  │
                 │   Backend (Render)  │
                 └───────┬──────────────┘
                         │
                ┌────────┴─────────┐
                ▼                  ▼
       ┌────────────────┐  ┌────────────────┐
       │ PostgreSQL     │  │ Spotify Web API│
       │ (Neon)         │  │ Music Search   │
       └────────────────┘  └────────────────┘
```

## 📁 Project Structure

```text
playback-pages/
│
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
│
├── server/                 # Express backend
│   ├── prisma/             # Database schema and migrations
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.ts
│   ├── package.json
│   └── prisma.config.ts
│
└── README.md
```

## 🚀 Getting Started

Follow these instructions to run Playback Pages locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- PostgreSQL
- Git

You will also need Spotify Developer credentials to enable music search.

### 1. Clone the Repository

```bash
git clone https://github.com/lmcl-codes/playback-pages.git

cd playback-pages
```

### 2. Set Up the Backend

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server/` directory and configure the required environment variables.

```env
DATABASE_URL="your_postgresql_connection_string"
DIRECT_URL="your_direct_postgresql_connection_string"
JWT_SECRET="your_jwt_secret"
SPOTIFY_CLIENT_ID="your_spotify_client_id"
SPOTIFY_CLIENT_SECRET="your_spotify_client_secret"
CLIENT_URL="http://localhost:5173"
```

Configure your PostgreSQL database and run the migrations:

```bash
npx prisma migrate dev
npx prisma generate
```

Start the backend development server:

```bash
npm run dev
```

The backend should run at:

`http://localhost:5000`

### 3. Set Up the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
```

Create a `.env` file inside the `client/` directory:

```env
VITE_API_URL="http://localhost:5000/api"
```

Start the frontend development server:

```bash
npm run dev
```

The frontend should run at:

`http://localhost:5173`

## 🔐 Environment Variables

The application requires environment variables for database access, authentication, Spotify integration, and frontend-backend communication.

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL pooled connection string |
| `DIRECT_URL` | Direct PostgreSQL connection string for Prisma migrations |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `SPOTIFY_CLIENT_ID` | Spotify Developer application client ID |
| `SPOTIFY_CLIENT_SECRET` | Spotify Developer application client secret |
| `CLIENT_URL` | Allowed frontend origin for CORS |
| `VITE_API_URL` | Backend API base URL used by the frontend |

**Important:** Never commit `.env` files, database credentials, JWT secrets, or Spotify client secrets to GitHub.

## 🌍 Deployment

Playback Pages is deployed using the following services:

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://playback-pages.vercel.app |
| Backend | Render | https://playback-pages.onrender.com |
| Database | Neon | PostgreSQL |

### Production Configuration

The frontend uses the following environment variable in Vercel:

```env
VITE_API_URL=https://playback-pages.onrender.com/api
```

The backend uses the following environment variables in Render:

- `DATABASE_URL`
- `DIRECT_URL`
- `JWT_SECRET`
- `SPOTIFY_CLIENT_ID`
- `SPOTIFY_CLIENT_SECRET`
- `CLIENT_URL`
- `NODE_ENV`

Database migrations are deployed using:

```bash
npx prisma migrate deploy
```

**Note:** The backend currently uses Render's free instance, which may spin down after inactivity. The first request after an idle period may take longer to respond.

## 🎵 About the Project

Playback Pages was developed as a full-stack web development project to explore frontend development, backend architecture, database management, authentication, and third-party API integration.

The project focuses on creating a personal space where music becomes more than something to listen to—it becomes something to remember.

**Your soundtrack, one page at a time.** ❤️

---

*Developed by [Lorenze Mari](https://github.com/lmcl-codes).*
