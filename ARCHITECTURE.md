# MONEE Architecture - Batch 1

## Overview

MONEE follows a layered architecture with clear separation of concerns:

```
┌─────────────────────────────────────────┐
│          React Components (UI)          │
│  (Dashboard, Transactions, Categories)  │
└────────────────────┬────────────────────┘
                     │
┌────────────────────▼────────────────────┐
│          Custom React Hooks             │
│  (useAuth, useTransactions, useCategories)
└────────────────────┬────────────────────┘
                     │
┌────────────────────▼────────────────────┐
│         Business Services               │
│  (Calculator, TransactionService, etc)  │
└────────────────────┬────────────────────┘
                     │
┌────────────────────▼────────────────────┐
│            Data Layer                   │
│  (Dexie Local DB + Supabase integration)│
└─────────────────────────────────────────┘
```

## Layer Breakdown

### 1. UI Layer (React Components)

**Location**: `src/pages/` and `src/components/`

Components are purely presentational and delegate:
- State management to hooks
- Business logic to services
- Styling to Tailwind

**Key Components**:
- `Dashboard`: Shows financial overview
- `Transactions`: Lists and filters transactions
- `AddTransaction`: Form for adding/editing
- `Categories`: Category management UI
- `Layout`: Navigation and structure

**Design Philosophy**:
- Simple, functional interfaces
- No complex animations or decorations
- Reusable component blocks
- Ready for redesign without logic changes

### 2. Hooks Layer

**Location**: `src/hooks/`

Custom React hooks provide:
- State management for data fetching
- Loading and error handling
- Data mutation operations
- Component-agnostic logic

**Key Hooks**:

```typescript
useAuth()
  ├─ Manages user authentication
  ├─ Initializes user profile
  ├─ Provides logout functionality
  └─ Handles Supabase/local mode switching

useTransactions(userId)
  ├─ Loads user transactions
  ├─ Provides CRUD operations
  ├─ Handles voiding/restoring
  └─ Maintains transaction state

useCategories(userId)
  ├─ Loads user categories
  ├─ Manages category CRUD
  └─ Provides category operations
```

### 3. Business Logic Layer (Services)

**Location**: `src/services/`

Services contain pure business logic without React dependencies.

#### Calculator Service (`calculator.ts`)

Core financial calculation engine:

```typescript
// Pure functions for calculations
calculateTotalIncome(transactions) → number
calculateTotalExpenses(transactions) → number
calculateCurrentBalance(openingBalance, transactions) → number
calculateFinancialSummary(openingBalance, transactions) → FinancialSummary

// Filtering
filterTransactionsByMonth(transactions, month) → Transaction[]

// Conversion
rupeesToPaise(rupees) → number
paiseToRupees(paise) → number
formatCurrency(paise) → string
```

**Key Design Decisions**:
- Pure functions (no side effects)
- Integer arithmetic only (paise-based)
- Month filtering in ISO format (YYYY-MM)
- Soft-deleted transactions excluded by default
- Testable without React

#### Transaction Service (`transactionService.ts`)

Data operations for transactions:

```typescript
TransactionService
  ├─ addTransaction()
  ├─ getTransactions()
  ├─ getTransactionsByDateRange()
  ├─ getTransactionsByCategory()
  ├─ getTransactionsByMonth()
  ├─ searchTransactions()
  ├─ updateTransaction()
  ├─ voidTransaction() // soft delete
  ├─ restoreTransaction()
  └─ getTransaction(id)
```

**Void Mechanism**:
- Transactions marked with `deletedAt` timestamp
- Not deleted from database (audit trail)
- Excluded from calculations automatically
- Can be restored by clearing `deletedAt`

#### Category Service (`categoryService.ts`)

Category management:

```typescript
CategoryService
  ├─ getCategories()
  ├─ addCategory()
  ├─ updateCategory()
  ├─ deleteCategory()
  ├─ getCategoryByName()
  └─ categoryExists()
```

#### Supabase Service (`supabase.ts`)

Database connectivity:

```typescript
supabase           // Supabase client instance
isSupabaseConfigured  // Boolean flag
```

### 4. Data Layer

**Location**: `src/db/`

#### Dexie Database (`db/index.ts`)

Local storage using IndexedDB:

```typescript
class MoneeDB extends Dexie {
  transactions: Table<Transaction>
  categories: Table<Category>
  profiles: Table<Profile>
}

// Schemas with indexes for performance:
transactions: "++id, userId, [userId+date], [userId+type], [userId+category]"
categories: "++id, userId"
profiles: "++id, userId"
```

**Features**:
- Automatic schema creation
- Indexed queries for fast filtering
- User-scoped data
- Soft delete support

**Initialization**:
- `seedDefaultCategories()` - Adds default categories
- `initializeUserProfile()` - Creates user profile with opening balance

## Data Models

### Transaction

