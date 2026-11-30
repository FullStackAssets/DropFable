# DropFable

Published site for [dropfable.com](https://dropfable.com). The root `index.html` and `assets/` are the production build.

Application source, including the Deepseek-backed API, is in [`app/`](app/). Hosted generation defaults to Deepseek (`DEEPSEEK_API_KEY`). The browser factory still runs when no API origin is configured.

```bash
cd app
npm install
cp .env.example .env.local
# set DEEPSEEK_API_KEY
npm run dev
```
