# MONEE Quick Start Guide

## 🚀 Get Started in 2 Minutes

### Prerequisites
- Node.js 16+ and npm installed

### Installation

1. Navigate to the project
```bash
cd /Users/anushkashelke/Documents/Monee
```

2. Install dependencies (already done)
```bash
npm install
```

### Run the Application

**Start development server:**
```bash
npm run dev
```

Then open: **http://localhost:5173**

### What You'll See

1. **Dashboard**: Financial overview
   - Current balance: ₹1,000.00 (default opening balance)
   - Total income/expenses
   - Monthly summary
   - Recent transactions

2. **Add a Transaction**:
   - Click "Add Transaction"
   - Type: Income or Expense
   - Amount: Enter amount in rupees
   - Date: Select date
   - Category: Choose from list
   - Description: Add details
   - Click "Add Transaction"

3. **View Transactions**:
   - Click "Transactions" in navigation
   - See all transactions in table
   - Use filters to narrow results
   - Click edit icon to modify
   - Click trash icon to void transaction

4. **Manage Categories**:
   - Click "Categories"
   - View default categories with colors
   - Add custom category with color
   - Delete if needed

### Test Data

The app comes with:
- Opening balance: ₹1,000.00
- Default categories (13 predefined)

Try adding some transactions to see the dashboard update in real-time.

### Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm run test

# Watch mode tests
npm run test:watch

# Type checking
npm run typecheck
```

### Key Features to Try

✅ **Add different transaction types**
- Click "Add Transaction"
- Try income and expense
- Watch dashboard update

✅ **Filter transactions**
- Go to Transactions page
- Use search box
- Filter by type, category, month
- See results update instantly

✅ **Create custom category**
- Click "Categories"
- Enter name and pick color
- Use it for new transactions

✅ **Edit transaction**
- Click edit icon on transaction
- Modify details
- Watch calculations update

✅ **Void transaction** (soft delete)
- Click trash icon
- Confirm deletion
- Transaction removed from calculations
- Can be restored if needed

### Understanding the UI

**Amount Display**
- Income: Green, with + prefix
- Expenses: Red, with - prefix
- Format: ₹XXX.XX

**Transaction Type**
- Green badge: Income
- Red badge: Expense

**Category Colors**
- Each category has distinct color
- Used for visual identification
- 20 colors available

### Keyboard Shortcuts

**Coming in Batch 2+**
- For now, use mouse/touch

### Browser Storage

Data is stored locally in your browser:
- Uses IndexedDB (browser's local database)
- No cloud sync (yet)
- Data persists across sessions
- Clear browser data to reset

**To reset all data:**
```javascript
// Open browser console (F12)
localStorage.clear()
// Refresh page
```

### Supabase Integration

To use cloud storage (future):

1. Create Supabase account: https://supabase.com
2. Create project
3. Get credentials:
   - Project URL
   - Anon key
4. Create `.env` file:
```env
VITE_SUPABASE_URL=your-url
VITE_SUPABASE_ANON_KEY=your-key
```
5. Restart app

### Troubleshooting

**Issue: "Supabase credentials not configured"**
- This is normal! App works fine locally
- No action needed unless you want cloud storage

**Issue: Page not loading**
- Wait a moment, dev server starts quickly
- Check http://localhost:5173 is correct
- Run `npm run dev` again if needed

**Issue: Transactions not saving**
- Check browser console (F12) for errors
- Try refreshing page
- Clear browser cache if needed

**Issue: Amount not calculating correctly**
- Amounts are in integer paise
- ₹100 = 10,000 paise internally
- Display shows rupees (₹100.00)
- This is correct!

### Project Structure

```
✅ Dashboard       - Overview & summaries
✅ Transactions    - List, filter, search
✅ Add/Edit        - Create transactions
✅ Categories      - Manage categories
```

### Tips & Tricks

1. **Filtering**
   - Combine multiple filters
   - Search works with partial text
   - Month filter uses YYYY-MM format

2. **Categories**
   - Use consistent names
   - Colors help identify spending patterns
   - Can't delete if used in transactions

3. **Opening Balance**
   - Default is ₹1,000.00
   - Change in future (Batch 2+)
   - Affects all calculations

4. **Calculations**
   - All math is integer-based
   - No floating-point errors
   - Tested with 20 unit tests

### Need Help?

- **README.md**: Complete documentation
- **ARCHITECTURE.md**: System design
- **TODO.md**: Feature roadmap

---

## 🎯 Next Steps

After exploring the app:

1. Try adding various transactions
2. Test filtering combinations
3. Create custom categories
4. Check the dashboard updates
5. Read ARCHITECTURE.md to understand design

---

**Happy tracking your finances with MONEE! 💰**

**Status**: ✅ Ready to use - Batch 1 Complete
