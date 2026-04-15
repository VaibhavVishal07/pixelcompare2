# PixelCompare - Installation & Setup Guide

## 📦 What's Included

Complete production-ready codebase with all features implemented:

- ✅ Pixel-perfect diff comparison
- ✅ Smart issue detection
- ✅ Three visualization modes
- ✅ Accuracy scoring
- ✅ Clean, professional UI
- ✅ Full TypeScript support
- ✅ Responsive design

## 🚀 Quick Start (3 Steps)

```bash
# 1. Extract and navigate
tar -xzf pixelcompare.tar.gz
cd pixelcompare

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open **http://localhost:3000** in your browser.

## 📋 Detailed Installation

### Prerequisites

Before starting, ensure you have:

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **npm 9+** - Comes with Node.js
- Modern web browser

Verify installation:
```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be v9.0.0 or higher
```

### Step-by-Step Setup

#### 1. Extract the Archive

```bash
# Extract the tar.gz file
tar -xzf pixelcompare.tar.gz

# Navigate into the project
cd pixelcompare

# Check project structure
ls -la
```

You should see:
```
app/
components/
lib/
pages/
package.json
README.md
...
```

#### 2. Install Dependencies

```bash
npm install
```

This installs:
- next@14 - Next.js framework
- react@18 - React library
- typescript - Type safety
- tailwindcss - Styling
- pixelmatch - Diff engine
- pngjs - Image processing
- All type definitions

**Expected output:**
```
added 43 packages, and audited 44 packages in 15s
```

#### 3. Start Development Server

```bash
npm run dev
```

**Expected output:**
```
> pixelcompare@1.0.0 dev
> next dev

  ▲ Next.js 14.2.35
  - Local:        http://localhost:3000
  - Network:      http://192.168.x.x:3000

 ✓ Ready in 2.5s
```

#### 4. Open in Browser

Navigate to: **http://localhost:3000**

You should see the PixelCompare interface with:
- Header with app name
- Two upload boxes (Design + Screenshot)
- Info cards explaining features

## ✅ Verification Checklist

Test these features to ensure everything works:

- [ ] Page loads successfully
- [ ] No console errors
- [ ] Can click upload boxes
- [ ] Can drag & drop images
- [ ] Upload shows preview
- [ ] Compare button activates with both images
- [ ] Comparison produces results
- [ ] Can toggle between visualization modes
- [ ] Issues list displays correctly
- [ ] Can start new comparison

## 🎯 First Comparison

1. **Get Test Images**
   - Option A: Use two similar screenshots
   - Option B: Export design from Figma + take screenshot
   - Option C: Use the same image twice (0% diff test)

2. **Upload Images**
   - Drag & drop OR click to select
   - Left panel: Design mockup
   - Right panel: Implementation screenshot

3. **Run Comparison**
   - Click "Compare Images" button
   - Wait 1-3 seconds for processing

4. **Review Results**
   - **Score Card**: Shows pixel accuracy (95%+ is excellent)
   - **Diff Viewer**: Click modes to see different views
   - **Issues Panel**: Lists detected problems

## 🔧 Configuration Options

### Change Port

Default is 3000. To use different port:

```bash
PORT=3001 npm run dev
```

### Adjust Image Size Limit

Edit `pages/api/compare.ts`:

```typescript
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '20mb', // Default is 10mb
    },
  },
};
```

### Adjust Diff Sensitivity

Edit `lib/diffEngine.ts`:

```typescript
threshold: 0.05,  // Lower = more sensitive (range: 0.0-1.0)
```

## 🏗️ Production Build

### Build the Application

```bash
npm run build
```

Expected output:
```
✓ Compiled successfully
Route (app)                Size     First Load JS
┌ ○ /                      4.16 kB  91.4 kB
...
```

### Start Production Server

```bash
npm start
```

The optimized production build will run on port 3000.

## 🐛 Common Issues & Solutions

### Issue: npm install fails

**Error:** `EACCES: permission denied`

**Solution:**
```bash
sudo npm install --unsafe-perm=true --allow-root
```

Or fix npm permissions:
```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

### Issue: Port 3000 already in use

**Error:** `Error: listen EADDRINUSE: address already in use :::3000`

