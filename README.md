# Playback Pages 🎧

**Your soundtrack, one page at a time.**

Playback Pages is a personal music journaling web application where users can document the songs that become part of their stories. Save meaningful tracks, write reflections, track moods, and organize musical memories into collections.

## ✨ Features

- **Music Journal** – Create, view, edit, and delete personal song entries.
- **Song Selection** – Choose from sample songs to associate with journal entries.
- **Personal Reflections** – Write about the memories, experiences, and emotions connected to each song.
- **Mood Tracking** – Associate moods with journal entries and discover your most frequently recorded mood.
- **Collections** – Create, edit, and delete custom collections to organize journal entries.
- **Multiple Collections** – Add a single journal entry to multiple collections.
- **Dashboard** – View journal statistics, favorite moods, collection counts, and recent entries.
- **Search and Filtering** – Find journal entries using song titles, artists, reflections, and mood filters.
- **Local Storage** – Preserve journal entries and collections between browser sessions.

## 🛠️ Tech Stack

### Current Implementation
- React
- Vite
- TypeScript
- CSS
- React Router
- Lucide React
- Browser Local Storage

### Planned Technologies
- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- Spotify Web API

## 📁 Project Structure

```text
playback-pages/
└── client/
    ├── public/
    └── src/
        ├── assets/
        ├── components/
        │   └── layout/
        ├── pages/
        ├── styles/
        ├── types/
        ├── App.tsx
        └── main.tsx
```

## 🚀 Getting Started

### Prerequisites
- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/lmcl-codes/playback-pages.git
   ```

2. Navigate to the frontend directory:

   ```bash
   cd playback-pages/client
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite in your browser.

## 🗺️ Development Roadmap

- [x] Set up React + Vite + TypeScript frontend
- [x] Implement dashboard and journal pages
- [x] Implement journal entry creation, editing, and deletion
- [x] Add mood tracking and journal statistics
- [x] Implement collection management
- [x] Add Local Storage persistence
- [ ] Integrate Spotify Web API for song search and metadata
- [ ] Develop Express.js REST API
- [ ] Set up PostgreSQL database and Prisma ORM
- [ ] Implement backend-based data persistence
- [ ] Improve validation, error handling, and testing
- [ ] Deploy the application

## 📌 Project Status

**Currently under development.**

Playback Pages is currently a frontend-focused implementation. Journal entries and collections are stored locally in the browser. Backend development, database integration, and Spotify API functionality are planned for future iterations.

## 📄 License

This project is currently a personal portfolio project. Licensing details will be added later.