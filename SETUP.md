# PixelCompare - Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The application will start at [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
npm run build
npm start
```

## Verification

After starting the dev server, you should see:

```
▲ Next.js 14.x.x
- Local:        http://localhost:3000
- Ready in Xms
```

## Testing the Application

1. Open http://localhost:3000
2. Upload two sample images (design and screenshot)
3. Click "Compare Images"
4. Review the results with diff visualization

## Project Files Overview

### Core Application
- `app/page.tsx` - Main application UI
- `app/layout.tsx` - Root layout
- `app/globals.css` - Global styles

### Components
- `components/UploadBox.tsx` - Image upload with drag & drop
- `components/DiffViewer.tsx` - Multi-mode diff visualization
- `components/ScoreCard.tsx` - Accuracy score display
- `components/ResultPanel.tsx` - Issues list

### Core Logic
- `lib/imageUtils.ts` - Image normalization and processing
- `lib/diffEngine.ts` - Pixel diff comparison using pixelmatch
- `lib/analysisEngine.ts` - Heuristic issue detection

### API
- `pages/api/compare.ts` - Comparison API endpoint

## Dependencies

### Production
- **next**: React framework
- **react** & **react-dom**: UI library
- **pixelmatch**: Pixel-level image comparison
- **pngjs**: PNG image processing
- **typescript**: Type safety

### Development
- **tailwindcss**: Utility-first CSS
- **@types/***: TypeScript definitions

## Configuration Files

- `next.config.js` - Next.js configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration
- `postcss.config.js` - PostCSS configuration

## Architecture Highlights

### Clean Separation of Concerns
```
┌─────────────────┐
│   UI Layer      │  React components
├─────────────────┤
│  API Layer      │  Next.js API routes
├─────────────────┤
│ Business Logic  │  lib/ modules
└─────────────────┘
```

### Image Processing Pipeline
1. **Upload** → Base64 encoding
2. **Normalize** → Resize, align, center
3. **Compare** → Pixelmatch algorithm
4. **Analyze** → Heuristic issue detection
5. **Visualize** → Diff modes + overlay

## Performance Considerations

- Images processed server-side (prevents browser memory issues)
- Async operations prevent UI blocking
- Optimized pixelmatch configuration
- Efficient PNG encoding/decoding

## Next Steps

1. Try comparing design files with screenshots
2. Explore the three view modes
3. Review detected issues
4. Consider extending with custom analysis rules

## Troubleshooting

**Port 3000 already in use:**
```bash
PORT=3001 npm run dev
```

**TypeScript errors:**
```bash
npm run build
```

**Module not found:**
```bash
rm -rf node_modules package-lock.json
npm install
```

## Need Help?

- Check README.md for detailed documentation
- Review code comments in lib/ modules
- Inspect API responses in browser DevTools
