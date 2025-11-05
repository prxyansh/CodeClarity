# CodeClarity – How to Run Locally (macOS)

These steps let you run the Next.js app on your machine and view it in Chrome or VS Code’s Simple Browser.

## 1) Prerequisites (one-time)
- Homebrew installed
- Node.js and npm installed

If Node.js isn’t installed:
```zsh
brew install node
node --version
npm --version
```

## 2) Install dependencies
From the project root:
```zsh
cd /Users/prx./Documents/Course/SE:Proj
npm install
```
Optional:
```zsh
npm audit
npm audit fix
```

## 3) Start the dev server (port 9002)
Preferred:
```zsh
npm run dev
```
If you see “next: command not found”, use the direct CLI path:
```zsh
node node_modules/next/dist/bin/next dev --turbopack -p 9002
```
If port 9002 is busy, pick another port (e.g., 3000):
```zsh
node node_modules/next/dist/bin/next dev --turbopack -p 3000
```

## 4) Open in Chrome
```zsh
open -a "Google Chrome" http://localhost:9002
```

## 5) Open in VS Code Simple Browser
- Command Palette → “Simple Browser: Show” → enter `http://localhost:9002`

## 6) Optional: Genkit AI dev server
Only needed if you’re exercising AI workflows in `src/ai`:
```zsh
npm run genkit:dev
# or
npm run genkit:watch
```

## 7) Useful scripts
```zsh
# Type-check only (no build)
npm run typecheck

# Production build (ignores TS/ESLint build errors by design)
npm run build

# Start production server (after build)
npm start
```

## Notes for this repo
- Custom dev port: 9002 (see `package.json`)
- Build ignores TS/ESLint errors (see `next.config.ts`)
- Path alias `@/*` → `src/*` (see `tsconfig.json`)
