# MovieShow

**MovieShow** is a lightweight React + Vite movie discovery app built on top of The Movie Database (TMDb) API. It provides a modern UI for browsing trending movies, searching titles, and viewing movie details with trailers.

---

## 🚀 Features

- 🌟 Browse trending & popular movies (and TV shows / people)
- 🔍 Search movies by title
- 🎬 View movie details + watch trailers
- 📱 Responsive sidebar navigation with mobile drawer
- 🎨 Modern UI built with Tailwind CSS

---

## 🧰 Tech Stack

- React 18
- Vite
- React Router v7
- Tailwind CSS
- TMDb API

---

## ✅ Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run development server

```bash
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

### 3) Build for production

```bash
npm run build
```

### 4) Preview production build

```bash
npm run preview
```

---

## 🔧 Configuration

The API key is configured using an environment variable. Create a `.env` file in the project root with:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

If you do not provide a key, a built-in demo key will be used (for limited usage).

---

## 🗂️ Project Structure

- `src/` - main source code
  - `components/` - UI components (MovieCard, MovieGrid, MovieDetail, etc.)
  - `partails/` - layout pieces (Sidenav, Topnav)
  - `utlis/` - API helpers and utilities

---

## 📝 Notes

- This app uses the TMDb API, so it requires a (free) TMDb API key for production use.
- The app is primarily for learning and demo purposes.

---

## ⭐ Improvements (Optional)

If you'd like, I can also add:

- Favorites list (saved to localStorage)
- Infinite scrolling / pagination
- Filtering by genre / year
- Dark/light theme toggle
- Better accessibility (keyboard nav, aria labels)
