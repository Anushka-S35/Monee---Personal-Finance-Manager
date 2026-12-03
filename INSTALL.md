# MONEE Installation & Setup Guide

## 📋 Pre-Installation Checklist

### System Requirements
- **Node.js**: 16.0.0 or higher
- **npm**: 7.0.0 or higher
- **Operating System**: macOS, Linux, or Windows
- **Browser**: Any modern browser (Chrome, Firefox, Safari, Edge)
- **Disk Space**: ~500MB

### Check Your System
```bash
node --version    # Should be v16+
npm --version     # Should be v7+
```

---

## 🚀 Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd /Users/anushkashelke/Documents/Monee
```

### Step 2: Verify Installation (Already Done)
Dependencies are already installed. To verify:
```bash
npm list
```

Should show all dependencies (react, vite, tailwindcss, etc.)

### Step 3: Create Environment File (Optional)
For Supabase integration:
```bash
cp .env.example .env
```

Then edit `.env` and add your Supabase credentials if desired:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

**Note**: If you don't have Supabase credentials, leave this blank. The app works perfectly in local mode.

---

## ✅ Verify Installation

### Test 1: TypeScript Check
```bash
npm run typecheck
```
✅ Should complete with no errors

### Test 2: Run Tests
```bash
npm run test
```
✅ Should show: `Tests 20 passed (20/20)`

### Test 3: Build Check
```bash
npm run build
```
✅ Should show: `✓ built in X.XXs`

---

## 🎮 Running the Application

### Development Mode
```bash
npm run dev
```

Then open: **http://localhost:5173**

The page will reload automatically as you make changes.

### Preview Production Build
First build:
```bash
npm run build
```

Then preview:
```bash
npm run preview
```

Open: **http://localhost:4173**

---

## 📚 Documentation Guide

After installation, read in this order:

1. **QUICKSTART.md** (5 min read)
   - Get the app running
   - Try basic features
   - Understand the UI

2. **README.md** (15 min read)
   - Complete feature overview
   - Full configuration options
   - Troubleshooting guide

3. **ARCHITECTURE.md** (20 min read)
   - System design
   - Code organization
   - Data models
   - Development patterns

4. **TODO.md** (10 min read)
   - Feature checklist
   - Batch 1 completion status
   - Next steps for Batch 2

---

## 🔧 Configuration Files

The project includes these configuration files (already set up):

| File | Purpose | Status |
|------|---------|--------|
| `package.json` | Dependencies & scripts | ✅ Ready |
| `tsconfig.json` | TypeScript settings | ✅ Ready |
| `vite.config.ts` | Build configuration | ✅ Ready |
| `vitest.config.ts` | Test configuration | ✅ Ready |
| `tailwind.config.js` | Styling framework | ✅ Ready |
| `postcss.config.js` | CSS processing | ✅ Ready |
| `.env.example` | Environment template | ✅ Ready |

---

## 🛠️ Development Commands

### Common Commands
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests once
npm run test

# Run tests in watch mode
npm run test:watch

# Type checking
npm run typecheck
```

### Project Structure
```
monee/
├── src/              # Source code
├── dist/             # Production build (created by npm run build)
├── public/           # Static files
├── node_modules/     # Dependencies (created by npm install)
└── [config files]
```

---

## 🌐 Browser Local Storage

Data is stored in your browser:
- **Storage Type**: IndexedDB
- **Limit**: ~50MB per domain
- **Persistence**: Persists across sessions
- **Privacy**: Local to your browser

### Clear Data
If you need to reset all data:
```javascript
// Open Developer Tools (F12)
// Go to Console tab
// Paste and run:
localStorage.clear()
// Then refresh the page
```

---

## 🔐 Supabase Setup (Optional)

To use cloud storage instead of local:

### 1. Create Supabase Account
- Visit: https://supabase.com
- Sign up (free tier available)
- Create a new project

### 2. Get Credentials
- Go to Project Settings
- Find API section
- Copy:
  - Project URL
  - Anon public key

### 3. Update `.env`
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Restart App
```bash
npm run dev
```

The app will now use Supabase for storage.

**Note**: Full cloud integration is Batch 2+. For now, local mode works perfectly.

---

## 🚨 Troubleshooting

### "Port 5173 is already in use"
```bash
# Find and kill the process
lsof -ti:5173 | xargs kill -9

# Then restart
npm run dev
```

### "Module not found" errors
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Then restart
npm run dev
```

### "TypeScript errors"
```bash
# Check all errors
npm run typecheck

# Fix and try again
npm run dev
```

### "Tests failing"
```bash
# Run tests with verbose output
npm run test

# Try running in watch mode
npm run test:watch
```

### "Data not saving"
```bash
# Check browser console (F12)
# Look for error messages

# Try clearing data
# Open console and run:
localStorage.clear()

# Refresh page
```

---

## 📱 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | Latest | ✅ Full support |
| Firefox | Latest | ✅ Full support |
| Safari | Latest | ✅ Full support |
| Edge | Latest | ✅ Full support |
| IE 11 | - | ❌ Not supported |

---

## 🎯 First Time User Steps

1. **Install** (if needed)
   ```bash
   cd /Users/anushkashelke/Documents/Monee
   npm install
   ```

2. **Start Dev Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Navigate to: http://localhost:5173

4. **Add Test Transaction**
   - Click "Add Transaction"
   - Type: Income
   - Amount: 1000
   - Select category: Salary
   - Date: Today
   - Description: Initial deposit
   - Click "Add"

5. **View Dashboard**
   - Click "Dashboard"
   - See your transaction appear
   - Check calculations

6. **Explore More**
   - Add expenses
   - Create categories
   - Filter transactions
   - View summaries

---

## 🔍 Verification Checklist

After installation:

- [ ] `npm run dev` starts without errors
- [ ] App loads at http://localhost:5173
- [ ] Dashboard shows (even with no transactions)
- [ ] Can click to add transaction
- [ ] Form displays correctly
- [ ] Can add a transaction successfully
- [ ] Transaction appears in list
- [ ] Dashboard calculations update
- [ ] All navigation links work

---

## 📞 Support & Help

### Check These Files First
1. **README.md** - Full documentation
2. **QUICKSTART.md** - Quick start guide
3. **ARCHITECTURE.md** - System design
4. **TROUBLESHOOTING** (in README.md) - Common issues

### Still Need Help?
- Check browser console (F12) for error messages
- Run `npm run typecheck` for TypeScript errors
- Run `npm run test` to verify calculations

---

## 🎉 You're Ready!

MONEE is now installed and ready to use.

**Next Steps**:
1. Read QUICKSTART.md for first steps
2. Add some test transactions
3. Explore the features
4. Read ARCHITECTURE.md to understand the design

---

## 📊 Installation Summary

| Component | Status | Command |
|-----------|--------|---------|
| Node.js | ✅ Required | `node --version` |
| npm | ✅ Required | `npm --version` |
| Dependencies | ✅ Installed | `npm list` |
| TypeScript | ✅ Ready | `npm run typecheck` |
| Tests | ✅ Ready | `npm run test` |
| Build | ✅ Ready | `npm run build` |
| Dev Server | ✅ Ready | `npm run dev` |

---

**Installation Date**: December 3, 2024
**Status**: ✅ Ready to Use
**Mode**: Local (Supabase optional)

**Enjoy using MONEE!** 💰

---

For detailed information, see README.md or ARCHITECTURE.md
