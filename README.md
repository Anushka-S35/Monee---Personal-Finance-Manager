# MONEE 💜
### Your money. Your little world.

A personal finance management application built to make tracking money simple, organized, and reliable.

MONEE helps you track income and expenses, monitor your balance, organize transactions, and understand where your money goes.

---

## 📌 Project Overview

MONEE is being developed as a local-first personal finance application using React, TypeScript, Vite, and Dexie.js.

The current development milestone is **Batch 1: Foundation & Transaction Management**.

The primary focus of this milestone is building a reliable financial foundation, accurate calculations, transaction management, and a clean application architecture.

## ✨ Features

### Transaction Management
- Add income transactions
- Add expense transactions
- Edit existing transactions
- Void transactions using a soft-delete mechanism
- Restore voided transactions
- Filter transactions by date, category, and type
- Search transactions by description
- View transaction history

### Financial Dashboard
- View current balance
- Track total income and expenses
- View monthly financial summaries
- Maintain an opening balance
- See recent transactions

### Category Management
- Predefined transaction categories
- Create custom categories
- Assign colors to categories
- Manage existing categories

### Financial Calculations
- Integer-based monetary calculations
- Amounts stored in paise to avoid floating-point precision errors
- Current balance calculation
- Monthly income and expense summaries
- Unit tests for financial calculation logic

### Local-First Architecture
- Local data persistence using Dexie.js and IndexedDB
- Designed for future cloud integration
- Works without requiring Supabase credentials

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | Frontend |
| TypeScript | Type safety |
| Vite 5 | Development and build tooling |
| Tailwind CSS | Styling |
| Dexie.js | Local database |
| Supabase | Optional cloud backend integration |
| Vitest | Unit testing |
| React Router | Navigation |
| Lucide React | Icons |

---

## 📂 Project Structure

```text
src/
├── components/       # Reusable UI components
├── pages/            # Application pages
├── services/         # Business logic and services
│   ├── calculator.ts
│   ├── calculator.test.ts
│   ├── transactionService.ts
│   ├── categoryService.ts
│   └── supabase.ts
├── hooks/            # Custom React hooks
├── db/               # Dexie database configuration
├── types/            # TypeScript definitions
├── utils/            # Utility functions
└── App.tsx            # Main application component
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 16 or later
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/monee.git
```

Navigate to the project directory:

```bash
cd monee
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Supabase configuration is optional for local development.

### Run the application

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

---

## 🧪 Testing

Run all tests:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run TypeScript type checking:

```bash
npm run typecheck
```

Build the application:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 💰 Financial Calculation Principles

Financial accuracy is a core requirement of MONEE.

All monetary values are stored as integers in **paise**, rather than floating-point rupee values.

For example:

| Rupees | Stored value |
|---:|---:|
| ₹1 | 100 paise |
| ₹100 | 10,000 paise |
| ₹1,000 | 100,000 paise |

### Core balance formula

```text
Current Balance = Opening Balance + Total Income - Total Expenses
```

### Core calculation functions

- `calculateTotalIncome()`
- `calculateTotalExpenses()`
- `calculateCurrentBalance()`
- `calculateFinancialSummary()`
- `rupeesToPaise()`
- `paiseToRupees()`
- `formatCurrency()`

Using integer arithmetic helps prevent rounding errors in financial calculations.

---

## 🗄️ Data Architecture

The local database uses Dexie.js, which provides an interface for browser IndexedDB storage.

### Main data entities

**Profiles**
- User ID
- Opening balance
- Creation and update timestamps

**Transactions**
- Transaction ID
- User ID
- Amount in paise
- Date
- Transaction type
- Category
- Description
- Payment method
- Essential expense indicator
- Creation and update timestamps
- Deletion timestamp

**Categories**
- Category ID
- User ID
- Category name
- Category color
- Creation timestamp

---

## ☁️ Supabase Integration

MONEE is designed with the possibility of adding cloud storage through Supabase.

The local-first setup uses IndexedDB for browser-based persistence.

For environments where Supabase integration is configured, environment variables can be provided in `.env`:

```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Never commit actual credentials or secret keys to the repository.

---

## ⚠️ Current Limitations

MONEE is under active development.

The current Batch 1 milestone focuses on the transaction and financial foundation.

Some planned capabilities are not yet part of this milestone:

- Monthly budget management
- Protected savings and savings targets
- Daily spending limits
- Money lent and borrowed tracking
- Debt repayment reminders
- Advanced financial reports
- CSV and PDF exports
- Offline synchronization across devices

The interface is intentionally kept simple while core functionality is being developed.

---

## 🗺️ Development Roadmap

| Milestone | Scope | Status |
|---|---|---|
| Batch 1 | Foundation and transaction management | Completed / In progress |
| Batch 2 | Budget and savings management | Planned |
| Batch 3 | Lending, borrowing and debt tracking | Planned |
| Batch 4 | Reports, exports, offline reliability and security | Planned |
| Final | UI/UX refinement and responsive improvements | Planned |

---

## 🎯 Project Goals

MONEE aims to become a simple yet reliable personal finance companion with:

- Accurate financial tracking
- Better spending awareness
- Practical budget management
- Savings protection
- Clear debt tracking
- Useful financial insights
- A clean and accessible experience across devices

---

## 📄 License

Proprietary. All rights reserved.

This project is currently developed for personal use.

---

**MONEE**

*Your money. Your little world.* 💜