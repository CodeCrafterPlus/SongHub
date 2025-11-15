# Custom Fonts Directory

## How to Add Custom Fonts

### Step 1: Download Fonts
1. Visit [Google Fonts](https://fonts.google.com)
2. Select your desired fonts (e.g., Inter, Poppins, Roboto, Montserrat)
3. Click "Download" to get the font files
4. Extract the ZIP file

### Step 2: Add Font Files
1. Navigate to the extracted folder
2. Find the `static` folder inside
3. Copy the TTF (TrueType Font) files you need
4. Paste them into this `assets/fonts/` directory

### Step 3: Link Fonts
After adding font files, run:
```bash
npx react-native-asset
```

### Step 4: Update Font Constants
1. Open `src/constants/fonts.ts`
2. Update the font family names to match your font file names
3. Example: If you added `Inter-Regular.ttf`, use `'Inter-Regular'` in the constants

### Step 5: Rebuild the App
```bash
# For Android
npm run android

# For iOS
cd ios && pod install && cd ..
npm run ios
```

## Recommended Fonts for Music Apps
- **Inter** - Modern, clean, highly readable
- **Poppins** - Friendly, rounded, great for headings
- **Montserrat** - Elegant, versatile
- **Roboto** - Clean, professional
- **Nunito** - Rounded, friendly

## Font File Naming
Font files should be named clearly:
- `FontName-Regular.ttf`
- `FontName-Bold.ttf`
- `FontName-Light.ttf`
- `FontName-Medium.ttf`

The font family name in your code should match the filename (without .ttf extension).

