# PixelCompare

A production-ready design QA tool that compares design mockups with implementation screenshots at the pixel level.

## Features

- **Pixel-Perfect Comparison**: Uses pixelmatch algorithm to detect pixel-level differences
- **Smart Image Normalization**: Automatically resizes and aligns images for accurate comparison
- **Issue Detection**: Heuristic analysis to identify:
  - Spacing mismatches
  - Alignment issues
  - Color differences
  - Size discrepancies
- **Visual Diff Modes**:
  - Original view
  - Diff highlights (red overlay)
  - Blended overlay
- **Accuracy Scoring**: Percentage-based pixel accuracy score with visual feedback

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS

### Backend
- Next.js API Routes
- Node.js

### Libraries
- **pixelmatch**: Pixel-level image comparison
- **pngjs**: PNG image processing
- HTML Canvas API for visualization

## Project Structure

```
pixelcompare/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── UploadBox.tsx       # Drag-and-drop image upload
│   ├── DiffViewer.tsx      # Multi-mode diff visualization
│   ├── ScoreCard.tsx       # Accuracy score display
│   └── ResultPanel.tsx     # Issues list
├── lib/
│   ├── imageUtils.ts       # Image normalization utilities
│   ├── diffEngine.ts       # Pixel diff comparison
│   └── analysisEngine.ts   # Issue detection heuristics
├── pages/
│   └── api/
│       └── compare.ts      # Comparison API endpoint
└── public/                 # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd pixelcompare
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Usage

1. **Upload Design Image**: Drag and drop or click to upload your design mockup (Figma export, PNG/JPG)
2. **Upload Screenshot**: Upload a screenshot of the implemented UI
3. **Compare**: Click the "Compare Images" button
4. **Review Results**:
   - View the pixel accuracy score
   - Toggle between Original, Diff, and Overlay modes
   - Review detected issues with severity levels

## How It Works

### Image Normalization
Images are normalized before comparison:
- Resized to match dimensions (uses the larger of the two)
- Maintains aspect ratio
- Centers content with transparent background
- Ensures pixel-to-pixel alignment

### Diff Engine
Uses the pixelmatch algorithm with optimized settings:
- Threshold: 0.1 (sensitivity)
- Anti-aliasing detection: Disabled
- Diff color: Red (#FF3B30)
- Returns mismatch pixel count and percentage

### Issue Analysis
Heuristic-based detection scans diff regions to identify:

- **Spacing Issues**: Horizontal/vertical strips indicating padding/margin mismatches
- **Alignment Issues**: Edge-aligned regions or shifted duplicate patterns
- **Size Issues**: Rectangular regions with significant size differences
- **Color Issues**: Overall color variation above threshold

Each issue includes:
- Type classification
- Descriptive message
- Severity level (low/medium/high)
- Optional region coordinates

## API Reference

### POST `/api/compare`

Compares two images and returns diff results.

**Request Body:**
```json
{
  "design": "data:image/png;base64,...",
  "screenshot": "data:image/png;base64,..."
}
```

**Response:**
```json
{
  "accuracy": 92.4,
  "mismatchPercentage": 7.6,
  "mismatchPixels": 15234,
  "totalPixels": 200000,
  "diffImage": "data:image/png;base64,...",
  "overlayImage": "data:image/png;base64,...",
  "issues": [
    {
      "type": "spacing",
      "message": "Vertical spacing mismatch detected (~6px difference)",
      "severity": "medium"
    }
  ]
}
```

## Future Enhancements

The codebase is designed with extensibility in mind. Planned features:

- **URL Input**: Auto-capture screenshots from live URLs
- **AI-Powered Analysis**: LLM-based issue interpretation and recommendations
- **Figma Plugin**: Direct integration with Figma for seamless workflow
- **Export Reports**: JSON export for CI/CD integration
- **Batch Comparison**: Compare multiple screens at once
- **Historical Tracking**: Track accuracy over time

## Performance Notes

- Handles large images efficiently (tested up to 4K resolution)
- Async processing prevents UI blocking
- Images are processed server-side to avoid browser memory issues
- Diff calculations are optimized with pixelmatch's native implementation

## Troubleshooting

### "Comparison failed" error
- Ensure both images are valid PNG/JPG files
- Check that images aren't corrupted
- Try smaller image sizes if memory issues occur

### Slow comparison
- Large images (>2000px) may take 5-10 seconds
- Consider pre-resizing images to 1920px max width

### Inaccurate results
- Ensure design export matches screenshot resolution
- Check for anti-aliasing differences
- Verify color profiles match (sRGB recommended)

## License

MIT
