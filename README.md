<div align="center">

<h1>💸 Clario</h1>

<p><strong>A full-stack personal finance platform — web app, Android/iOS app and one API. AI chat, SMS auto-import, multi-currency accounts, split expenses, investment portfolio, family finance, mood tracking and spending challenges. Built for India. Works everywhere.</strong></p>

<p>
  <a href="https://personal-finance-tracker-jet-delta.vercel.app" target="_blank">
    <img src="https://img.shields.io/badge/🌐%20Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
  </a>
  <a href="https://github.com/kadiamyeshwanth/Clario/issues">
    <img src="https://img.shields.io/badge/🐛%20Report%20Bug-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" />
  </a>
  <a href="https://github.com/kadiamyeshwanth/Clario/issues">
    <img src="https://img.shields.io/badge/✨%20Request%20Feature-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" />
  </a>
</p>

<br/>

<img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/Node.js-Express%205-339933?style=flat-square&logo=node.js&logoColor=white" />
<img src="https://img.shields.io/badge/MongoDB-Mongoose%208-47A248?style=flat-square&logo=mongodb&logoColor=white" />
<img src="https://img.shields.io/badge/Mobile-Expo%20%C2%B7%20React%20Native-000020?style=flat-square&logo=expo&logoColor=white" />
<img src="https://img.shields.io/badge/AI-No%20API%20Key%20Needed-FF6B35?style=flat-square" />

</div>

---

## 🧭 Overview

Clario is a **fully-featured finance management platform** designed for the Indian market. It goes far beyond a simple transaction logger — it is an intelligent financial companion that reads your bank SMS messages, learns your spending personality, coaches you through challenges, lets you journal your financial mindset, and delivers Spotify-Wrapped-style monthly reviews.

It has three parts that share one account: a **React web app** (`finance-tracker/`), an **Express + MongoDB API** (`finance-tracker-backend/`), and an **Expo / React Native app for Android and iOS** (`mobile/`) with SMS auto-import built in on Android.

