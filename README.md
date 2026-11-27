# 🌏 Life Atlas

**Plan your life, explore the world.**

Life Atlas is a personal organization and travel planner: trips planned day by day, savings goals with real projections, a wishlist, a life planner — and a cinematic **Presentation Mode** that turns a trip into a browser-based talk.

> **Live demo:** _coming soon on GitHub Pages_ · **Presentation:** `…/life-atlas/#/present`
> The public demo contains only fictional example data.

---

## ✨ Features

| Module | What it does |
|---|---|
| **Travel Planner** | Multi-country trips, day-by-day itinerary with reorderable activities, map / calendar / timeline / cards views, budget by country & category (planned vs spent, estimate vs confirmed), document & packing checklist, bookings, links, sources, Markdown export, planning progress |
| **Presentation Mode** | 15-slide English presentation, keyboard navigation, fullscreen, speaker notes, slide overview, progress bar, interactive route map, animated counters, study kit (script, phrases, glossary, photo credits), print-to-PDF layout |
| **Goals & Savings** | % complete, remaining, monthly saving needed, forecast date, “what if I change my monthly saving?” simulator, link to a trip or wish |
| **Wishlist** | Price, reserved, remaining, priority, desired date, status, manual price history with sparkline, sorting |
| **Life Planner** | Tasks by horizon, studies, projects, habits with streaks, monthly calendar, weekly/monthly reviews |
| **Dashboard** | Next trip, savings, pending tasks, calendar, wishlist, finance summary, customizable shortcuts |
| **Finance** | Read-only `FinanceProvider` contract + clearly labelled **mock adapter** |
| **Design System** | Live page with palette (contrast-checked), type, spacing, grid, tokens and every component |

## 🧭 The demo trip — *My Dream Asian Adventure*

45 days · 🇹🇭 Thailand 15 · 🇯🇵 Japan 10 · 🇰🇷 South Korea 5 · 🇨🇳 China 15 · 16 stops.
Every transfer duration, fare and entry rule points to a dated source; legs without a source are flagged **Unverified**; nothing is presented as a confirmed booking or price. Research notes: [`docs/12-itinerary-research.md`](docs/12-itinerary-research.md).

## 🛠 Tech

React 19 · TypeScript (strict) · Vite · CSS design tokens (glassmorphism, light/dark) · Lucide icons · d3-geo (SVG map with a real Mercator projection) · LocalStorage behind a repository interface · `node:test` unit tests · Playwright smoke test · GitHub Actions → GitHub Pages.

Accessibility: WCAG AA contrast enforced by tests, full keyboard support, visible focus, labelled controls, `prefers-reduced-motion`.

## 🚀 Getting started

```bash
npm install
npm run dev        # http://localhost:5173/life-atlas/
npm test           # 52 unit tests
npm run build      # production build in dist/
```

Deployment guide and GitHub Pages limitations: [`docs/10-setup-deployment.md`](docs/10-setup-deployment.md).

## 📚 Documentation

| | |
|---|---|
| [PRD, user stories & requirements](docs/01-prd.md) | [Information architecture & flows](docs/02-information-architecture.md) |
| [Design system](docs/03-design-system.md) | [Technical architecture](docs/04-technical-architecture.md) |
| [Data models](docs/05-data-models.md) | [Integration contracts](docs/06-integration-contracts.md) |
| [Security & privacy](docs/07-security-privacy.md) | [Test plan](docs/08-test-plan.md) |
| [Backlog & roadmap](docs/09-backlog-roadmap.md) | [Setup & deployment](docs/10-setup-deployment.md) |
| [Known limitations](docs/11-known-limitations.md) | [Itinerary research](docs/12-itinerary-research.md) |
| [Photo credits](docs/13-photo-credits.md) | [Technical glossary](docs/14-glossary.md) |
| [Presentation guide](docs/15-presentation-guide.md) | |

## 🤖 How it was built

Designed and developed with AI assistance (research, code and documentation drafts), with every decision, source and text reviewed by the author.

## 📄 License

Code: [MIT](LICENSE). Inter font: SIL OFL 1.1. Photos: Wikimedia Commons, under their own licenses ([credits](docs/13-photo-credits.md)).

---

### 🇧🇷 Resumo

Aplicativo de organização pessoal e planejamento de viagens, com um **modo apresentação** para a aula de inglês. Dados pessoais ficam apenas no seu navegador; o site público usa dados fictícios. A documentação em `/docs` está em português.
