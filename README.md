# 🎵 SongHub - Music Discovery & Download App

A modern, cross-platform React Native application built with TypeScript for discovering and downloading music. This project demonstrates proficiency in React Native development, TypeScript, navigation, file system operations, and UI/UX design.

## 📱 Overview

SongHub is a fully-featured mobile application that allows users to browse a curated collection of Tamil songs, view detailed information, and download tracks directly to their device. The app features a beautiful, modern UI with smooth animations, custom fonts, and a responsive design that works seamlessly on both iOS and Android platforms.

## ✨ Key Features

### Core Functionality
- **Welcome Screen**: Animated onboarding experience with gradient backgrounds
- **Song Discovery**: Browse through a collection of Tamil songs with beautiful card-based UI
- **Song Details**: View comprehensive information including album art, artist, album, and duration
- **Native Downloads**: Download songs directly to device storage with progress tracking
- **Download Management**: Automatic duplicate detection and download status indicators

### User Experience
- **Custom Toast Notifications**: Beautiful, animated success messages for download completion
- **Real-time Progress**: Visual progress bar showing download percentage
- **Smooth Animations**: Fade-in and slide animations for enhanced user experience
- **Custom Fonts**: DM Sans font family integrated throughout the app
- **Responsive Design**: Adapts to different screen sizes and device orientations
- **Safe Area Support**: Proper handling of notches and home indicators on modern devices

### Technical Excellence
- **TypeScript**: Fully typed codebase for type safety and better developer experience
- **Modular Architecture**: Clean separation of concerns with organized folder structure
- **Constants Management**: Centralized theme, fonts, and app constants
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Platform-Specific Optimizations**: iOS and Android specific styling and behavior

## 🏗️ Architecture & Design Decisions

### Folder Structure
```
src/
├── components/
│   ├── common/          # Shared/reusable components (Toast)
│   ├── song/            # Feature-specific components (SongItem)
│   └── index.ts         # Barrel exports
├── screens/             # Screen components
│   ├── WelcomeScreen.tsx
│   ├── SongListScreen.tsx
│   ├── SongDetailsScreen.tsx
│   └── index.ts
├── navigation/          # Navigation configuration
│   ├── types.ts         # TypeScript navigation types
│   └── index.ts
├── services/            # Business logic layer
│   ├── songService.ts   # Data fetching service
│   └── index.ts
├── constants/           # App-wide constants
│   ├── theme.ts         # Colors, spacing, typography
│   ├── fonts.ts         # Font definitions
│   ├── app.ts           # App config & strings
│   └── index.ts
├── types/               # TypeScript type definitions
│   └── index.ts
├── utils/               # Utility functions
└── hooks/               # Custom React hooks
```