```typescript
interface Transaction {
  id: string              // UUID
  userId: string          // Owner
  amount: number          // Paise (100 = ₹1)
  date: string            // YYYY-MM-DD
  type: 'income'|'expense'
  category: string        // Category name
  description: string     // 1-500 chars
  paymentMethod: string   // cash|card|bank|upi|other
  isEssential: boolean    // Essential expense flag
  createdAt: string       // ISO timestamp
  updatedAt: string       // ISO timestamp
  deletedAt?: string      // Soft delete marker
}
```

### Category

```typescript
interface Category {
  id: string              // UUID
  userId: string          // Owner
  name: string            // Category name
  color: string           // Hex color (#RRGGBB)
  createdAt: string       // ISO timestamp
}
```

### Profile

```typescript
interface Profile {
  id: string              // UUID
  userId: string          // Owner
  openingBalance: number  // Paise
  createdAt: string       // ISO timestamp
  updatedAt: string       // ISO timestamp
}
```

### FinancialSummary

```typescript
interface FinancialSummary {
  openingBalance: number      // Starting amount (paise)
  totalIncome: number         // All income (paise)
  totalExpenses: number       // All expenses (paise)
  currentBalance: number      // Opening + Income - Expenses
  monthlyIncome: number       // Current month income
  monthlyExpenses: number     // Current month expenses
  monthlyBalance: number      // Monthly net
}
```

## State Management Strategy

### Local Component State
- UI-specific state (form inputs, dropdowns)
- Managed with `useState()`

### Global Data State
- User transactions
- Categories
- User profile
- Managed via hooks and Dexie

### Authentication State
- Current user
- Login/logout
- Managed in `useAuth()` hook

**Philosophy**: 
- Keep state as local as possible
- Use Dexie as source of truth
- Hooks provide derived state
- No Redux/Context unless critical

## Authentication Flow

```
App Loads
  ├─ Check Supabase config
  ├─ If configured:
  │  ├─ Get session from Supabase
  │  ├─ Listen for auth changes
  │  └─ Initialize profile
  └─ If not configured:
     ├─ Create local mock user
     ├─ Store in localStorage
     └─ Initialize profile
```

## Financial Calculation Flow

```
Transaction Added/Modified
  ├─ Store in Dexie (paise)
  └─ State updated in hook

Dashboard Renders
  ├─ Hook fetches transactions
  ├─ Passes to calculator
  ├─ Calculator processes (pure functions)
  ├─ Returns FinancialSummary
  └─ Component renders results
```

**Key Principle**: Calculations are pure functions that:
- Take data as input
- Return calculated values
- Have no side effects
- Are easily testable

## Testing Strategy

### Unit Tests (calculator.test.ts)

Tests for pure business logic:

```typescript
describe('Calculator: Income & Expenses', () => {
  it('should calculate total income', () => {
    // Arrange
    const transactions = [...]
    
    // Act
    const total = calculateTotalIncome(transactions)
    
    // Assert
    expect(total).toBe(expectedValue)
  })
})
```

**Coverage Areas**:
- Income/expense calculations
- Balance calculations
- Monthly filtering
- Currency conversions
- Edge cases (zero, negative, deleted)

### Component Testing

Manual testing recommended for UI (Batch 2 can add component tests):
- Form submission
- Filter operations
- Navigation

## Error Handling

### Service Layer
- Try-catch with meaningful messages
- Return errors to hooks
- Display via UI alerts

### Hook Layer
- Catch service errors
- Set error state
- Expose error to components

### Component Layer
- Display error messages
- Allow user recovery
- Log for debugging

## Performance Considerations

### Database Queries
- Use Dexie indexes for fast lookups
- Filter at database level when possible
- Avoid loading all data unnecessarily

### Calculations
- Pure functions are memoizable
- Filter before passing to calculator
- Cache summary in component if needed

### Rendering
- Keep components focused
- Use React.memo for lists (future)
- Lazy load pages with React.lazy (future)

## Security Considerations (Local Mode)

### Data Storage
- Stored in browser's IndexedDB
- Not encrypted (consider for production)
- User-scoped with userId field

### Supabase Mode (Future)
- Use Row Level Security (RLS)
- Enforce user ownership
- Validate on backend
- Encrypt sensitive data

## Future Architecture Changes

### Batch 2+
- Add Redux or Zustand for complex state
- Implement real-time Supabase sync
- Add PWA capabilities
- Component library formalization

### Considerations
- Keep calculation logic pure
- Maintain separation of concerns
- Test new features thoroughly
- Document changes

## Code Organization Summary

```
src/
├── components/      # UI only, no logic
├── pages/          # Page-level UI
├── services/       # Pure business logic
├── hooks/          # React state management
├── db/             # Data persistence
├── types/          # TypeScript definitions
├── utils/          # Helper functions
└── App.tsx         # Router setup
```

**Golden Rules**:
1. Services have no React imports
2. Components are thin (mostly JSX)
3. Hooks bridge services and components
4. Calculations use integer arithmetic
5. All logic is testable

---

**Architecture Version**: 1.0
**Status**: Batch 1 - Final
