# PixelCompare - Architecture Documentation

## 🏗️ System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend (React)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  UploadBox   │  │  DiffViewer  │  │  ResultPanel │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                           │                                  │
│                    ┌──────▼──────┐                          │
│                    │  page.tsx   │                          │
│                    └──────┬──────┘                          │
└───────────────────────────┼──────────────────────────────────┘
                            │ HTTP POST
                            │
┌───────────────────────────▼──────────────────────────────────┐
│                    API Layer (Next.js)                       │
│                  /pages/api/compare.ts                       │
│                           │                                  │
│         ┌─────────────────┼─────────────────┐               │
│         │                 │                 │               │
│    ┌────▼────┐      ┌─────▼──────┐   ┌─────▼─────┐        │
│    │ Image   │      │    Diff    │   │ Analysis  │        │
│    │ Utils   │      │  Engine    │   │  Engine   │        │
│    └─────────┘      └────────────┘   └───────────┘        │
│         │                 │                 │               │
│         └─────────────────┴─────────────────┘               │
│                           │                                  │
│                    Response (JSON)                           │
└──────────────────────────────────────────────────────────────┘
```

## 📦 Module Breakdown

### 1. Image Utils (`lib/imageUtils.ts`)

**Purpose**: Pure image processing utilities

**Key Functions:**

```typescript
loadPNG(buffer: Buffer): Promise<PNG>
// Loads PNG from buffer using pngjs

normalizeDimensions(design: Buffer, screenshot: Buffer): NormalizedImages
// - Finds max dimensions from both images
// - Resizes while maintaining aspect ratio
// - Centers images with transparent background
// - Returns normalized image data

createOverlay(design: Buffer, screenshot: Buffer, alpha: number): Buffer
// - Blends two images at specified opacity
// - Used for overlay visualization mode
```

**Algorithm Details:**

Normalization Process:
1. Parse both PNGs
2. Calculate target dimensions (max width/height)
3. Calculate scale factor (maintain aspect ratio)
4. Create new canvas with target size
5. Fill with transparency
6. Resize and center-align each image
7. Return normalized buffers

### 2. Diff Engine (`lib/diffEngine.ts`)

**Purpose**: Pixel-level comparison using pixelmatch

**Key Functions:**

```typescript
runPixelDiff(design: Buffer, screenshot: Buffer, width, height): DiffResult
// - Runs pixelmatch comparison
// - Generates diff visualization
// - Calculates mismatch statistics
// - Returns accuracy score

extractDiffRegions(diffBuffer: Buffer, width, height): DiffRegion[]
// - Identifies contiguous diff pixel regions
// - Uses flood-fill algorithm
// - Filters out noise (<10 pixels)
// - Returns sorted regions by size
```

**Algorithm: Flood Fill Region Detection**

```
1. Scan every pixel in diff image
2. When red pixel (diff marker) found:
   a. Initialize region boundary
   b. Add pixel to queue
   c. Process queue (4-connected):
      - Mark as visited
      - Expand bounds
      - Add neighbors to queue
   d. Return region metadata
3. Filter small regions (noise)
4. Sort by pixel count (largest first)
```

**Pixelmatch Configuration:**
- Threshold: 0.1 (sensitivity)
- Anti-aliasing: false (more precise)
- Diff color: Red (#FF3B30)
- Diff mask: false (show full images)

### 3. Analysis Engine (`lib/analysisEngine.ts`)

**Purpose**: Heuristic-based issue detection

**Detection Algorithms:**

#### Spacing Issues
```
For each region:
  aspectRatio = width / height
  
  IF aspectRatio > 5 AND height < 50:
    → Horizontal strip = vertical spacing issue
    estimatedGap = height / 2
    severity = estimatedGap > 10 ? high : medium
  
  IF aspectRatio < 0.2 AND width < 50:
    → Vertical strip = horizontal spacing issue
    estimatedGap = width / 2
    severity = estimatedGap > 10 ? high : medium
  
  IF pixelCount > 10% of total:
    → Large area = major layout spacing
    severity = high
```

#### Alignment Issues
```
For each region:
  IF x < 5% of width:
    → Left edge alignment issue
  
  IF x + width > 95% of width:
    → Right edge alignment issue
  
  IF y < 5% of height:
    → Top edge alignment issue
  
  IF y + height > 95% of height:
    → Bottom edge alignment issue

For pairs of regions:
  IF similar size AND similar shape:
    offsetX = abs(r1.x - r2.x)
    offsetY = abs(r1.y - r2.y)
    
    IF offsetX > 5 OR offsetY > 5:
      → Element shifted
      severity = offset > 20 ? high : medium
```

#### Size Issues
```
For each region:
  aspectRatio = width / height
  isRectangular = 0.5 < aspectRatio < 2
  isLarge = pixelCount > 1000
  
  IF isRectangular AND isLarge:
    → Element size mismatch
    severity = pixelCount > 5000 ? high : medium
