# PR Review Dashboard

A small console where engineers read code review results for their pull requests.

There is no backend. Review data lives in JSON files under `src/data/`. Small async
functions in `src/api/` return that data after a short delay, so the loading, empty and
error states behave as they would against a real API.

## Stack

- [Vite](https://vite.dev) and [React](https://react.dev) with TypeScript
- [Tailwind CSS](https://tailwindcss.com) for styling
- [TanStack Query](https://tanstack.com/query) for data fetching and caching
- [React Router](https://reactrouter.com) for pages

## Run it

You need Node.js 20 or newer.

```sh
npm install
npm run dev
```

Then open the URL that Vite prints, usually <http://localhost:5173>.

## Scripts

| Command             | What it does                                 |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Starts the dev server with hot reload        |
| `npm run build`     | Type-checks and builds to `dist/`            |
| `npm run preview`   | Serves the built app from `dist/`            |
| `npm run typecheck` | Runs the TypeScript compiler without output  |
| `npm run lint`      | Lints the code with oxlint                   |

## Pages

| Route                                   | Shows                                              |
| --------------------------------------- | -------------------------------------------------- |
| `/`                                     | All reviews                                        |
| `/reviews/:reviewId`                    | One review: its summary and findings               |
| `/reviews/:reviewId/findings/:findingId`| One finding: its explanation and the cited code    |

Every page has breadcrumbs (Reviews / PR title / Finding) so you can go back.

## See every state

Add a `mock` query parameter to any page URL to force a state:

| URL                              | Result                                       |
| -------------------------------- | -------------------------------------------- |
| `/`                              | Normal data, after a short loading skeleton  |
| `/?mock=empty`                   | The empty state                              |
| `/?mock=error`                   | The error state with a **Try again** button  |
| `/reviews/rv-1042?mock=empty`    | A review with no findings                    |
| `/reviews/rv-1042?mock=error`    | The error state on the review page           |
| `/reviews/unknown`               | The "Review not found" state                 |

Remove the parameter and reload to go back to normal data.

## Project layout

```
src/
  api/          async functions that serve the JSON data
  components/   small, single-purpose UI components
  data/         the JSON data
  lib/          helpers, such as time formatting
  pages/        one component per route
```