**Solution:**
```bash
# Option 1: Use different port
PORT=3001 npm run dev

# Option 2: Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Option 2: Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: TypeScript errors on start

**Error:** Various TS errors

**Solution:**
```bash
# Delete cache and rebuild
rm -rf .next node_modules
npm install
npm run dev
```

### Issue: Tailwind styles not applying

**Solution:**
```bash
# Rebuild Tailwind
npm run build
npm run dev
```

### Issue: Image upload not responding

**Check:**
1. File size < 10MB
2. File format is PNG, JPG, or WebP
3. Browser console for JavaScript errors
4. Try with a different image

**Debug:**
Open browser console (F12) and check for errors.

### Issue: Comparison taking too long

**Possible causes:**
- Very large images (>4000px)
- Slow system

**Solutions:**
- Resize images before upload
- Use PNG format (faster than JPG)
- Check system resources

## 📚 Project Structure Reference

```
pixelcompare/
│
├── app/                      # Next.js App Router
│   ├── page.tsx             # Main page (UI state & logic)
│   ├── layout.tsx           # Root layout wrapper
│   └── globals.css          # Global styles + Tailwind
│
├── components/              # React Components
│   ├── UploadBox.tsx       # Drag & drop upload widget
│   ├── DiffViewer.tsx      # 3-mode visualization
│   ├── ScoreCard.tsx       # Accuracy display
│   └── ResultPanel.tsx     # Issues list
│
├── lib/                     # Core Logic
│   ├── imageUtils.ts       # Normalization, resizing
│   ├── diffEngine.ts       # Pixelmatch wrapper
│   └── analysisEngine.ts   # Heuristic detection
│
├── pages/api/              # API Routes
│   └── compare.ts          # Main comparison endpoint
│
├── public/                 # Static Assets
│
├── Documentation
│   ├── README.md           # Overview
│   ├── QUICKSTART.md       # Usage guide
│   └── ARCHITECTURE.md     # Technical details
│
└── Config Files
    ├── package.json        # Dependencies
    ├── tsconfig.json       # TypeScript
    ├── tailwind.config.js  # Tailwind
    ├── postcss.config.js   # PostCSS
    └── next.config.js      # Next.js
```

## 🎨 Customization Guide

### Change Brand Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  accent: {
    red: '#FF3B30',    // Diff highlights
    green: '#34C759',  // Success indicators
    blue: '#007AFF',   // Primary actions
    yellow: '#FFCC00', // Warnings
  },
}
```

### Change Typography

Edit `tailwind.config.js`:

```javascript
fontFamily: {
  mono: ['JetBrains Mono', 'Consolas', 'Monaco', 'monospace'],
  sans: ['DM Sans', 'system-ui', 'sans-serif'],
}
```

Add font import in `app/globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

Follow prompts to complete deployment.

### Deploy to Netlify

```bash
# Build
npm run build

# Deploy via Netlify CLI or drag & drop to Netlify
```

Settings:
- Build command: `npm run build`
- Publish directory: `.next`
- Node version: 18

### Deploy to Other Platforms

Compatible with:
- AWS Amplify
- Google Cloud Run
- Digital Ocean App Platform
- Railway
- Render

All require:
- Node.js 18+
- Build: `npm run build`
- Start: `npm start`

## 📊 Performance Tips

1. **Optimize Images Before Upload**
   - Resize to actual size needed
   - Use PNG for designs (lossless)
   - Compress with tools like TinyPNG

2. **System Resources**
   - Close unnecessary applications
   - Ensure adequate RAM (4GB+ recommended)

3. **Browser**
   - Use Chrome/Edge for best performance
   - Keep browser updated

## 🔒 Security Notes

- Images are processed server-side
- No images are stored permanently
- All processing is ephemeral
- Add rate limiting for production use

## 📞 Getting Help

1. **Check Documentation**
   - README.md - Overview
   - QUICKSTART.md - Basic usage
   - ARCHITECTURE.md - Technical deep dive

2. **Console Errors**
   - Open browser console (F12)
   - Check for error messages
   - Note the error type

3. **Verify Setup**
   - Run `npm install` again
   - Clear cache: `rm -rf .next`
   - Restart dev server

## ✨ What Works Out of the Box

✅ Complete pixel diff engine
✅ Image normalization (auto-resize)
✅ Three visualization modes
✅ Smart issue detection
✅ Accurate scoring system
✅ Responsive UI
✅ TypeScript type safety
✅ Production-ready build
✅ Clean architecture
✅ Extensible codebase

## 🎯 Next Steps

After installation:

1. **Read QUICKSTART.md** for usage tips
2. **Try a comparison** with test images
3. **Read ARCHITECTURE.md** to understand internals
4. **Customize** colors/fonts to your brand
5. **Deploy** to production

## 🎉 You're All Set!

Your PixelCompare installation is complete. Start the dev server and begin comparing designs!

```bash
npm run dev
# Open http://localhost:3000
```

---

**Need more help?** Check ARCHITECTURE.md for technical details and extension points.
