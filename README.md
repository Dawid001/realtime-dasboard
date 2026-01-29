# Live Dashboard

A real-time style dashboard built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Recharts**.

## What's inside

- **Stats cards** – Revenue, users, conversion, session time (updates every 4 seconds)
- **Area chart** – Traffic over the last 12 hours (simulated live data)
- **Bar chart** – Weekly activity
- Dark UI with a “live” indicator in the header

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Stack

- [Vite](https://vitejs.dev/) – build tool
- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) – styling
- [Recharts](https://recharts.org/) – charts

Data is mocked and refreshes every 4 seconds to simulate a live feed. You can later plug in a real API or WebSockets.
