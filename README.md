# Playback Pages

**Your soundtrack, one page at a time.**

Playback Pages is a personal music journaling application that lets users document songs, capture memories, organize music collections, and reflect on the moments connected to their favorite tracks.

Inspired by the connection between music and personal memories, Playback Pages provides a space to turn everyday listening experiences into a collection of meaningful stories.

## ✨ Features

### Music Journal
- Create, view, edit, and delete journal entries.
- Search for songs using the Spotify Web API.
- View song titles, artists, albums, and album artwork.
- Record moods, dates, and personal reflections.
- Organize journal entries into music collections.

### Music Collections
- Create and manage personalized music collections.
- Add or remove journal entries from collections.
- Edit collection names and descriptions.
- View the songs associated with each collection.

### Insights
- View journal statistics and listening-related insights.
- Explore favorite moods and top artists.
- Track journal activity through a timeline.
- View collection and song statistics.

### User Authentication
- Register and log in using an email address and password.
- Secure password hashing with bcrypt.
- JWT-based authentication.
- Protected API endpoints.
- User-specific journal entries and collections.
- Account-level data isolation.

### Personalization
- Light and dark themes.
- Customizable profile settings.
- Responsive interface for different screen sizes.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | CSS |
| Routing | React Router |
| Icons | Lucide React |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Music Data | Spotify Web API |
| Development Tools | Git, GitHub, Thunder Client |

## 📁 Project Structure

```text
playback-pages/
│
├── client/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── pages/
│       ├── types/
│       ├── App.tsx
│       └── main.tsx
│
├── server/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── generated/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.ts
│   └── .env
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- PostgreSQL
- Git

A Spotify Developer application is also required for Spotify song search functionality.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/playback-pages.git

cd playback-pages
```

### 2. Set Up the Backend

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secure_random_secret"

SPOTIFY_CLIENT_ID="your_spotify_client_id"
SPOTIFY_CLIENT_SECRET="your_spotify_client_secret"
```

Replace the placeholder values with your own credentials. Never commit your `.env` file or expose your API secrets.

### Spotify API Setup

To enable Spotify song search, you'll need your own Spotify Developer application.

1. Visit the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard).
2. Log in using your Spotify account.
3. Create a new application.
4. Copy your application's Client ID and Client Secret.
5. Add these credentials to your `server/.env` file.

Each developer should use their own Spotify API credentials. Do not share or commit your Client Secret.

Run database migrations:

```bash
npx prisma migrate dev
```

Generate the Prisma Client:

```bash
npx prisma generate
```

Start the backend development server:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Set Up the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## 🔌 API Overview

The backend provides REST API endpoints for managing users, journal entries, collections, and Spotify song searches.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new account |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/entries` | Retrieve authenticated user's entries |
| GET | `/api/entries/:id` | Retrieve a specific entry |
| POST | `/api/entries` | Create a journal entry |
| PUT | `/api/entries/:id` | Update a journal entry |
| DELETE | `/api/entries/:id` | Delete a journal entry |
| GET | `/api/collections` | Retrieve authenticated user's collections |
| GET | `/api/collections/:id` | Retrieve a specific collection |
| POST | `/api/collections` | Create a collection |
| PUT | `/api/collections/:id` | Update a collection |
| DELETE | `/api/collections/:id` | Delete a collection |
| GET | `/api/spotify/search` | Search for Spotify tracks |

**Note:** Journal entry and collection endpoints require a valid JWT Bearer Token.

## 🎨 Design

Playback Pages features a nostalgic, editorial-inspired visual style that draws inspiration from music journals and scrapbook layouts.

**Color Palette**

| Color | Hex Code |
|---|---|
| Orient | `#026884` |
| Sisal | `#D9CCBA` |
| Breaker Bay | `#5FA0A6` |
| Trinidad | `#E1440A` |
| Tabasco | `#9B2F15` |
| Background | `#F8F6F1` |

**Typography**
- Special Gothic Expanded One — Headings and branding
- Work Sans — Body text and interface elements

## 📸 Screenshots

*Screenshots coming soon.*

<!-- Add application screenshots here. -->

## 🗺️ Development Roadmap

- [x] Frontend interface and navigation
- [x] Journal entry management
- [x] Music collections
- [x] Insights dashboard
- [x] Theme and profile settings
- [x] Backend REST API
- [x] PostgreSQL database integration
- [x] Frontend and backend API integration
- [x] Spotify Web API integration
- [x] JWT authentication and user data isolation
- [ ] Frontend authentication integration
- [ ] Error handling and validation improvements
- [ ] Comprehensive testing and UI/UX refinement
- [ ] Application deployment

## 👩‍💻 Author

**Lorenze Mari**

---

*Playback Pages — Your soundtrack, one page at a time.*