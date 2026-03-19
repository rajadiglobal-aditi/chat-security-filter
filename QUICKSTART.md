# 🚀 Quick Start Guide (5 Minutes)

Get your Chat Security Filter extension running in 5 minutes!

## Prerequisites Check

Open PowerShell and verify:
```powershell
node --version  # Should be v18.x or higher
npm --version   # Should be 8.x or higher
```

If not installed, download from: https://nodejs.org/

## Installation Steps

### Option 1: Automated Setup (Recommended)

```powershell
# Navigate to project folder
cd c:\workspace\idea--vscode

# Run setup script
.\setup.ps1
```

### Option 2: Manual Setup

```powershell
# 1. Install dependencies
npm install

# 2. Compile TypeScript
npm run compile
```

## Running the Extension

### Step 1: Open in VS Code
```powershell
code .
```

### Step 2: Launch Extension Development Host
- Press **F5** (or click Run → Start Debugging)
- A new VS Code window opens titled **"Extension Development Host"**

### Step 3: Open Chat View
In the **Extension Development Host** window:
- Press **Ctrl+Alt+I** (Windows/Linux) or **Cmd+Alt+I** (Mac)
- The Chat panel opens on the side

### Step 4: Test Your Extension

Try these commands:

#### Test 1: Basic Scan
```
@secure /scan My AWS key is AKIAIOSFODNN7EXAMPLE
```
**Expected**: AWS Access Key detected and masked

#### Test 2: Database Connection
```
@secure /scan postgresql://user:password123@localhost:5432/mydb
```
**Expected**: PostgreSQL credentials detected

#### Test 3: Azure Infrastructure
```
@secure /scan Deploy to my-webapp-prod.azurewebsites.net with storage at companystorage.blob.core.windows.net
```
**Expected**: Azure App Service and Storage Account detected

#### Test 4: Configuration
```
@secure /configure
```
**Expected**: Shows current security settings

#### Test 5: Multiple Secrets
```
@secure Check this code:
const config = {
  apiKey: "sk_live_51HqPGzCk4i3FWxQZ",
  githubToken: "ghp_abcdef1234567890ABCDEFGHIJ",
  email: "user@example.com",
  azureSubscription: "12345678-1234-1234-1234-123456789abc"
}
```
**Expected**: Detects API key, GitHub token, email, and Azure subscription ID

## 🎯 Success Indicators

You'll know it's working when:

1. ✅ Chat view shows `@secure` in participant list
2. ✅ Typing `@secure /scan` shows scan command description
3. ✅ Detected secrets are masked: `AKI***************PLE`
4. ✅ Summary shows: "⚠️ Sensitive Information Detected"

## 🐛 Troubleshooting

### Issue: Extension doesn't activate
**Solution**: 
```powershell
# Check for errors in Debug Console
# Press Ctrl+Shift+Y in the development window
```

### Issue: TypeScript errors
**Solution**:
```powershell
# Clean and reinstall
rm -r node_modules
npm install
npm run compile
```

### Issue: Chat participant not showing
**Solution**:
1. Close Extension Development Host window
2. Press **F5** again to restart
3. Wait for "Extension activated" message in Debug Console

### Issue: Changes not reflected
**Solution**:
- Run `npm run compile` in terminal
- Press **Ctrl+R** in Extension Development Host window to reload

## 💡 Pro Tips

1. **Auto-compile**: Run `npm run watch` in a separate terminal for automatic compilation
2. **Debug logs**: Check Debug Console (Ctrl+Shift+Y) for logs
3. **Set breakpoints**: Click in the margin of `src/extension.ts` to set breakpoints
4. **Quick reload**: Press Ctrl+R in Extension Development Host to reload extension

## 📚 What Each File Does

```
src/
├── extension.ts           # Main entry point (start here)
├── securityFilter.ts      # Filtering logic
└── detectionPatterns.ts   # Pattern definitions

package.json               # Extension manifest
tsconfig.json             # TypeScript config
```

## 🎓 Next Steps

After testing:

1. **Customize Patterns**: Edit `src/detectionPatterns.ts` to add your own patterns
2. **Adjust Settings**: Try different detection levels (low/medium/high)
3. **Read Full Docs**: Check `README.md` and `DEVELOPMENT.md`
4. **Add Features**: Extend the extension with your own ideas

## 🚦 Common Workflows

### Development Workflow
```powershell
# Terminal 1: Watch mode (auto-compile)
npm run watch

# Terminal 2: Run extension
# Press F5 in VS Code

# Make changes in src/extension.ts
# Press Ctrl+R in Extension Development Host to reload
```

### Testing Workflow
```
# In Extension Development Host Chat:
@secure /scan <paste test data>

# Check results
# Iterate on code
# Reload with Ctrl+R
```

## 📞 Need Help?

- **Errors?** Check Debug Console (Ctrl+Shift+Y)
- **Questions?** Read `DEVELOPMENT.md` for detailed explanations
- **TypeScript?** See language comparison in `DEVELOPMENT.md`

---

**Time to first test: ~5 minutes**  
**Time to understand code: ~30 minutes**  
**Time to customize: ~2 hours**

Happy coding! 🎉