```

#### Color Issues
```
IF 5% < mismatchPercentage < 20%:
  → Color variations detected
  severity = medium
```

### 4. API Route (`pages/api/compare.ts`)

**Purpose**: Orchestration layer

**Flow:**
```
1. Validate request (POST, both images present)
2. Convert base64 to buffers
3. Normalize dimensions → imageUtils
4. Run pixel diff → diffEngine
5. Analyze issues → analysisEngine
6. Create overlay → imageUtils
7. Convert buffers to data URLs
8. Return JSON response
```

**Error Handling:**
- 400: Missing images
- 500: Processing errors
- Detailed error messages in response

**Performance:**
- Body size limit: 10MB
- Async processing
- Efficient buffer handling

## 🎨 Frontend Components

### Component Hierarchy
```
page.tsx (Main Container)
├── UploadBox × 2
├── Compare Button
└── Results (conditional)
    ├── ScoreCard
    ├── DiffViewer
    └── ResultPanel
```

### State Management

```typescript
// Main page state
const [designImage, setDesignImage] = useState<string | null>(null);
const [screenshotImage, setScreenshotImage] = useState<string | null>(null);
const [isComparing, setIsComparing] = useState(false);
const [result, setResult] = useState<ComparisonResult | null>(null);
const [error, setError] = useState<string | null>(null);

// DiffViewer state
const [mode, setMode] = useState<'original' | 'diff' | 'overlay'>('diff');
```

### Data Flow

```
User Upload → FileReader API → base64 string → State
                                                  ↓
User Click Compare → fetch(/api/compare) → Processing
                                              ↓
API Response → Update result state → Render components
```

## 🔌 Extension Points

### 1. URL Screenshot Feature
**Implementation Point**: `lib/screenshotUtils.ts` (new file)

```typescript
async function captureScreenshot(url: string): Promise<Buffer> {
  // Use puppeteer or playwright
  // Return screenshot buffer
}
```

**Integration**: Add to API route before normalization

### 2. AI Analysis Feature
**Implementation Point**: `lib/aiAnalysis.ts` (new file)

```typescript
async function runAIAnalysis(
  diffData: Buffer,
  issues: Issue[]
): Promise<AIInsight[]> {
  // Call AI API with diff visualization
  // Return enhanced insights
}
```

**Integration**: Call after heuristic analysis

### 3. Figma Plugin
**Implementation Point**: `figma-plugin/` (new directory)

```typescript
// Send design directly from Figma
// Auto-fetch screenshot from dev URL
// Show results in Figma panel
```

### 4. Export Reports
**Implementation Point**: `lib/reportGenerator.ts` (new file)

```typescript
function generateJSONReport(result: ComparisonResult): string;
function generatePDFReport(result: ComparisonResult): Buffer;
```

**Integration**: Add export buttons in ResultPanel

### 5. Batch Processing
**Implementation Point**: `pages/api/batch-compare.ts` (new file)

```typescript
async function processBatch(
  comparisons: Array<{design: string, screenshot: string}>
): Promise<ComparisonResult[]>
```

## 🎯 Performance Considerations

### Current Optimizations:
1. **Async Processing**: Non-blocking image operations
2. **Efficient Algorithms**: O(n) flood-fill with visited set
3. **Buffer Reuse**: Minimize memory allocations
4. **Client-Side State**: Reduce server load

### Scalability Improvements:
1. **Worker Threads**: Offload CPU-intensive tasks
2. **Image Caching**: Cache normalized images
3. **Lazy Loading**: Load results progressively
4. **WebAssembly**: Port critical algorithms to WASM

## 🧪 Testing Strategy

### Unit Tests (Recommended)
```
lib/imageUtils.test.ts
lib/diffEngine.test.ts
lib/analysisEngine.test.ts
```

### Integration Tests
```
pages/api/compare.test.ts
```

### E2E Tests
```
tests/e2e/comparison-flow.test.ts
```

### Test Cases:
1. Perfect match (0% diff)
2. Slight spacing differences
3. Color variations
4. Size mismatches
5. Complete mismatches
6. Edge cases (transparent backgrounds, different sizes)

## 📊 Metrics & Monitoring

### Key Metrics to Track:
- Average comparison time
- Success/error rate
- Image size distribution
- Issue type frequency
- Accuracy score distribution

### Logging Points:
```typescript
// In API route
console.log('Comparison started', { width, height });
console.log('Diff completed', { mismatchPercentage });
console.log('Issues detected', { count: issues.length });
```

## 🔐 Security Considerations

1. **Input Validation**: Check file types and sizes
2. **Sanitization**: Validate base64 strings
3. **Rate Limiting**: Prevent abuse (future)
4. **CORS**: Configure for production domain

## 📝 Code Style & Standards

- **TypeScript**: Strict mode enabled
- **Naming**: camelCase for functions, PascalCase for components
- **Comments**: Document complex algorithms
- **Error Handling**: Always use try-catch in async functions
- **Types**: Export all interfaces

---

This architecture supports production use while remaining extensible for future enhancements.
