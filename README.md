# Playback Pages 🎧

**Your soundtrack, one page at a time.**

Playback Pages is a personal music journaling web application where users can document the songs that become part of their stories. Save meaningful tracks, write personal reflections, track moods, and organize musical memories into collections.

## ✨ Features

### Music Journaling
- **Journal Management** – Create, view, edit, and delete personal song entries.
- **Song Selection** – Choose from sample songs to associate with journal entries.
- **Personal Reflections** – Write about the memories, experiences, and emotions connected to each song.
- **Mood Tracking** – Associate moods with journal entries and discover frequently recorded moods.
- **Memory Dates** – Record when a particular musical memory happened.

### Collections
- **Collection Management** – Create, edit, and delete custom collections.
- **Multiple Collections** – Organize a single journal entry into multiple collections.
- **Collection Organization** – View the songs assigned to each collection and track collection sizes.

### Dashboard & Insights
- **Dashboard** – View journal statistics, favorite moods, collection counts, and recent entries.
- **Search and Filtering** – Find journal entries using song titles, artists, reflections, and mood filters.
- **Music Insights** – Explore musical habits through journal statistics, mood distribution, musical timelines, and favorite artists and albums.
- **Personal Milestones** – Track progress through achievements based on journaling activity.

### Settings & Personalization
- **Profile Customization** – Personalize your display name and profile bio.
- **Theme Preferences** – Switch between light and dark themes.
- **Data Export** – Download a JSON backup of journal entries, collections, and profile information.

### Data Persistence
- **Local Storage** – Preserve journal entries, collections, profile information, and theme preferences between browser sessions.

## 🛠️ Tech Stack

### Current Implementation
- **React** – Component-based user interface
- **Vite** – Frontend development and build tooling
- **TypeScript** – Static typing
- **CSS** – Styling and responsive layouts
- **React Router** – Client-side navigation
- **Lucide React** – Icon library
- **Browser Local Storage** – Client-side data persistence

### Planned Technologies
- **Node.js** – JavaScript runtime for backend development
- **Express.js** – REST API development
- **PostgreSQL** – Relational database
- **Prisma ORM** – Database access and management
- **Spotify Web API** – Song search, metadata, and album artwork

## 📁 Project Structure

```text
playback-pages/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   └── layout/
│       ├── pages/
│       │   ├── Dashboard.tsx
│       │   ├── NewEntry.tsx
│       │   ├── Journal.tsx
│       │   ├── Collections.tsx
│       │   ├── Insights.tsx
│       │   ├── Settings.tsx
│       │   └── PlaceholderPage.tsx
│       ├── styles/
│       ├── types/
│       ├── App.tsx
│       ├── index.css
│       └── main.tsx
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js
- npm
- Git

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
- [x] Implement dashboard and navigation
- [x] Implement journal entry creation, viewing, editing, and deletion
- [x] Add song selection, personal reflections, and mood tracking
- [x] Implement collection management
- [x] Support assigning entries to multiple collections
- [x] Add search and mood filtering
- [x] Implement dashboard statistics and recent entries
- [x] Develop Music Insights dashboard
- [x] Add personal music milestones
- [x] Implement profile customization and theme preferences
- [x] Add light and dark themes
- [x] Implement JSON data export
- [x] Add Local Storage persistence
- [x] Implement responsive layouts and mobile navigation
- [ ] Integrate Spotify Web API for song search and metadata
- [ ] Develop Express.js REST API
- [ ] Set up PostgreSQL database and Prisma ORM
- [ ] Implement backend-based data persistence
- [ ] Improve validation, error handling, and testing
- [ ] Deploy the application

## 📌 Project Status

**Currently under development.**

Playback Pages currently has a functional frontend with journal management, collection organization, personalized music insights, and customizable settings.

Journal entries, collections, profile information, and theme preferences are stored locally in the browser. The current song selection uses sample data.

Backend development, database integration, Spotify Web API functionality, and deployment are planned for future iterations.

## 📄 License

This project is currently a personal portfolio project. Licensing details will be added later.