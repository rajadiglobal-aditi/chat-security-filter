# 📦 Publishing Your Extension to VS Code Marketplace

Complete guide to package and publish your Chat Security Filter extension.

---

## 🎯 Quick Summary

1. **Install vsce**: `npm install -g @vscode/vsce`
2. **Package**: `vsce package`
3. **Create Publisher Account**: [marketplace.visualstudio.com/manage](https://marketplace.visualstudio.com/manage)
4. **Get Token**: From Azure DevOps
5. **Publish**: `vsce publish`

**Time Required**: 30-45 minutes (first time)

---

## 📋 Prerequisites

Before publishing, ensure you have:

### 1. Extension Ready ✅
- [x] Code compiles without errors: `npm run compile`
- [x] Extension works in development: Press F5 and test
- [x] `package.json` is complete (name, description, version, publisher)
- [x] `README.md` has clear documentation
- [x] `LICENSE` file included
- [x] `.vscodeignore` configured (exclude dev files)

### 2. Tools Installed ✅
- [x] Node.js 18.x or higher
- [x] npm package manager
- [x] Git (optional, for version control)

### 3. Accounts Created
- [ ] Microsoft account (if you don't have one)
- [ ] Azure DevOps organization
- [ ] VS Code Marketplace publisher account

---

## 📦 Step 1: Install vsce (VS Code Extension Manager)

### What is vsce?
`vsce` is the official CLI tool for packaging and publishing VS Code extensions.

### Installation

```powershell
# Install globally
npm install -g @vscode/vsce

# Verify installation
vsce --version
```

**Expected output**: `2.x.x` or higher

### Troubleshooting

**Error: Permission denied**
```powershell
# Windows: Run PowerShell as Administrator
# Or use npx instead:
npx @vscode/vsce --version
```

---

## 📦 Step 2: Prepare Your Extension

### 2.1 Update package.json

Ensure these fields are set:

```json
{
  "name": "chat-security-filter",
  "displayName": "Chat Security Filter",
  "description": "Automatically detect and filter sensitive information from AI chat",
  "version": "0.1.0",
  "publisher": "YOUR-PUBLISHER-NAME",  // ⚠️ Update this!
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/chat-security-filter"
  },
  "icon": "icon.png",  // Optional: 128x128 PNG
  "categories": [
    "Other",
    "Machine Learning"
  ],
  "keywords": [
    "security",
    "chat",
    "ai",
    "filter",
    "credentials",
    "infrastructure",
    "multi-cloud"
  ]
}
```

**Important Fields:**
- `publisher`: Your unique publisher ID (create in Step 3)
- `version`: Follow [semantic versioning](https://semver.org/)
- `icon`: Optional but recommended (128x128 PNG)
- `keywords`: Helps users find your extension

### 2.2 Create .vscodeignore

This file tells vsce what to exclude from the package:

```bash
# Check if .vscodeignore exists
cat .vscodeignore
```

Your existing `.vscodeignore` should exclude:
- `src/` (source TypeScript files - keep compiled JS)
- `node_modules/` (dependencies will be in package.json)
- `.vscode/`
- `*.md` documentation (optional - you can include README.md)
- Test files
- `.git/`

### 2.3 Add Extension Icon (Optional)

Create a 128x128 PNG icon named `icon.png` in the root directory:

```powershell
# Check if icon exists
Test-Path icon.png
```

If you don't have an icon, you can skip this step initially.

### 2.4 Compile Your Code

```powershell
# Ensure everything compiles
npm run compile

# Should complete with no errors
```

---

## 📦 Step 3: Package the Extension

### Package Locally (Testing)

```powershell
# Create .vsix package
vsce package

# Or with npx if not installed globally
npx @vscode/vsce package
```

**Output**: `chat-security-filter-0.1.0.vsix`

### What Happens During Packaging?

1. ✅ Validates `package.json`
2. ✅ Checks for missing fields
3. ✅ Compiles TypeScript (if configured)
4. ✅ Excludes files per `.vscodeignore`
5. ✅ Creates `.vsix` archive
6. ✅ Shows package size

**Expected Output:**
```
 DONE  Packaged: c:\workspace\idea--vscode\chat-security-filter-0.1.0.vsix (files: 25, packed size: 123KB)
```

### Common Packaging Errors

#### Error: Missing Publisher
```
ERROR  Missing publisher name. Learn more: https://code.visualstudio.com/api/working-with-extensions/publishing-extension#publishing-extensions
```
**Fix**: Add `"publisher": "your-name"` to `package.json`

#### Error: README Required
```
ERROR  Make sure to edit the README.md file before you package or publish your extension.
```
**Fix**: Update README.md with actual content (not default template)

#### Warning: Large Package Size
```
WARNING  The extension consists of X MB of JavaScript files. This is likely a sign that your extension is bundling dependencies.
```
**Fix**: Consider bundling with webpack/esbuild to reduce size

---

## 🧪 Step 4: Test the Package Locally

Before publishing, test the `.vsix` file:

### Install Locally

```powershell
# Install the packaged extension
code --install-extension chat-security-filter-0.1.0.vsix
```

### Test It

1. **Restart VS Code**
2. **Press Ctrl+Alt+I** to open Chat
3. **Type**: `@secure /scan test`
4. **Verify**: Extension works as expected

### Uninstall (if needed)

```powershell
code --uninstall-extension YOUR-PUBLISHER-NAME.chat-security-filter
```

---

## 🌐 Step 5: Create Publisher Account

### 5.1 Create Azure DevOps Organization

1. **Go to**: [https://dev.azure.com](https://dev.azure.com)
2. **Sign in** with Microsoft account
3. **Create new organization** (if you don't have one)
   - Name: `your-company` or `your-name`
   - Location: Choose closest region

### 5.2 Create Personal Access Token (PAT)

1. **In Azure DevOps**, click your profile picture → **Personal access tokens**
2. **Click**: "New Token"
3. **Configure**:
   - **Name**: `vsce-publish-token`
   - **Organization**: Select your organization
   - **Expiration**: 90 days (or custom)
   - **Scopes**: Select **"Marketplace > Manage"** ⚠️ IMPORTANT
4. **Create** and **COPY THE TOKEN** immediately (you won't see it again!)

**Example Token**: `abcd1234efgh5678ijkl9012mnop3456qrst7890uvwx`

⚠️ **Save this token securely** - treat it like a password!

### 5.3 Create Marketplace Publisher

1. **Go to**: [https://marketplace.visualstudio.com/manage](https://marketplace.visualstudio.com/manage)
2. **Sign in** with the same Microsoft account
3. **Create Publisher**:
   - **Publisher ID**: `yourname` or `yourcompany` (lowercase, no spaces)
     - This becomes: `yourname.chat-security-filter`
   - **Display Name**: "Your Name" or "Your Company"
   - **Email**: Your contact email

**Example**:
```
Publisher ID: johnsmith
Display Name: John Smith
Email: john@example.com
```

4. **Update package.json** with your publisher ID:

```json
{
  "publisher": "johnsmith"
}
```

---

## 🚀 Step 6: Publish to Marketplace

### 6.1 Login with vsce

```powershell
# Login (you'll be prompted for your PAT)
vsce login your-publisher-name

# Example:
vsce login johnsmith
```

**Prompt**: 
```
Personal Access Token for publisher 'johnsmith': ****
```

Paste your token and press Enter.

**Success**:
```
The Personal Access Token verification succeeded for publisher 'johnsmith'.
```

### 6.2 Publish

```powershell
# Publish to marketplace
vsce publish

# Or publish with version bump
vsce publish patch  # 0.1.0 → 0.1.1
vsce publish minor  # 0.1.0 → 0.2.0
vsce publish major  # 0.1.0 → 1.0.0
```

**During Publishing:**
```
Publishing johnsmith.chat-security-filter@0.1.0...
 DONE  Published johnsmith.chat-security-filter@0.1.0
Your extension will live at https://marketplace.visualstudio.com/items?itemName=johnsmith.chat-security-filter (might take a few minutes for it to show up).
```

### 6.3 Verify Publication

1. **Wait 5-10 minutes** for processing
2. **Visit**: `https://marketplace.visualstudio.com/items?itemName=YOUR-PUBLISHER.chat-security-filter`
3. **Check extension page** shows correctly
4. **Test installation**:
   ```powershell
   code --install-extension johnsmith.chat-security-filter
   ```

---

## 🔄 Updating Your Extension

### Update Process

1. **Make changes** to code
2. **Test locally** (F5)
3. **Update version** in `package.json`:
   ```json
   {
     "version": "0.2.0"
   }
   ```
4. **Update CHANGELOG** (recommended)
5. **Compile**: `npm run compile`
6. **Publish**:
   ```powershell
   vsce publish
   # Or auto-increment:
   vsce publish minor
   ```

### Semantic Versioning

- **Patch** (0.1.0 → 0.1.1): Bug fixes
- **Minor** (0.1.0 → 0.2.0): New features (backward compatible)
- **Major** (0.1.0 → 1.0.0): Breaking changes

---

## ✅ Pre-Publish Checklist

Before publishing, verify:

### Code Quality
- [ ] Extension compiles: `npm run compile` ✅
- [ ] No TypeScript errors
- [ ] All features tested in Extension Development Host
- [ ] Examples in EXAMPLES.md work correctly

### Documentation
- [ ] README.md is comprehensive
- [ ] CHANGELOG.md exists (optional but recommended)
- [ ] LICENSE file included
- [ ] Examples and screenshots (optional)

### package.json
- [ ] `name` is lowercase, hyphenated
- [ ] `displayName` is user-friendly
- [ ] `description` is clear (max 200 chars)
- [ ] `version` is correct
- [ ] `publisher` is set
- [ ] `license` field matches LICENSE file
- [ ] `categories` are appropriate
- [ ] `keywords` help discoverability
- [ ] `repository` URL is correct
- [ ] `icon` path is correct (if included)

### .vscodeignore
- [ ] Excludes `src/` directory
- [ ] Excludes `.vscode/` directory
- [ ] Excludes test files
- [ ] Excludes `.git/`
- [ ] Size is reasonable (< 5MB ideally)

### Legal
- [ ] LICENSE file included (MIT, Apache, etc.)
- [ ] No copyrighted code without permission
- [ ] Third-party licenses acknowledged

---

## 🎨 Optional Enhancements

### Add Extension Icon

Create a 128x128 PNG icon:

```powershell
# Icon should be named icon.png in root directory
# Update package.json:
{
  "icon": "icon.png"
}
```

### Add Badges to README

```markdown
[![Version](https://img.shields.io/vscode-marketplace/v/yourname.chat-security-filter)](https://marketplace.visualstudio.com/items?itemName=yourname.chat-security-filter)
[![Installs](https://img.shields.io/vscode-marketplace/i/yourname.chat-security-filter)](https://marketplace.visualstudio.com/items?itemName=yourname.chat-security-filter)
[![Rating](https://img.shields.io/vscode-marketplace/r/yourname.chat-security-filter)](https://marketplace.visualstudio.com/items?itemName=yourname.chat-security-filter)
```

### Add Screenshots

Add images to GitHub/repository and link in README:

```markdown
![Feature Screenshot](./images/screenshot.png)
```

### Create CHANGELOG.md

```markdown
# Change Log

## [0.1.0] - 2026-03-18
### Added
- Initial release
- 80+ detection patterns
- Multi-cloud support (Azure, AWS, GCP, IBM, Alibaba)
- Chat Participant API integration
```

---

## 🐛 Troubleshooting

### "ERROR: Missing publisher name"
**Fix**: Add `"publisher": "yourname"` to package.json

### "ERROR: Invalid publisher name"
**Fix**: Publisher must be lowercase, alphanumeric (hyphens allowed)

### "Authentication failed"
**Fix**: 
1. Recreate Personal Access Token in Azure DevOps
2. Ensure "Marketplace > Manage" scope is selected
3. Run: `vsce login your-publisher-name` again

### "Extension validation failed"
**Fix**: Check detailed error message and fix issues in package.json

### "Package too large"
**Fix**: 
1. Review `.vscodeignore` - exclude unnecessary files
2. Consider bundling with webpack/esbuild
3. Check `node_modules` - only include necessary dependencies

### "Extension not showing in marketplace"
**Wait**: Can take 5-15 minutes for new extensions to appear

### "Cannot find icon.png"
**Fix**: Either add `icon.png` or remove `"icon"` field from package.json

---

## 🔐 Security Best Practices

### Protect Your PAT
- ✅ Never commit PAT to Git
- ✅ Store securely (password manager)
- ✅ Set expiration dates (90 days recommended)
- ✅ Revoke unused tokens

### Code Review
- ✅ Don't include credentials in code
- ✅ Review all files before publishing
- ✅ Check dependencies for vulnerabilities

---

## 📊 After Publishing

### Monitor Your Extension

1. **View Statistics**: [marketplace.visualstudio.com/manage](https://marketplace.visualstudio.com/manage)
   - Installs
   - Ratings
   - Reviews

2. **Respond to Issues**: Check GitHub/support channels

3. **Plan Updates**: Based on user feedback

### Promote Your Extension

- Share on social media
- Blog about it
- Post to Reddit (r/vscode)
- Tweet with #vscode hashtag
- Add to your portfolio

---

## 📚 Useful Resources

### Official Documentation
- [Publishing Extensions](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)
- [Extension Marketplace](https://code.visualstudio.com/api/working-with-extensions/publishing-extension#extension-marketplace)
- [vsce Documentation](https://github.com/microsoft/vscode-vsce)

### Community
- [VS Code Extension Samples](https://github.com/microsoft/vscode-extension-samples)
- [VS Code API Reference](https://code.visualstudio.com/api/references/vscode-api)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/visual-studio-code+extension)

---

## 🎯 Quick Command Reference

```powershell
# Install vsce
npm install -g @vscode/vsce

# Package extension
vsce package

# Test package locally
code --install-extension chat-security-filter-0.1.0.vsix

# Login to publisher account
vsce login your-publisher-name

# Publish
vsce publish

# Publish with version bump
vsce publish patch   # 0.1.0 → 0.1.1
vsce publish minor   # 0.1.0 → 0.2.0
vsce publish major   # 0.1.0 → 1.0.0

# Show package info
vsce show your-publisher-name.chat-security-filter

# Unpublish (within 48 hours)
vsce unpublish your-publisher-name.chat-security-filter
```

---

## ✅ Next Steps

### For First-Time Publishers

1. ✅ **Read this guide** completely
2. ✅ **Complete checklist** above
3. ✅ **Package locally**: `vsce package`
4. ✅ **Test thoroughly**: Install and test .vsix
5. ✅ **Create accounts**: Azure DevOps, Marketplace
6. ✅ **Get PAT**: With "Marketplace > Manage" scope
7. ✅ **Publish**: `vsce publish`
8. ✅ **Verify**: Check marketplace page
9. ✅ **Celebrate!** 🎉

### For Updates

1. Make changes
2. Test locally (F5)
3. Update version in package.json
4. Compile: `npm run compile`
5. Publish: `vsce publish minor`

---

**🎉 You're ready to publish!** Good luck with your extension!

*Last Updated: March 18, 2026*