### Design Patterns
- **Component-Based Architecture**: Reusable, modular components
- **Service Layer Pattern**: Separation of business logic from UI
- **Constants Centralization**: Single source of truth for styling and configuration
- **Barrel Exports**: Clean import statements using index files
- **Type Safety**: Comprehensive TypeScript interfaces and types

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 20
- **React Native CLI** (install globally: `npm install -g react-native-cli`)
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)
- **Java Development Kit (JDK)** 17 or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SongHub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install iOS dependencies** (macOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Link assets** (fonts, etc.)
   ```bash
   npx react-native-asset
   ```

### Running the Application

#### Android
```bash
# Start Metro bundler
npm start

# In a new terminal, run Android
npm run android
```

#### iOS (macOS only)
```bash
# Start Metro bundler
npm start

# In a new terminal, run iOS
npm run ios
```

## 🛠️ Technologies & Libraries

### Core
- **React Native** 0.82.1 - Mobile framework
- **TypeScript** 5.8.3 - Type-safe JavaScript
- **React** 19.1.1 - UI library

### Navigation & Routing
- **@react-navigation/native** ^6.1.9 - Navigation library
- **@react-navigation/native-stack** ^6.9.17 - Stack navigator
- **react-native-screens** ^4.18.0 - Native screen components
- **react-native-safe-area-context** ^5.5.2 - Safe area handling

### File System & Permissions
- **react-native-fs** ^2.20.0 - Native file system operations
- **react-native-permissions** ^4.1.5 - Runtime permissions handling

### UI & Styling
- **react-native-linear-gradient** ^2.8.3 - Gradient backgrounds
- **Custom Fonts** - DM Sans font family

## 📋 Features Implementation

### 1. Welcome Screen
- Animated fade-in and slide-up effects
- Gradient background with multiple color stops
- Custom font integration
- Platform-specific button sizing
- Safe area insets support

### 2. Song List Screen
- FlatList for efficient rendering
- Loading and error states
- Card-based UI with shadows and rounded corners
- Real-time song count display
- Pull-to-refresh ready architecture

### 3. Song Details Screen
- Large album art display
- Comprehensive song information
- Reusable download component
- Scrollable content with proper spacing

### 4. Download Functionality
- **Progress Tracking**: Real-time download progress with percentage
- **Visual Feedback**: Animated progress bar during download
- **Status Management**: Shows "Downloaded" state after completion
- **Duplicate Detection**: Prevents re-downloading existing files
- **Error Handling**: User-friendly error messages
- **Platform-Specific Paths**:
  - Android: `/Download/<filename>.mp3`
  - iOS: `Documents/<filename>.mp3`

### 5. Toast Notifications
- Custom animated toast component
- Slide-up animation from bottom
- Auto-dismiss after 3 seconds
- Success, error, and info variants
- Gradient backgrounds with icons

## 🎨 Design System

### Color Palette
- **Primary**: `#667eea` (Purple)
- **Gradient**: Purple to pink gradient (`#667eea` → `#764ba2` → `#f093fb`)
- **Success**: `#4CAF50` (Green)
- **Text**: Dark gray (`#1a1a1a`) and light gray (`#8e8e93`)

### Typography
- **Font Family**: DM Sans (Light, Regular, Medium, SemiBold, Bold)
- **Sizes**: Responsive sizing from 12px to 48px
- **Letter Spacing**: Optimized for readability

### Spacing System
- Consistent spacing scale (4px, 8px, 12px, 16px, 20px, 24px, 32px, 48px, 64px)
- Platform-specific adjustments for iOS and Android

## 🔧 Configuration

### Android Permissions
Configured in `android/app/src/main/AndroidManifest.xml`:
- `INTERNET` - Network access
- `READ_EXTERNAL_STORAGE` - Read downloaded files
- `WRITE_EXTERNAL_STORAGE` - Save downloaded songs
- `requestLegacyExternalStorage` - Android 10+ compatibility

### Song Data Source
The app supports two data sources (configurable in `src/services/songService.ts`):
1. **Local JSON** (default): `assets/songs.json`
2. **Remote API**: Set `USE_REMOTE_API = true` and configure `REMOTE_API_URL`

## 📱 Platform-Specific Features

### iOS
- Safe area insets for notch and home indicator
- Minimum touch target size (56px) per HIG guidelines
- Proper padding for status bar
- Document directory for downloads

### Android
- Legacy storage support for Android 10+
- Download directory integration
- Material Design inspired UI
- Proper permission handling

## 🧪 Code Quality

### TypeScript
- 100% TypeScript coverage
- Strict type checking enabled
- Comprehensive interface definitions
- Type-safe navigation

### Best Practices
- ✅ Functional components with Hooks
- ✅ Separation of concerns
- ✅ Reusable components
- ✅ Error boundaries and handling
- ✅ Clean code principles
- ✅ Consistent naming conventions
- ✅ Modular architecture

### Performance
- Efficient list rendering with FlatList
- Optimized image loading
- Native driver animations
- Minimal re-renders

## 📦 Project Structure Highlights

### Constants Management
All styling, colors, spacing, and app strings are centralized in the `constants` folder, making it easy to maintain and update the design system.

### Component Organization
- **Common Components**: Shared across the app (Toast)
- **Feature Components**: Specific to features (SongItem)
- **Barrel Exports**: Clean import statements

### Service Layer
Business logic is separated into services, making the codebase testable and maintainable.

## 🐛 Troubleshooting

### Common Issues

**Metro Bundler Cache**
```bash
npm start -- --reset-cache
```

**Android Build Issues**
```bash
cd android && ./gradlew clean && cd ..
```

**iOS Build Issues**
```bash
cd ios && rm -rf Pods && pod install && cd ..
```

**Font Not Loading**
```bash
npx react-native-asset
# Then rebuild the app
```

### Key Technical Achievements

- ✅ Custom font integration in React Native CLI
- ✅ Native file system operations with progress tracking
- ✅ Platform-specific optimizations
- ✅ Animated UI components
- ✅ Custom toast notification system
- ✅ Centralized constants management
- ✅ Type-safe navigation
- ✅ Responsive design implementation

## 📄 License

This project is created for educational and interview assessment purposes.

## 👤 Author

Developed as part of a technical assessment demonstrating React Native development skills.

---

**Built with ❤️ using React Native and TypeScript**
