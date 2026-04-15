# PixelCompare - Quick Start Guide

## 🚀 Installation & Setup

### 1. Navigate to project directory
```bash
cd pixelcompare
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```

### 4. Open in browser
Navigate to: **http://localhost:3000**

## 📖 Usage

### Basic Workflow:

1. **Upload Design Image** (left panel)
   - Click or drag & drop your Figma export
   - Supports PNG, JPG, WebP

2. **Upload Screenshot** (right panel)
   - Click or drag & drop your developed UI screenshot
   - Same formats supported

3. **Click "Compare Images"**
   - Processing takes 1-3 seconds depending on image size

4. **Review Results**
   - **Score Card**: See pixel accuracy percentage
   - **Diff Viewer**: Toggle between 3 visualization modes
   - **Issues List**: Review detected spacing/alignment/color/size issues

### Diff Viewer Modes:

- **Original**: View the design mockup
- **Diff Highlights**: See differences marked in red
- **Overlay**: Blended 50/50 view of both images

## 🏗️ Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🧪 Example Test Cases

Try comparing:
1. A Figma export with a screenshot of the same design
2. Two slightly different versions of a UI
3. Before/after screenshots of a redesign

## 📝 Tips for Best Results

✅ **DO:**
- Use PNG format for best quality
- Export designs at actual implementation size
- Take screenshots at 1x zoom (100%)
- Ensure both images show the same UI element

❌ **AVOID:**
- Comparing images with different backgrounds
- Using heavily compressed JPEGs
- Comparing at different screen sizes
- Including browser chrome in screenshots

## 🔧 Troubleshooting

**Issue**: "Module not found" errors
**Solution**: Run `npm install` again

**Issue**: Port 3000 already in use
**Solution**: Run on different port: `PORT=3001 npm run dev`

**Issue**: Image upload not working
**Solution**: Check file size (max 10MB) and format (PNG/JPG/WebP)

## 🎯 What Gets Analyzed

The tool detects:

1. **Spacing Issues**
   - Padding differences
   - Margin mismatches
   - Gap inconsistencies

2. **Alignment Issues**
   - Shifted elements
   - Edge alignment problems
   - Center alignment errors

3. **Color Differences**
   - Palette variations
   - Shade discrepancies

4. **Size Mismatches**
   - Width/height differences
   - Scale inconsistencies

## 📊 Understanding the Accuracy Score

- **95-100%**: Excellent - Near-perfect match
- **85-95%**: Good - Minor differences
- **70-85%**: Fair - Noticeable differences
- **<70%**: Needs Work - Major discrepancies

## 🔮 Future Features (Placeholders Ready)

The codebase includes hooks for:
- URL input (auto-screenshot)
- AI-powered analysis
- Figma plugin integration
- JSON export
- Batch comparison

## 💡 Pro Tips

1. **For best pixel accuracy**: Export designs and take screenshots at the same resolution
2. **To isolate issues**: Compare individual components, not full pages
3. **For spacing issues**: Look for red strips in diff mode
4. **For color issues**: Check the overlay mode for tint differences

## 📚 Tech Stack Reference

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Diff Engine**: pixelmatch library
- **Image Processing**: pngjs library

## 🤝 Need Help?

Check the README.md for:
- Full API documentation
- Architecture details
- Contribution guidelines
- Extension points

---

**Happy pixel hunting! 🔍**
