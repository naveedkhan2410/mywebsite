# Naveed Khan — Professional Portfolio

A Next.js personal site showcasing program management leadership, professional journey, and portfolio placeholders.

## Run locally (easiest)

Double-click **`dev.bat`** in the project folder, then open **http://localhost:3000** once you see `Ready`.

> First load can take 30–60 seconds while Next.js compiles. A loading spinner will show in the browser during this time.

## Run from terminal

Node.js is not on your system PATH. Use the full path:

```powershell
cd D:\Projects\site
$env:PATH = "C:\Users\naveed.khan\Downloads\node-v24.15.0-win-x64;" + $env:PATH
npm run dev
```

Or:

```powershell
C:\Users\naveed.khan\Downloads\node-v24.15.0-win-x64\npm.cmd run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve production build |

## Chat assistant

A floating chat widget (bottom-right) answers questions about Naveed using **gpt-oss-20b** via [OpenRouter](https://openrouter.ai).

Add your API key to `.env`:

```
OPENROUTER_API_KEY=your_key_here
```

## Stack

- Next.js 15 (App Router + Turbopack)
- TypeScript
- Tailwind CSS v4
- Lucide icons
- OpenRouter (gpt-oss-20b)
