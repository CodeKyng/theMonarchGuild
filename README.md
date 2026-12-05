# The Monarch Guild

**Find your people. Build what’s next.**

An anime-inspired Web3 guild platform where your portfolio is your ticket to jobs. Members connect, contribute, learn, earn, and level up together — from Rookie to Monarch.

**Live:** [https://the-monarch-guild.vercel.app](https://the-monarch-guild.vercel.app)

---

## What it is

The Monarch Guild is a community hub for Web3 builders and enthusiasts. It combines:

- **Member profiles & portfolios** — showcase work and get discovered
- **Tasks & opportunities** — gated work, contributions, and job-style openings
- **Learning hub** — resources to level up skills
- **Events & community** — meetups, posts, and connections
- **Wallet connect** — link on-chain identity via thirdweb
- **Role-based access** — Member, Staff, and Admin experiences
- **Earnings & withdrawals** — contribute and get rewarded

Built as a modern React SPA with Firebase for auth and data, and thirdweb for wallet linking.

---

## Features

| Area | What’s included |
|------|-----------------|
| **Public** | Landing page with hero video, events, FAQ, join/login flows |
| **Member** | Dashboard, profile, community, explore members, projects, opportunities, tasks, learning hub, events, leaderboard, messages, notifications, settings, account + wallet connect |
| **Staff** | Task management & verification, members, moderation queue, reports, content review, announcements, opportunities, events, support inbox, analytics |
| **Admin** | Full platform control: users, staff, roles, community content, projects, opportunities, tasks, learning, reports/moderation, support, reputation/rewards, audit logs, security, integrations, platform settings, analytics |

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | React 19 + TypeScript + Vite 8 |
| Styling | Tailwind CSS 4, shadcn/ui-style components, Framer Motion |
| Routing | React Router 7 |
| Auth & data | Firebase Authentication + Cloud Firestore |
| Wallet | thirdweb v5 |
| Charts | Recharts |
| Forms | React Hook Form |
| Icons | Lucide React, Hugeicons |
| Deploy | Vercel |

**Node:** `>= 24.12.0`

---

## Roles

| Role | Access |
|------|--------|
| **Member** | Full member workspace (`/member/*`) — profile, tasks, community, earnings, etc. |
| **Staff** | Staff workspace (`/staff/*`) — moderation, task verification, support, analytics |
| **Admin** | Admin workspace (`/admin/*`) — full platform management |

Role is stored on the user document and enforced by `RoleRoute` + Firestore security rules.

---

## Getting started

### 1. Clone & install

```bash
git clone https://github.com/CodeKyng/theMonarchGuild.git
cd theMonarchGuild
npm ci
```

### 2. Environment

Copy the example env and fill in Firebase **web app** config (and thirdweb client ID if needed):

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `VITE_FIREBASE_API_KEY` | Firebase web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Messaging sender ID |
| `VITE_FIREBASE_APP_ID` | App ID |
| `VITE_THIRDWEB_CLIENT_ID` | thirdweb client ID (for wallet connect) |

> These `VITE_` values are exposed to the browser. Use only the Firebase **web app** config. Never put service-account keys or other server secrets in client env vars. Access control lives in **Firestore Security Rules**.

### 3. Run locally

```bash
npm run dev
```

Production build check:

```bash
npm run build
npm run preview
```

---

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Typecheck + production build → `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm run format` | Prettier (TS/TSX) |
| `npm run typecheck` | `tsc --noEmit` |

---

## Project structure (high level)

```
src/
├── auth/              # Auth context & providers
├── components/        # UI, layouts, role-specific panels
│   ├── layout/        # Hero, Header, workspace shells
│   ├── admin/         # Admin modules
│   ├── member/        # Member modules
│   ├── staff/         # Staff modules
│   └── ui/            # Shared primitives
├── pages/
│   ├── public/        # Landing (Dashboard), Login, Signup
│   ├── member/        # Member routes
│   ├── staff/         # Staff routes
│   └── admin/         # Admin routes
├── hooks/
├── lib/
├── firebase.ts
├── App.tsx            # Routes + role guards
└── main.tsx
```

---

## Deploy to Vercel

1. Push to GitHub and import the repo in Vercel (root = repo root).
2. Build settings (from `vercel.json`):
   - Framework: Vite
   - Build: `npm run build`
   - Output: `dist`
   - Install: `npm ci`
3. Add the `VITE_FIREBASE_*` and `VITE_THIRDWEB_CLIENT_ID` env vars for Production / Preview / Development as needed.
4. Deploy, then add the Vercel domain under **Firebase Console → Authentication → Settings → Authorized domains**.

Firestore rules are **not** deployed by Vercel. After changing `firestore.rules`:

```bash
firebase deploy --only firestore:rules
```

(Use the Firebase CLI pointed at the correct project.)

---

## Security notes

- Client env vars are public; never ship service accounts or private keys.
- Authorization is enforced by Firestore Security Rules and client-side `RoleRoute`.
- Wallet addresses are linked on user documents (e.g. via Account / Profile flows) for members, staff, and admins.

---

## Contributing

This is the primary app for The Monarch Guild. Prefer clear PRs with focused changes. Match existing patterns for layouts, role routes, and Firebase usage.

---

## License

Private project — all rights reserved unless otherwise noted.

---

**The Monarch Guild** · Connect. Contribute. Grow. · Est. 2026
