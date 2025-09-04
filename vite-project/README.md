# Book Finder (Vite + React)

Alex can search books via the Open Library API. Features include:

- Instant search by title with debounce
- Optional author filter
- Year range filters
- Sorting by title or year
- Pagination controls
- Book details modal (author, first publish year, subjects)
- Favorites with localStorage and a Favorites view
- Responsive grid and accessible semantics

## Run locally

1. Install dependencies
   npm install
2. Start dev server
   npm run dev
3. Open the URL shown in the terminal (e.g., http://localhost:5173)

## Tech

- React + Vite
- Open Library Search API: `https://openlibrary.org/search.json?title={title}&author={author}&page={page}`

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