All the "AI" — the Mira chat assistant, roasts, insights and categorisation — is **local and rule-based**: no paid AI API and no API key. (Live exchange rates use a free, keyless FX provider by default, and phone push notifications go through Expo's push service.)

---

## 📖 Table of Contents

- [What's New](#-whats-new)
- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [API Reference](#-api-reference)
- [Mobile App & SMS Import](#-mobile-app--sms-auto-import)
- [Testing](#-testing)
- [Deployment](#-deployment)
  - [Environment Variables](#environment-variables)
  - [Google OAuth Setup](#-google-oauth-setup)
- [Security](#-security)
- [The Clario Redesign](#-the-clario-redesign)
  - [1 · The problem statement](#1--the-problem-statement)
  - [2 · The brand](#2--the-brand)
  - [3 · Before → After](#3--before--after)
  - [4 · Design system](#4--design-system)
  - [5 · Front‑end architecture](#5--frontend-architecture)
  - [6 · Motion](#6--motion)
  - [7 · How the design answers the problem](#7--how-the-design-answers-the-problem)
  - [8 · Timeline](#8--timeline--1-week)
- [Known Limitations](#-known-limitations)
- [Contributing](#-contributing)
- [License](#-license)
- [Credits & Contributions](#-credits--contributions)

---

## 🆕 What's New

> ### Clario v3 — web, Android & iOS
> Accounts whose balances follow every transaction, 22 currencies with live exchange rates, split expenses with friends, saved challenges, push notifications, a full Android/iOS app (`mobile/`), and **SMS auto-import built into the Android app** — GPay, PhonePe, cards and bank SMS become transactions automatically. Plus rotating-token sessions, device management, data export, and a long list of fixes.
> **Read the full guide — setup, deploy, API and testing: [`docs/CLARIO-V3.md`](docs/CLARIO-V3.md).** The previous version is kept in `legacy/`.

> Major feature releases added since initial launch:

| Feature | Description |
|---------|-------------|
| 🤖 **AI Chat Engine** | Natural language financial assistant — ask anything about your money |
| 🔥 **AI Roast Mode** | Brutally honest (and funny) spending commentary based on real data |
| 📈 **Investment Portfolio** | Track stocks, mutual funds, FDs, crypto — with P&L and allocation charts |
| 👨‍👩‍👧 **Family Finance** | Shared group dashboard with invite codes and combined spending view |
| 📱 **SMS Auto-Import** | The Clario Android app (or the standalone Kotlin forwarder) auto-imports every UPI/bank SMS in real time |
| 📄 **Bank CSV Import** | Bulk import from HDFC, ICICI, SBI, Axis CSV statements with auto-mapping |
| 📓 **Financial Journal** | Daily journaling linked to actual day's transactions and mood |
| 😊 **Mood Tracker** | Log emotional state daily and discover your mood-spending correlations |
| 🏆 **Spending Challenges** | Gamified no-spend challenges, category limits, and budget streaks |
| 🎬 **Finance Wrapped** | Monthly Spotify-Wrapped style summary with personality title and highlights |
| 🧠 **AI Insights v2** | Spending heatmap, day-of-week patterns, recurring detection, predictions |
| 🏷️ **Custom Categories** | Create, rename, and colorize your own transaction categories |
| 🔔 **Smart Notifications** | Budget alerts, streak achievements, challenge milestones via cron jobs |
| 📊 **Enhanced Reports** | Date-range picker, category drilldowns, and exportable summaries |

---

## ✨ Features

### 💳 Core Finance

- **Transaction Management** — Add, edit, delete, bulk-filter transactions with smart search, sortable columns (date, amount, category, merchant), and multi-tag support
- **Recurring Transactions** — Automate daily, weekly, monthly, and yearly entries via `node-cron` with full CRUD management
- **Wallet / Account Tracking** — Manage multiple accounts (bank, cash, credit card, savings), each with live running balance
- **Subscriptions Tracker** — Monitor active subscriptions with billing cycle awareness (weekly / monthly / yearly), upcoming renewal alerts, and monthly cost roll-up
- **Custom Categories** — Create fully personalized transaction categories with color-coded icons

### 🤖 AI & Intelligence (No OpenAI Required)

- **AI Chat Assistant** — Conversational financial coach powered by a local rule engine. Understands questions about spending, budgets, savings rate, and goals in plain English
- **AI Roast Mode** — Analyzes late-night purchases, impulse buys, top merchants, and savings rate to deliver data-driven humorous commentary on your habits
- **Investment Advisor** — Rule-based risk profiling (Conservative / Moderate / Aggressive) with personalized SIP, PPF, index fund, and emergency fund recommendations
- **Spending Personality Engine** — Automatically classifies you as Saver, Spender, Balanced, or Investor based on transaction patterns
- **Predictive Insights** — Forecasts next month's expenses based on rolling average history
- **Recurring Detection** — Automatically surfaces potential subscriptions hiding in your transaction history

### 📊 Analytics & Reports

- **Live Dashboard** — Real-time financial health score, net savings, income vs. expense trend cards with animated counters
- **Interactive Charts** — Recharts-powered bar, pie, area, and line charts with dark-mode support
- **Spending Heatmap** — Hour-of-day × day-of-week grid revealing exactly when you're most likely to overspend
- **Day-of-Week Patterns** — Discover if you spend 40% more on weekends vs. weekdays
- **Month-over-Month Analysis** — Automatic MoM change percentage with color-coded trend indicators
- **Finance Wrapped** — Monthly Spotify-style personal financial recap: top categories, biggest single transaction, worst spending day/hour, top merchant, dominant mood, personality title, and savings rate badge
- **Advanced Reports** — Custom date range selection, category-level drilldowns, income vs. expense breakdowns

### 📱 SMS Auto-Import

- **Built into the Clario Android app** (`mobile/`) — a native SMS module listens for bank messages even with the app closed, queues them offline, and can import the last 30 days. On iPhone, where SMS access is blocked for all apps, a one-time Shortcuts automation forwards bank messages instead
- **Standalone forwarder** — the original Kotlin forwarder app (`sms-tracker-android/`) still works with the same webhook
- **UPI & Bank SMS Parsing** — Supports HDFC, SBI, ICICI, Axis, Kotak, Canara, Paytm, PhonePe, Google Pay and other Indian banks, including modern DLT sender IDs (`JX-SBIUPI`, `VM-HDFCBK-S`…)
- **Intelligent Parsing** — Extracts amount, transaction type (credit/debit), time and merchant/payee from raw SMS text; ignores OTPs, collect requests, mandate reminders, bill-due notices, failed payments and offers, and never mistakes the available balance for the amount
- **Webhook-based Architecture** — Token-authenticated private URL per user; no app login required on the standalone forwarder
- **Duplicate Prevention** — Each SMS is fingerprinted, and a payment texted by both the bank and the UPI app is recorded once
- **Auto-Categorization** — Merchant name fed into the categorizer engine for instant labeling
- **CSV Bank Import** — Upload your bank's CSV statement; supports DD/MM/YYYY, MM-DD-YYYY, YYYY-MM-DD formats; bulk insert up to 1,000 rows per import with partial-success support
- **Receipt Scanner Modal** — Snap a receipt and read it with in-browser OCR (Tesseract.js) into a new transaction form

### 🌍 Accounts, Currencies & Splits (v3)

- **Accounts that move** — A transaction can belong to an account and its balance updates on create/edit/delete; transfers between accounts don't count as income or spending
- **22 currencies** — Each user has a base currency; foreign-currency expenses keep their original amount and are converted at a cached daily rate (with an offline fallback table)
- **Split expenses** — Groups for trips, flats and dinners with equal / exact / percentage / shares splits, balances, "fewest payments" settle-up, invite codes and guest members
- **Your data** — Full JSON export, CSV export, sign out everywhere / per device, and account deletion that removes every collection

### 👨‍👩‍👧 Family Finance

- **Family Groups** — Create or join a shared household finance group with a 6-character invite code
- **Combined Dashboard** — See every member's income, expenses, category breakdowns, and recent transactions in one unified view
- **Privacy-respecting** — Members see combined totals but interact with their own transaction data individually
- **Admin transfer** — Creator role auto-transfers when the original admin leaves the group

### 📓 Journal & Mood

- **Financial Journal** — Write daily entries linked automatically to that day's actual spend and income totals; one entry per day (upsert)
- **Mood Logging** — Track emotional state (😊 😐 😢 😤 🤩) once per day
- **Mood-Spending Correlation** — Discover which emotional state triggers the most spending (e.g. "You spend 3× more when stressed")

### 🏆 Gamification & Challenges

- **Spending Challenges** — Set custom no-spend days, category caps, or savings targets with a start/end date and target amount
- **Streaks** — Daily tracking streak with cron-job-powered automatic streak updates and budget alert notifications
- **Budget Alerts** — Automated cron job fires notifications when you approach or exceed a category budget limit
- **Milestone Notifications** — In-app notification center with bell-icon drawer for budget events, goal completions, and streak achievements

### 📈 Investment Portfolio

- **Multi-asset Tracking** — Add stocks, mutual funds, Fixed Deposits, crypto, gold, PPF, and more
- **Live P&L Dashboard** — Total invested vs. current value, unrealized gain/loss in ₹ and %
- **Allocation Pie Chart** — Visual breakdown of portfolio by asset class
- **Color-coded Entries** — Each investment gets a custom color tag for quick recognition
- **Risk Profile** — Auto-computed profile (Conservative / Moderate-Aggressive) based on monthly surplus

### 🔐 Security & Auth

- **JWT Sessions** — Short-lived access tokens plus rotating refresh tokens (a replayed refresh token revokes the session), with a device list and per-device sign-out
- **Google OAuth 2.0** — One-click sign-in via Passport.js, exchanged for tokens through a one-time code (web and mobile)
- **Forgot Password** — SHA-256 hashed email reset tokens with 1-hour expiry
- **SMS Webhook Token** — Per-user cryptographically random token; regenerate on demand
- **Rate Limiting** — `express-rate-limit` on auth endpoints, the SMS webhook and the API as a whole
- **Helmet.js** — Production HTTP security headers
- **bcryptjs** — Salted password hashing
- **Input validation** — Request bodies validated with Zod

### 📱 Accessibility & UX

- **Fully Mobile Responsive** — Collapsible hamburger sidebar, stacked cards, touch-optimized tables
- **Dark / Light Mode** — System-level theme toggle with persistent `localStorage` preference
- **Command Palette** — Global ⌘K / Ctrl+K search to jump to any page instantly
- **Notification Center** — Bell icon slide-out drawer with categorized alerts
- **Smooth Animations** — Framer Motion page transitions and component micro-animations
- **CSS Breakpoints** — 1024px (tablet), 768px (mobile), 480px (small phone)

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite 7, React Router 7 |
| **Animations** | Framer Motion, Lenis, GSAP, ShaderGradient, cobe |
| **Charts** | Recharts, Chart.js |
| **Data Fetching** | TanStack Query (React Query), Axios |
| **Styling** | CSS design tokens + Tailwind v4, HeroUI primitives |
| **Mobile** | Expo SDK 58, React Native 0.88, Expo Router, Expo push notifications, native Kotlin SMS module |
| **Backend** | Node.js 20+ (CI uses 22), Express 5 |
| **Database** | MongoDB, Mongoose 8 |
| **Authentication** | JWT access + rotating refresh tokens, Passport.js, Google OAuth 2.0 |
| **Validation** | Zod |
| **Email** | Brevo HTTP API or Nodemailer SMTP (in development, reset links are logged to the console if neither is set) |
| **Cron Jobs** | node-cron — recurring transactions, streak updates, budget alerts (in-process) |
| **Security** | Helmet, express-rate-limit, bcryptjs, SHA-256, crypto |
| **File Parsing** | Custom CSV parser (multi-format Indian bank support), Tesseract.js OCR for receipts |
| **SMS Parsing** | Custom regex engine for Indian bank and UPI messages |
| **Standalone SMS forwarder** | Kotlin, Android Foreground Service, BroadcastReceiver |
| **Testing** | `node:test`, Supertest, mongodb-memory-server; GitHub Actions CI |
| **Hosting** | Web on Vercel, API on Render (`render.yaml`), database on MongoDB Atlas; Docker Compose for self-hosting |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                             │
│  ┌──────────────────┐  ┌──────────────────┐  ┌───────────────┐  │
│  │  React 19 + Vite │  │  Expo app        │  │ Kotlin SMS    │  │
│  │  web (Vercel)    │  │  Android + iOS   │  │ forwarder     │  │
│  └────────┬─────────┘  └────────┬─────────┘  └───────┬───────┘  │
│           │ HTTPS REST /api     │ HTTPS /api/v1      │ Webhook  │
└───────────┼─────────────────────┼────────────────────┼──────────┘
            │                     │                    │
┌───────────▼─────────────────────▼────────────────────▼──────────┐
│                    EXPRESS 5 API SERVER                         │
│                (Render — long-running host)                     │
│                                                                 │
│  Auth ─── Transactions ─── AI ─── Insights ─── Wrapped         │
│  SMS  ─── Import      ─── Family ─ Investments ─ Journal       │
│  Mood ─── Streaks     ─── Notifications ─── Categories         │
│  Wallets ─ Splits ─── Challenges ─── Meta (overview, FX)       │
│                                                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌───────────────────────┐   │
│  │  node-cron  │  │  Passport   │  │  Categorizer Engine   │   │
│  │  Jobs       │  │  (OAuth)    │  │  (Rule-based AI)      │   │
│  └─────────────┘  └─────────────┘  └───────────────────────┘   │
└─────────────────────────────┬───────────────────────────────────┘
                              │ Mongoose ODM
┌─────────────────────────────▼───────────────────────────────────┐
│                      MongoDB Atlas                              │
│                                                                 │
│  Users · Transactions · Budgets · Goals · Wallets              │
│  Subscriptions · Investments · Family · Categories             │
│  JournalEntries · MoodLogs · Streaks · Notifications           │
│  Sessions · Transfers · SplitGroups · Challenges · FxRates     │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v20+ (v22 recommended — it's what CI uses)
- **MongoDB** 7/8 (local instance or a MongoDB Atlas URI)
- **Git**
- A **Google Cloud project** with OAuth 2.0 credentials *(optional, for Google sign-in)*
- **Expo / EAS tooling** or **Android Studio** *(optional, to build the mobile app or the standalone SMS forwarder)*

---

### 1. Clone the Repository

```bash
git clone https://github.com/kadiamyeshwanth/Clario.git
cd Clario
```

---

### 2. Backend Setup

```bash
cd finance-tracker-backend
npm install
```

Copy the example env file and set at least `MONGODB_URI` and `JWT_SECRET`:

```bash
cp .env.example .env
```

`.env.example` documents every variable (see [Environment Variables](#environment-variables)). A suitable `JWT_SECRET` can be generated with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

Start the backend:

```bash
npm run dev        # node --watch server.js  (or: npm start)
# Health check: http://localhost:5000/api/v1/health
```

---

### 3. Frontend Setup

```bash
cd finance-tracker
npm install
npm run dev
# App available at http://localhost:5173
```

The web app calls `VITE_API_URL`, which defaults to `http://localhost:5000/api`.

---

### 4. Mobile App (Optional)

```bash
cd mobile
npm install
npx expo start        # press w for web, a for Android, i for iOS
```

By default the app talks to the **live** API (`extra.apiUrl` in `mobile/app.json`), so the phone and the website share one account. To use a local server, set `EXPO_PUBLIC_API_URL` — the Android emulator reaches your computer at `http://10.0.2.2:5000/api/v1`; a phone on USB can use `adb reverse tcp:5000 tcp:5000` and `http://localhost:5000/api/v1`.

SMS auto-import needs a real Android build (`npx expo run:android` or `eas build -p android`) — Expo Go can't load the native SMS module.

---

### 5. Standalone SMS Forwarder (Optional)

> The Clario Android app already imports SMS itself. The original Kotlin forwarder is still compatible if you prefer a separate app.

1. Open **Android Studio** → Open project → select `sms-tracker-android/`
2. Wait for Gradle sync (~2 min on first run)
3. **Build → Build Bundle(s)/APK(s) → Build APK(s)**
4. Transfer the APK to your Android phone, enable "Install from unknown sources", and install
5. Open the app → paste your **webhook URL** from `Settings → SMS Auto-Import` → tap **Activate**
6. Every UPI/bank SMS now auto-imports into your dashboard within seconds 🎉

---

### Or: everything in Docker

From the repo root (Mongo + API + web):

```bash
echo "JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))")" > .env
docker compose up --build     # web on :8080, API on :5000
```

---

## 📁 Project Structure

```
Clario/
│
├── finance-tracker/                      # React + Vite frontend
│   └── src/
│       ├── api/                          # Axios API client functions
│       │   ├── ai.js                     # AI chat, roast, investment advice
│       │   ├── categories.js             # Custom categories
│       │   ├── insights.js               # Heatmap, patterns, predictions
│       │   ├── investments.js            # Portfolio CRUD
│       │   ├── journal.js                # Journal entries
│       │   ├── mood.js                   # Mood logs & correlation
│       │   ├── notifications.js          # In-app notifications
│       │   ├── streaks.js                # Streak data
│       │   └── wrapped.js                # Monthly Wrapped
│       │
│       ├── components/
│       │   ├── layout/
│       │   │   ├── AppLayout.jsx         # Root layout shell
│       │   │   ├── Sidebar.jsx           # Navigation sidebar
│       │   │   └── TopBar / PageHeader   # Top bar & breadcrumbs
│       │   └── ui/
│       │       ├── NotificationPanel.jsx # Bell icon drawer
│       │       ├── CSVImportModal.jsx    # Bank CSV import wizard
│       │       ├── SMSImportModal.jsx    # SMS webhook setup guide
│       │       └── ReceiptScannerModal.jsx
│       │
│       └── pages/
│           ├── DashboardPage.jsx         # Main dashboard with KPI cards
│           ├── TransactionsPage.jsx      # Transaction table + filters
│           ├── BudgetsPage.jsx           # Budget management
│           ├── GoalsPage.jsx             # Savings goals tracker
│           ├── AnalyticsPage.jsx         # Charts and spending trends
│           ├── AIInsightsPage.jsx        # AI chat + roast + insights
│           ├── InvestmentsPage.jsx       # Investment portfolio
│           ├── FamilyPage.jsx            # Family group dashboard
│           ├── JournalPage.jsx           # Financial journal
│           ├── SpendingChallengesPage.jsx # Gamified challenges
│           ├── WrappedPage.jsx           # Monthly Finance Wrapped
│           ├── ReportsPage.jsx           # Advanced reports
│           ├── SettingsPage.jsx          # Profile, SMS setup, preferences
│           ├── LoginPage.jsx             # Login / Register / OAuth
│           ├── RecurringPage.jsx         # Recurring transaction manager
│           ├── SubscriptionsPage.jsx     # Subscription tracker
│           ├── WalletsPage.jsx           # Accounts, balances & transfers
│           ├── SplitsPage.jsx            # Split-expense groups
│           ├── PrelandingPage.jsx        # Marketing landing page
│           └── …                         # Help, reset password, OAuth callback, 404
│
├── finance-tracker-backend/             # Node.js + Express 5 API
│   ├── server.js, app.js                # Entry point / Express app (routes on /api/v1 and /api)
│   ├── .env.example                     # Every supported environment variable
│   ├── config/
│   │   ├── env.js                       # Env loading & checks
│   │   └── passport.js                  # Google OAuth 2.0 strategy
│   ├── services/                        # Ledger, sessions, FX, budgets, challenges, splits, notify
│   ├── tests/                           # API integration + unit + SMS parser tests
│   ├── cron/
│   │   ├── recurringJob.js              # Auto-creates recurring transactions
│   │   ├── streakJob.js                 # Daily streak updater
│   │   └── budgetAlertJob.js            # Budget threshold notification sender
│   ├── middleware/
│   │   ├── protect.js                   # JWT authentication middleware
│   │   └── validate.js                  # Request validation middleware
│   ├── models/
│   │   ├── User.js                      # User + smsWebhookToken field
│   │   ├── Transaction.js               # Core transaction schema
│   │   ├── Budget.js, Goal.js           # Budget & goal schemas
│   │   ├── Wallet.js, Subscription.js   # Wallet & subscription schemas
│   │   ├── Investment.js                # Investment portfolio schema
│   │   ├── Family.js                    # Family group schema
│   │   ├── Category.js                  # Custom category schema
│   │   ├── JournalEntry.js              # Daily journal schema
│   │   ├── MoodLog.js                   # Mood tracking schema
│   │   ├── Streak.js                    # Streak tracking schema
│   │   ├── Notification.js              # In-app notification schema
│   │   └── Session.js, Transfer.js, SplitGroup.js, SplitExpense.js,
│   │       Challenge.js, FxRate.js, PushToken.js, OAuthCode.js
│   ├── routes/
│   │   ├── auth.js                      # Login, register, OAuth, password reset
│   │   ├── transactions.js              # CRUD + search + bulk operations
│   │   ├── ai.js                        # AI chat, roast, investment advice
│   │   ├── insights.js                  # Heatmap, patterns, predictions, suggest-category
│   │   ├── wrapped.js                   # Monthly Finance Wrapped endpoint
│   │   ├── sms.js                       # SMS webhook, setup, token regen, history
│   │   ├── import.js                    # Bank CSV bulk importer
│   │   ├── investments.js               # Investment portfolio CRUD
│   │   ├── family.js                    # Family group create/join/dashboard/leave
│   │   ├── journal.js                   # Journal CRUD (upsert per day)
│   │   ├── mood.js                      # Mood log + spending correlation
│   │   ├── streaks.js                   # Streak fetch
│   │   ├── notifications.js             # Notification CRUD
│   │   ├── categories.js                # Custom category CRUD
│   │   ├── budgets.js, goals.js         # Budget & goals CRUD
│   │   ├── wallets.js, subscriptions.js # Accounts/transfers & subscription CRUD
│   │   ├── challenges.js, splits.js     # Challenges & split-expense groups
│   │   ├── meta.js                      # One-call overview, currencies, FX
│   │   └── users.js                     # Profile, preferences, push token, export, deletion
│   └── utils/
│       ├── categorizer.js               # Merchant → category rule engine
│       ├── mira/                        # "Mira" — local natural-language assistant
│       ├── chatEngine.js                # Local AI conversational engine
│       ├── personalityEngine.js         # Spending personality + predictions
│       ├── smsParser.js                 # Bank / UPI SMS parser
│       ├── fraudDetector.js             # Anomaly / suspicious transaction flags
│       └── mailer.js                    # Brevo / SMTP mail wrapper
│
├── mobile/                              # Expo + React Native app (Android & iOS)
│   ├── app.json, eas.json               # App config (live API URL) & EAS build profiles
│   ├── src/app/                         # Expo Router screens (tabs, splits, auth, settings…)
│   ├── src/lib/                         # API client, auth, offline outbox, push, i18n
│   └── modules/clario-sms/              # Native Android SMS module
│
├── sms-tracker-android/                 # Standalone Kotlin SMS → webhook forwarder
│   └── app/src/main/java/
│       └── com/financetracker/smsforwarder/
│           ├── MainActivity.kt          # App UI & webhook URL input
│           ├── SmsReceiver.kt           # BroadcastReceiver for incoming SMS
│           ├── SmsWebhookSender.kt      # HTTP POST to backend webhook
│           ├── BootReceiver.kt          # Auto-starts service on device reboot
│           └── TrackerForegroundService.kt # Persistent background service
│
├── legacy/                              # The pre-v3 web app, API and forwarder, unchanged
├── docs/                                # CLARIO-V3.md, SECURITY.md, redesign captures
├── .github/workflows/clario.yml         # CI: API tests, web build, mobile export
├── docker-compose.yml                   # Mongo + API + web on one machine
├── render.yaml                          # Render deployment blueprint
└── README.md
```

---

## 📡 API Reference

Every route is mounted under **`/api/v1`** (canonical, used by the mobile app) and also under **`/api`** (used by the web build) — the tables below use `/api`. Protected routes require an `Authorization: Bearer <accessToken>` header. `GET /api/v1/health` is a public health check.

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Create new account → `{ user, accessToken, refreshToken, sessionId }` |
| `POST` | `/api/auth/login` | Login with email + password |
| `POST` | `/api/auth/refresh` | Rotate the refresh token (a replayed token revokes the session) |
| `POST` | `/api/auth/logout` · `/api/auth/logout-all` | Sign out this session / everywhere |
| `GET` · `DELETE` | `/api/auth/sessions` · `/api/auth/sessions/:id` | List devices / sign one out |
| `GET` | `/api/auth/me` | Current user |
| `GET` | `/api/auth/google` | Initiate Google OAuth |
| `POST` | `/api/auth/oauth/exchange` | Exchange the one-time Google code for tokens |
| `POST` | `/api/auth/forgot-password` | Send password reset email |
| `POST` | `/api/auth/reset-password` | Reset password (`token`, `email`, `password` in the body) |

### Transactions
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/transactions` | List transactions (paginated, filterable) |
| `GET` | `/api/transactions/summary` | Totals summary |
| `POST` | `/api/transactions` | Create transaction (optional `walletId`, `currency`, `clientId`) |
| `PATCH` | `/api/transactions/:id` | Update transaction |
| `DELETE` | `/api/transactions/:id` | Delete transaction |
| `POST` | `/api/transactions/bulk-delete` | Delete several transactions |
| `GET` | `/api/transactions/export.csv` | CSV export |

### Accounts, Splits, Challenges & Overview
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET/POST/PATCH/DELETE` | `/api/wallets` | Accounts CRUD |
| `POST` · `GET` | `/api/wallets/transfer` · `/api/wallets/transfers` | Move money between accounts / list transfers |
| `GET/POST` | `/api/splits/groups` | List / create split groups (`/groups/join` with an invite code) |
| `GET/PATCH` | `/api/splits/groups/:id` | Group details & balances |
| `POST` | `/api/splits/groups/:id/{members,expenses,settle,leave}` | Manage a group |
| `GET` | `/api/challenges` · `/api/challenges/catalogue` | Your challenges / available ones |
| `POST` | `/api/challenges/join` · `/api/challenges/:id/abandon` | Join or abandon a challenge |
| `GET` | `/api/meta/overview?month=YYYY-MM` | One-call dashboard: totals, categories, daily series, budgets, bills, net worth, health score |
| `GET` | `/api/meta/currencies` · `/api/meta/fx?from=&to=&amount=` | Supported currencies / conversion |
| `GET/PATCH` | `/api/users/preferences` | Currency, language, timezone, notification switches |
| `GET` | `/api/users/export` | Full JSON data export |
| `POST/DELETE` | `/api/users/push-token` | Register / remove a phone push token |

### AI & Insights
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/ai/chat` | Natural language financial Q&A |
| `POST` | `/api/ai/roast` | Spending roast based on your data |
| `GET` | `/api/ai/investment-advice` | Rule-based investment recommendations |
| `GET` | `/api/insights/personality` | Spending personality type |
| `GET` | `/api/insights/predictions` | Next month expense forecast |
| `GET` | `/api/insights/spending-patterns` | Day-of-week + MoM patterns |
| `GET` | `/api/insights/heatmap` | Hour × day spending heatmap grid |
| `GET` | `/api/insights/recurring-suggestions` | Detected recurring payments |
| `POST` | `/api/insights/suggest-category` | Auto-categorize by merchant name |

### SMS Auto-Import
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/sms/webhook/:token` | Public SMS webhook (no JWT, token-auth) |
| `POST` | `/api/sms/import` | Import SMS from the signed-in mobile app |
| `GET` | `/api/sms/setup` | Get / auto-generate webhook URL |
| `POST` | `/api/sms/token/regenerate` | Rotate webhook token |
| `GET` | `/api/sms/history` | Last 30 SMS-imported transactions |
| `POST` | `/api/import/csv` | Bulk import from bank CSV (up to 1,000 rows) |

### Family Finance
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/family/create` | Create a family group |
| `POST` | `/api/family/join` | Join via invite code |
| `GET` | `/api/family` | Get your family group info |
| `GET` | `/api/family/dashboard` | Combined family spending dashboard |
| `DELETE` | `/api/family/leave` | Leave the group |

### Other Modules
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET/POST/PATCH/DELETE` | `/api/investments` | Investment portfolio CRUD |
| `GET/POST/DELETE` | `/api/journal` | Financial journal entries |
| `GET/POST` | `/api/mood` | Mood log CRUD |
| `GET` | `/api/mood/correlation` | Mood vs. spending correlation |
| `GET` | `/api/wrapped` | Monthly Finance Wrapped |
| `GET` | `/api/streaks` | Current streak data |
| `GET/PATCH/POST/DELETE` | `/api/notifications` | In-app notifications (`PATCH /:id/read`, `POST /mark-all-read`) |
| `GET/POST/PATCH/DELETE` | `/api/categories` | Custom category management |
| `GET` · `POST /add` · `PATCH/DELETE /:id` | `/api/budgets` | Budget CRUD (`GET /api/budgets/status` for this month's status) |
| `GET` · `POST /add` · `POST /update/:id` · `DELETE /:id` | `/api/goals` | Savings goal CRUD |
| `GET/POST/PATCH/DELETE` | `/api/subscriptions` | Subscription CRUD |

---

## 📱 Mobile App & SMS Auto-Import

### The Clario app (`mobile/`)

An Expo / React Native app for Android and iOS: Home, Transactions (search + infinite scroll), Ask Mira, Plan (budgets + goals), Accounts & transfers, Split, Challenges, Subscriptions, Notifications and Settings. It keeps the last loaded data on the phone, queues new entries while offline (with an idempotency key) and syncs them later, receives push notifications through Expo, and supports English, हिन्दी, Español, Français, Deutsch and Português for navigation and the newer screens.

On Android, a native module (`mobile/modules/clario-sms/`) reads incoming bank SMS and sends them to `POST /api/v1/sms/import`. On iPhone, Apple blocks SMS access for all apps, so a one-time Shortcuts automation forwards bank messages instead.

Builds go through **EAS**: `eas init` → set the API URL in `eas.json` → `eas build -p android --profile production` (or `-p ios`) → `eas submit`.

### Standalone Kotlin forwarder (`sms-tracker-android/`)

The original **native Android app** (Kotlin) still works for zero-effort tracking via the webhook.

#### How It Works

```
Bank SMS arrives → SmsReceiver (BroadcastReceiver)
                        ↓
               SmsWebhookSender sends POST to
               https://your-backend/api/sms/webhook/<token>
                        ↓
               Server parses SMS → auto-categorizes → saves transaction
                        ↓
               Appears on your dashboard within seconds
```

#### Key Components

| File | Role |
|------|------|
| `MainActivity.kt` | Setup UI — paste webhook URL, activate/deactivate |
| `SmsReceiver.kt` | Listens for `android.provider.Telephony.SMS_RECEIVED` |
| `SmsWebhookSender.kt` | HTTP POST with full SMS payload to backend |
| `BootReceiver.kt` | Re-registers receiver after device reboot |
| `TrackerForegroundService.kt` | Keeps the service alive in background (Android 8+) |

### Supported Banks & Payment Apps

HDFC · SBI · ICICI · Axis · Kotak · PNB · Bank of India · Bank of Baroda · Canara Bank · Union Bank · IDBI · Yes Bank · Paytm · PhonePe · Google Pay · Amazon Pay · Airtel Payments Bank · Jio Payments Bank · and more via pattern matching.

---

## 🧪 Testing

```bash
cd finance-tracker-backend
npm test          # API integration tests (throwaway MongoDB) + unit tests + Mira + categorizer suites
npm run test:api  # API/unit tests only
```

The API tests use `mongodb-memory-server`, which downloads a MongoDB binary on first run (on Windows an installed `mongod` is reused automatically). CI (`.github/workflows/clario.yml`) runs on Node 22 and also checks the web app (`node scripts/codemod-currency.cjs --check` and `npm run build` in `finance-tracker/`) and the mobile app (`npx expo-doctor` and `npx expo export` for Android, iOS and web in `mobile/`).

---

## 🌐 Deployment

| Service | Platform | Details |
|---------|----------|---------|
| Web app | **Vercel** (or Render static / nginx) | `finance-tracker/`; `finance-tracker/Dockerfile` ships an nginx config with SPA fallback |
| API | **Render** (or any long-running / Docker host) | `render.yaml` blueprint, or `finance-tracker-backend/Dockerfile`. Scheduled jobs run in-process, so use a long-running host and set `RUN_CRON=false` on all but one instance. `finance-tracker-backend/vercel.json` still works for the API, but cron jobs won't run there |
| Database | **MongoDB Atlas** | Any tier; indexes are created on boot |
| Android & iOS | **EAS Build** | See [Mobile App](#-mobile-app--sms-auto-import). SMS import needs a real Android build, and Google Play requires the SMS-permission declaration form before release |

### Environment Variables

**Backend** (full list with defaults in `finance-tracker-backend/.env.example`):

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | ✅ | MongoDB connection string |
| `JWT_SECRET` | ✅ | Long random string for signing tokens (32+ characters in production) |
| `FRONTEND_URL` | ✅ | Public web-app URL (always allowed by CORS) |
| `BACKEND_URL` | ✅ | Public API URL — baked into SMS webhook URLs, so it must be reachable by phones |
| `PORT`, `NODE_ENV` | ⬜ | Server port (default 5000) and environment |
| `CORS_ORIGIN` | ⬜ | Extra allowed browser origins, comma-separated |
| `MOBILE_SCHEME` | ⬜ | Mobile deep-link scheme for Google sign-in (default `clario`) |
| `ACCESS_TOKEN_TTL`, `REFRESH_TOKEN_DAYS` | ⬜ | Session lifetimes |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | ⬜ | Google sign-in |
| `BREVO_API_KEY` | ⬜ | Password-reset email via Brevo's HTTP API |
| `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_HOST`, `EMAIL_PORT` | ⬜ | SMTP alternative (`EMAIL_USER` is also the Brevo "from" address) |
| `FX_API_URL`, `FX_DISABLED` | ⬜ | Exchange-rate provider, or use the built-in table |
| `PUSH_DISABLED`, `EXPO_PUSH_URL` | ⬜ | Expo push notifications |
| `RUN_CRON` | ⬜ | Run scheduled jobs on this instance |
| `LOG_LEVEL` | ⬜ | Log verbosity |

An email transport (Brevo or SMTP) is needed for password reset in production.

**Web app:**

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | ✅ in production | API URL ending in `/api` (defaults to `http://localhost:5000/api`) |

**Mobile app:**

| Variable | Required | Description |
|----------|----------|-------------|
| `EXPO_PUBLIC_API_URL` | ⬜ | Override the API URL from `app.json` (e.g. `http://10.0.2.2:5000/api/v1`) |
| `EXPO_PUBLIC_WEB_URL` | ⬜ | Override the web-app URL used in Settings |

### 🔑 Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a project → **APIs & Services → Credentials**
3. Configure OAuth consent screen (External)
4. Create an **OAuth 2.0 Client ID** (Web application)
5. Add Authorized redirect URI:
   ```
   https://<your-api-host>/api/auth/google/callback
   ```
6. Copy `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` into your backend `.env`

The mobile app returns from Google sign-in through the `clario://auth/callback` deep link.

---

## 🔐 Security

| Concern | Implementation |
|---------|---------------|
| Password storage | `bcryptjs` with salt rounds |
| API authentication | Short-lived signed JWT access token + rotating refresh token per session; replay revokes the session |
| Google OAuth | Passport.js `passport-google-oauth20` strategy, then a one-time code (SHA-256 hashed, 60-second expiry) exchanged for tokens |
| Password reset | SHA-256 hashed token + 1-hour TTL in DB |
| SMS webhook | Per-user cryptographic random token (48 hex chars); rotatable |
| Input handling | Zod request validation, request-body sanitising |
| API security headers | `helmet` |
| Rate limiting | `express-rate-limit` on auth routes, the SMS webhook and the whole API |
| Secrets | `.env` file — never committed to Git (excluded via `.gitignore`) |

More detail: [`docs/SECURITY.md`](docs/SECURITY.md).

---

<div align="center">

<img src="finance-tracker/public/clario.svg" width="72" height="72" alt="Clario logo" />

## 🎨 The Clario Redesign

### UI/UX &nbsp;·&nbsp; Front‑End &nbsp;·&nbsp; Brand

**Design & front‑end by [Abhinay](https://github.com/Abrockyt)**

<img src="https://img.shields.io/badge/Design_System-Clario-E85002?style=for-the-badge" />
<img src="https://img.shields.io/badge/Motion-Framer_Motion_+_Lenis-0055FF?style=for-the-badge&logo=framer&logoColor=white" />
<img src="https://img.shields.io/badge/Build_time-~1_week-111111?style=for-the-badge" />
<img src="https://img.shields.io/badge/Backend-untouched-2E9E63?style=for-the-badge" />

</div>

> This is a **UI‑only redesign** of the platform above. Every route, API call, hook
> and feature is byte‑for‑byte the same as what shipped before — only the pixels,
> the motion and the affordances changed. The product went from **"Money Tracker"**
> to **Clario**.

---

### 1 · The problem statement

Most people **bounce off finance apps in the first week.** Two reasons, every time:

1. **"Connect your bank"** — a login wall that feels like handing a stranger your keys.
2. **Manual data entry** — a chore that dies the moment life gets busy.

So the tracker that could have helped never gets used, and the person goes back to
guessing where the month went.

**Clario's answer:** you never connect a bank. You forward one bank **SMS**, drop a
**CSV** statement, or snap a **receipt** — the amount, merchant and date are parsed
for you. The whole ritual is *"forty seconds on a Sunday,"* and the month is just
there. The redesign's job was to make the product **look and feel** like that promise:
calm, fast, honest, and never demanding.

---

### 2 · The brand

|  |  |
|---|---|
| **Name** | **Clario** — *clarity*, with a soft, human `‑o`. Short, sayable, own‑able. |
| **Mark** | A rounded four‑blade pinwheel ([`finance-tracker/public/clario.svg`](finance-tracker/public/clario.svg)) — motion + focus, drawn on the same corner radius as the UI. |
| **Wordmark** | Set in **Unbounded** — geometric, confident, a little editorial. |
| **Voice** | Plain sentences. No jargon, no lectures. *"Know where it went. Without handing over your bank."* |

#### Why orange?

Every bank app is **blue or green** — trust‑by‑cliché, and cold. Clario is about a
warmer relationship with your own money, so the brand is a single **warm orange**,
used with discipline:

- it reads as **energy and optimism**, not alarm (red) or institution (blue);
- one accent on a mostly **monochrome** UI means the **money figures pop** — colour is reserved for amounts and the primary action, nothing else;
- the exact tone (`#E85002`) stays legible on **both** near‑black and off‑white, so light/dark mode need one variable, not two palettes.

---

### 3 · Before → After

> Live app: **https://personal-finance-tracker-jet-delta.vercel.app** (now serves Clario; the "before" screenshots below are of the old "Money Tracker" build).
> Captures live in [`docs/redesign/`](docs/redesign).

#### The new landing page

A bleed‑edge silk **sphere hero** that shrinks on scroll · a logo marquee · a
scroll‑driven case slider · a **pinned headline that assembles from scattered
characters** (*"One month. One honest picture."*) · a detailed bento section · a
3‑step "see it move" sequence · big testimonials · a footer globe cresting the edge.

![landing hero](docs/redesign/after-landing-hero.jpg)

| Capture section | Proof |
|---|---|
| ![capture](docs/redesign/after-landing-capture.jpg) | ![proof](docs/redesign/after-landing-proof.jpg) |

#### Login — before → after

| Before ("Money Tracker") | After (Clario) |
|---|---|
| ![before login](docs/redesign/before-login.png) | ![after login](docs/redesign/after-login.png) |
| One dark card in a black void. Blue links, grey button, a Lucide line‑chart glyph for a logo. | Split screen: the promise on the left, a flat white card on the right, floating on a rounded **ShaderGradient** orange water‑plane. Dark‑only, viewport‑locked, one accent colour. |

#### Dashboard — before → after

| Before | After (light) | After (dark) |
|---|---|---|
| ![before dashboard](docs/redesign/before-dashboard.png) | ![after dash light](docs/redesign/after-dashboard-light.png) | ![after dash dark](docs/redesign/after-dashboard-dark.png) |
| Flat dark grid, a 💰 emoji for the section icon, blue "View all" links, every figure the same weight. | A **bento** of surfaces — the balance tile carries the brand fill + a subtle shader, "Monthly income" a flowing line texture, an **Ask Clario** assistant card. One switchable charts panel, a **Financial Health** ring, colour only on money. Same layout light or dark. |

#### Walkthrough

Full screen‑recording of the redesigned app (54 s, 1080p):

https://github.com/user-attachments/assets/d2c63226-6c81-4605-9a62-74097fe9f21d

<sub>Player not loading? Open it directly: [`docs/redesign/walkthrough.mp4`](docs/redesign/walkthrough.mp4)</sub>

---

### 4 · Design system

#### Type

| Role | Family | Why |
|------|--------|-----|
| UI + headings | **Nunito** | Rounded terminals — friendly, never sterile; excellent at small sizes |
| Display / wordmark | **Unbounded** | Geometric character for the brand and big landing type |
| Numbers | **Geist Mono** | Tabular figures so amounts line up and don't jitter while animating |

#### Colour — the Clario palette

**Brand**

| | Token | Hex | Use |
|---|---|---|---|
| ![brand](https://img.shields.io/badge/-E85002-E85002?style=flat-square) | `--brand` | `#E85002` | primary action, links, focus (dark) |
| ![brand light](https://img.shields.io/badge/-D64802-D64802?style=flat-square) | `--brand` (light) | `#D64802` | same, one shade deeper for light‑mode contrast |
| ![from](https://img.shields.io/badge/-F16001-F16001?style=flat-square) | `--brand-from` | `#F16001` | gradient / hover start |
| ![to](https://img.shields.io/badge/-C10801-C10801?style=flat-square) | `--brand-to` | `#C10801` | gradient end (the login shader, CTA sheen) |

**Surfaces (dark — the primary look)**

| | Hex | Use |
|---|---|---|
| ![bg](https://img.shields.io/badge/-0E0E0E-0E0E0E?style=flat-square) | `#0E0E0E` | app background |
| ![card](https://img.shields.io/badge/-1C1C1C-1C1C1C?style=flat-square) | `#1C1C1C` | cards / panels |
| ![elev](https://img.shields.io/badge/-141416-141416?style=flat-square) | `#141416` | recessed wells, sidebar rail |
| ![ink](https://img.shields.io/badge/-F9F9F9-F9F9F9?style=flat-square) | `#F9F9F9` | primary text |
| ![ink2](https://img.shields.io/badge/-A7A7A7-A7A7A7?style=flat-square) | `#A7A7A7` | secondary text |
| ![ink3](https://img.shields.io/badge/-646464-646464?style=flat-square) | `#646464` | tertiary / captions |

**Surfaces (light)**

| | Hex | Use |
|---|---|---|
| ![w](https://img.shields.io/badge/-FFFFFF-FFFFFF?style=flat-square) | `#FFFFFF` | background / cards |
| ![paper](https://img.shields.io/badge/-F4F2ED-F4F2ED?style=flat-square) | `#F4F2ED` | secondary surface (warm paper, not grey) |
| ![text](https://img.shields.io/badge/-101216-101216?style=flat-square) | `#101216` | primary text |

**Money — the only other colour, and only on amounts**

| | Hex | Meaning |
|---|---|---|
| ![green](https://img.shields.io/badge/-4ADE80-4ADE80?style=flat-square) | `#4ade80` / `#0d7a55` | income · positive delta |
| ![red](https://img.shields.io/badge/-F43F5E-F43F5E?style=flat-square) | `#f43f5e` / `#b8443a` | expense · alert · negative delta |

#### Shape & depth

- **Mac‑like radii** — `~16–22px` on cards, full pills on chips and buttons.
- A **skeuomorphic depth pass** (`skeuo.css`): soft inset highlights + layered shadows so panels read as physical objects, not flat rectangles — dialled *just* far enough to feel tactile, not 2010.
- Translucent, blurred chrome (topbar, toasts, the login shader panel) with content sliding underneath.

---

### 5 · Front‑end architecture

**Stack:** React 19 · Vite 7 · plain JSX. No CSS‑in‑JS.

#### The CSS cascade (loaded in this order from `main.jsx`)

```
index.css      → design tokens (:root / [data-theme]) + resets + primitives
   ↓
clario.css     → the app: dashboard, tables, forms, charts, nav
   ↓
skeuo.css      → the depth/skeuomorph pass — loads LAST, wins with !important,
                 appended in dated "ROUND N" blocks so changes are auditable
   ↓
prelanding.css → landing-page scaffolding
   ↓
meridian.css   → the marketing page's self-contained `.mr-*` world
```

Plus **Tailwind v4** (`@import 'tailwindcss'` + `@theme inline` mapping shadcn‑style
tokens onto the Clario palette) and **HeroUI** for a handful of headless primitives.
Everything themable through **CSS custom properties** — one `[data-theme]` attribute
on `<html>` flips the whole app; the marketing page pins its own look.

#### Notable engineering

- **`useScrollProgress(ref, mode)`** — a scroller‑agnostic scroll hook (`through` / `exit` / `cover`) built on `getBoundingClientRect` + `IntersectionObserver`, because the page uses window scroll and framer's `useScroll` reads 0.
- **View Transitions API** — the light/dark toggle is a circular `clip-path` wipe from the button.
- **Off‑screen pausing** — the WebGL globe and shader canvases stop drawing once scrolled away (IntersectionObserver‑gated) to keep the long landing page smooth.
- Login is **dark‑only, fixed to the viewport**, with a theme‑aware `ShaderGradient` water‑plane behind a flat white card.

---

### 6 · Motion

The brief was **"butter smooth."** Reaches for:

| Library | Where |
|---------|-------|
| **Framer Motion 12** | every reveal (`whileInView` + variants), scroll‑driven parallax (`useTransform`), spring physics on drags/toasts, `AnimatePresence` exits, layout animations |
| **Lenis 1.3** | page smooth‑scroll — normal wheel speed, position eased every frame (easeOutExpo, timing matched to `trymeridian.com`) so every scroll‑driven transform glides instead of stepping between wheel notches |
| **@shadergradient/react** | WebGL water‑plane behind the login card and accent tiles |
| **cobe** | the interactive globe on the hero and footer |
| **GSAP** | the walking‑crowd canvas on the "who it's for" section |

Signature moments: the **scroll‑gathered headline** (characters thrown out from
centre, converging as you scroll a pinned section, then holding), the
**shrink‑on‑scroll hero + bracket nav**, the **scroll‑driven Work index**, and small
**notification pop‑toasts** that spring from the top and auto‑dismiss.

Everything respects `prefers-reduced-motion`, `prefers-reduced-transparency` and
`prefers-contrast`.

---

### 7 · How the design answers the problem

| The problem | The design move |
|---|---|
| "Connect your bank" feels unsafe | Every surface repeats it, calmly: *"No bank login · No spreadsheet · No lecture."* The login screen itself says *"You never have to connect a bank account."* |
| Data entry is a chore | The four inputs (SMS / CSV / receipt / by hand) are the **hero of the capture section**, each with a live mini‑preview — the effort looks tiny because it is. |
| Trackers overwhelm | The dashboard is **one screen**: three headline figures, one switchable charts panel, recent transactions, a right rail. Colour only on money. |
| People forget to check | The "ten‑second Sunday check" is stated as the *whole* ritual, and the monthly **Wrapped** recap is framed as the one finance email worth opening. |
| It has to feel trustworthy | Craft: real typographic hierarchy, tactile depth, motion that starts from the current value and can be interrupted — nothing janky, because jank reads as carelessness. |

---

### 8 · Timeline — ~1 week

| Days | Work |
|---|---|
| 1 | Research, competitor teardown, brand direction, palette + type, token layer |
| 2–3 | Dashboard rebuild — bento tiles, charts panel, sidebar/topbar, health score, wallets |
| 3–4 | Auth screens, settings, the long‑tail pages (analytics, budgets, goals, journal…) |
| 4–6 | The marketing landing page — hero, silk sphere, scroll sections, bento, testimonials, footer |
| 6–7 | Motion polish, `prefers-*` passes, responsive breakpoints, performance (off‑screen pausing, cascade cleanup), bug‑fix rounds |

---

## ⚠️ Known Limitations

- **SMS import on iPhone** relies on a Shortcuts automation — iOS doesn't let any app read SMS.
- **Expo Go can't do SMS import** — it needs a real Android build with the native module.
- **Scheduled jobs run in-process** (recurring transactions, streaks, alerts), so serverless hosts such as Vercel won't run them; run one long-running instance with `RUN_CRON=true`.
- **Languages** — the six supported languages cover navigation and the newer screens; other text falls back to English.
- **`render.yaml` is behind `.env.example`** — it still sets `JWT_EXPIRES_IN` (the API now uses `ACCESS_TOKEN_TTL` / `REFRESH_TOKEN_DAYS`) and doesn't list the newer optional variables such as `BREVO_API_KEY` or `RUN_CRON`.
- **`docs/CLARIO-V3.md` uses short folder names** (`web/`, `server/`) in a few commands; in this repo they are `finance-tracker/` and `finance-tracker-backend/`.

---

## 🤝 Contributing

Contributions, issues, and feature requests are always welcome!

1. **Fork** the repository
2. Create your feature branch:
   ```bash
   git checkout -b feature/your-amazing-feature
   ```
3. Commit your changes with a clear message:
   ```bash
   git commit -m "feat(module): add amazing feature"
   ```
4. Push to your branch:
   ```bash
   git push origin feature/your-amazing-feature
   ```
5. Open a **Pull Request** against `main`

Please follow the [Conventional Commits](https://www.conventionalcommits.org/) format (`feat:`, `fix:`, `refactor:`, `docs:`, etc.) for commit messages.

---

## 📄 License

No license file has been added to this repository yet, so default copyright applies — please ask the author before reusing the code.

---

## 👥 Credits & Contributions

| Area | Owner |
|------|-------|
| **Product · Backend · API · Database · Auth · SMS pipeline · Deployment** | **[Kadiam Yeshwanth](https://github.com/kadiamyeshwanth)** — built the entire full‑stack platform and shipped it |
| **UI/UX · Front‑end · Brand ("Clario") · Design system · Motion** | **[Abhinay](https://github.com/Abrockyt)** — the redesign documented earlier in this README ("🎨 The Clario Redesign"); UI‑only, backend untouched |

> The redesign itself changed only what you see, never how it works. The API,
> mobile app and feature changes since then are part of **Clario v3**
> ([`docs/CLARIO-V3.md`](docs/CLARIO-V3.md)).

---

<div align="center">

**Built with ❤️ by [Kadiam Yeshwanth](https://github.com/kadiamyeshwanth)**

*Full-stack developer passionate about building tools that make everyday life simpler.*

<br/>

⭐ **Star this repo** if you found it useful — it helps others discover the project!

<br/>

<img src="https://img.shields.io/github/stars/kadiamyeshwanth/Clario?style=social" />
<img src="https://img.shields.io/github/forks/kadiamyeshwanth/Clario?style=social" />

</div>
