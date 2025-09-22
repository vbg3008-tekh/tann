# Tanstackk

A React + TypeScript demo project using Vite, TanStack Query, React Router, Axios, and TailwindCSS.  
It fetches posts from [JSONPlaceholder](https://jsonplaceholder.typicode.com), displays them in a grid, and demonstrates both classic and TanStack Query-based data fetching.

## Features

- **React 19 + TypeScript**
- **Vite** for fast development and builds
- **TailwindCSS** for styling
- **TanStack Query** for advanced data fetching and caching
- **React Router** for navigation
- **Axios** for API requests
- **React Hot Toast** for notifications
- **Post listing, pagination, and single post view**
- **Delete post demo (confirmation only, no actual API delete)**

## Getting Started

### Install dependencies

```sh
npm install
```

### Run in development

```sh
npm run dev
```

### Build for production

```sh
npm run build
```

### Preview production build

```sh
npm run preview
```

## Project Structure

```
tanstackk/
├── public/
│   └── vite.svg
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── App.css
│   ├── vite-env.d.ts
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── Layouts/
│   │   │   ├── Footer.tsx
│   │   │   ├── Header.tsx
│   │   │   └── MainLayout.tsx
│   │   └── UI/
│   │       ├── FetchOld.tsx
│   │       ├── FetchRQ.tsx
│   │       ├── Home.tsx
│   │       └── SingleElement.tsx
│   └── utils/
│       └── api/
│           └── api.tsx
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
└── .gitignore
```

## Key Files

- `src/App.tsx`: Main app setup, routing, and TanStack Query provider.
- `src/components/UI/FetchOld.tsx`: Classic API fetch demo.
- `src/components/UI/FetchRQ.tsx`: TanStack Query fetch demo with pagination and delete.
- `src/components/UI/SingleElement.tsx`: Single post view.
- `src/utils/api/api.tsx`: API functions using Axios.

## Routing

- `/` — Home
- `/fetchold` — Classic fetch demo
- `/fetchrq` — TanStack Query fetch demo
- `/rq/:id` — Single post view

## License

MIT

---

Made by Vignesh Gawali
