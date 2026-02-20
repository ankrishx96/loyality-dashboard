# Field Assist Loyalty Dashboard

> A modern loyalty and rewards dashboard for field retailers, built with Next.js, React, and TypeScript.

## 📝 Project Overview

Field Assist Loyalty Dashboard (LoyalityFE) is a rewards and engagement platform for field teams and retailers. It lets users earn **FlickPoints** on orders, join brand campaigns, track progress, compete on leaderboards, and redeem rewards—all in one place.

## 🚀 Features

- **Points & rewards** — Earn FlickPoints on order quantities and product sales
- **Campaigns** — Join brand campaigns to multiply earnings
- **Progress tracking** — Real-time progress bars and insights
- **Leaderboard** — Compete with other retailers and climb rankings
- **Redeem rewards** — Use points for exclusive rewards
- **Points history** — View earning and redemption history
- **Transaction history** — Filterable history with overview
- **Onboarding** — Guided carousel for new users (earn, campaigns, progress, leaderboard)
- **Multi-company** — Switch between companies/accounts
- **Authentication** — Login (including OIDC) and role-based access
- **Responsive UI** — Desktop, tablet, and mobile with bottom nav
- **Theme support** — Light/dark mode

## 🛠️ Tech Stack & Libraries

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **State:** Redux Toolkit, React Query (TanStack Query)
- **Styling:** Tailwind CSS 4, Radix UI, Lucide icons
- **Forms & UI:** React Hook Form, Sonner toasts, Vaul drawer, Embla Carousel
- **HTTP/API:** Axios
- **Other:** dayjs, crypto-js, Lottie, env-cmd for multi-environment config

## 📁 Project Structure

```
├── src/
│   ├── app/                    # Next.js app directory (routing, pages)
│   │   ├── (dashboard)/        # Dashboard routes (home, history, campaigns, etc.)
│   │   ├── login/              # Login page
│   │   └── signin-oidc/        # OIDC callback
│   ├── components/             # Reusable UI (login, layout, sidebar, bottom-nav)
│   ├── features/               # Feature modules
│   │   ├── home/               # Overview, redeem, campaigns, quick wins, leaderboard, points history
│   │   ├── history/            # Transaction history & filters
│   │   ├── onboarding/         # Onboarding carousel
│   │   ├── campaigns/          # Campaigns list
│   │   ├── campaigns-details/  # Campaign detail view
│   │   └── change-company/     # Company switcher
│   ├── api/                    # API modules (auth, charts, reports, etc.)
│   ├── store/                  # Redux store and slices (user, company)
│   ├── hooks/                  # Custom hooks (useAuth, useToast, etc.)
│   ├── lib/                    # Utilities (auth, utils, runtime-config)
│   ├── providers/              # Context and providers
│   ├── service/                # HTTP and auth services
│   ├── utils/                  # Helpers (localStorage, cookies, common)
│   └── config/                 # App configuration
├── creds/                      # Environment files (.env.dev, .env.beta, .env.production)
├── public/                     # Static assets
├── package.json                # Project metadata and scripts
└── README.md                   # Project documentation
```

## ⚡ Getting Started

### Prerequisites

- Node.js v18+ (v16+ may work)
- npm or yarn

### Installation

```bash
git clone https://flick2know@dev.azure.com/flick2know/Field_Assist/_git/LoyalityFE
cd LoyalityFE
npm install
```

### Development

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Running in Beta Environment

```bash
npm run beta
```

Uses `creds/.env.beta` for beta API and config.

### Running in Dev Environment

```bash
npm run dev
```

Uses `creds/.env.dev` (default for `npm run dev`).

### Running in Production Environment

```bash
npm run prod
```

Uses `creds/.env.production`.

> Ensure the required env files (e.g. `.env.beta`, `.env.dev`, `.env.production`) exist in the `creds/` directory.

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## 🔐 Environment Variables

Create a `.env.local` in the root or use the appropriate file in `creds/`:

```
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_APP_NAME=FieldAssist
# Plus any auth/OIDC and API keys required by the app
```

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/your-feature`)
2. Commit your changes
3. Push to your branch
4. Open a Pull Request in Azure DevOps

## 📄 License

MIT License. See LICENSE for details.

## 💬 Support

For support, contact the Field Assist team or open an issue in the repository.

---

Repository: [LoyalityFE](https://dev.azure.com/flick2know/Field_Assist/_git/LoyalityFE)
