# ✨ Vibe Task Board

A lightweight task management app with automatic mood classification based on task titles.

## Features

- ➕ Add tasks with auto mood detection
- ✅ Mark tasks as complete
- 🗑️ Delete tasks
- 📊 Progress tracking
- 🎨 Beautiful gradient UI with Tailwind CSS
- 🔄 Real-time syncing between frontend and backend

## Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Flask + Flask-CORS
- **API Communication**: Axios

## Mood Classification

Tasks are automatically classified into moods based on keywords:

| Mood | Keywords |
|------|----------|
| ⚡ Urgent | urgent, asap, now |
| 💡 Creative | creative, idea, design |
| 🔥 High Focus | focus, important, work |
| 🌱 Calm | (default) |

## Getting Started

### Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Install dependencies:
```bash
pip install flask flask-cors
```

2. Start the Flask server:
```bash
python backend/app.py
```

The API will be available at `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Fetch all tasks |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/<id>/complete` | Mark task as complete |
| DELETE | `/tasks/<id>` | Delete a task |

## Project Structure

```
.
├── backend/
│   └── app.py                 # Flask API server
├── frontend/
│   ├── index.html             # HTML entry point
│   ├── package.json           # Frontend dependencies
│   ├── vite.config.js         # Vite configuration
│   ├── tailwind.config.js     # Tailwind CSS config
│   ├── postcss.config.js      # PostCSS config
│   └── src/
│       ├── main.jsx           # React entry point
│       ├── App.jsx            # Main app component
│       └── index.css          # Global styles
└── .gitignore                 # Git ignore rules
```

## Development

### Build frontend for production:
```bash
cd frontend
npm run build
```

### Preview production build:
```bash
cd frontend
npm run preview
```

## Notes

- Tasks are stored in memory and will be cleared on server restart
- For persistence, consider adding a database (SQLite, PostgreSQL, etc.)
- CORS is enabled to allow frontend requests from different ports

## License

MIT
