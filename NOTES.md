# Post Explorer - React Native Assessment

## Project Information

### React Native Version
- **Expo SDK:** 54.0.0
- **React Native:** ~0.76.5
- **React:** 18.3.1

### Additional Libraries Installed

**Core Dependencies:**
- `@react-native-async-storage/async-storage` - For search term persistence
- `expo-router` - File-based routing navigation
- `react-native-safe-area-context` - Safe area handling (replaces deprecated SafeAreaView)
- `expo-linear-gradient` - Gradient backgrounds
- `@expo-google-fonts/poppins` - Custom typography
- `expo-font` - Font loading

**Expo Packages:**
- `expo-status-bar` - Status bar management
- `expo-constants` - Access to system constants

### Bonus Features Implemented

✨ **UI/UX Enhancements:**
- **Animated Gradient Background** - Smooth 6-second looping animation from white → light indigo → soft purple
- **Premium Typography** - Poppins font family (Regular, SemiBold, Bold)
- **Interactive Animations** - Spring-based tap animations on post cards with scale effect
- **Skeleton Loading UI** - Animated skeleton screens instead of basic spinners
- **Glassy UI Design** - Semi-transparent elements with frosted glass effect
- **Edge-to-Edge Design** - Full-screen gradient including status bar area

✨ **Code Quality:**
- **Clean Architecture** - Organized folder structure (components, screens, hooks, utils, services)
- **Reusable Components** - AnimatedBackground, SkeletonPost, PostCard
- **Custom Hooks** - usePosts for data fetching
- **Error Handling** - Comprehensive try-catch blocks with detailed logging

✨ **User Experience:**
- **Pull-to-Refresh** - Swipe down to reload posts
- **Search Persistence** - Automatically saves and restores search queries using AsyncStorage
- **Smooth Navigation** - Clean post details view with no headers
- **Console Logging** - Detailed debug logs for AsyncStorage operations

### Project Structure
```
react-native-task-assessment/
├── app/                    # Expo Router pages
│   ├── _layout.tsx        # Root layout
│   ├── index.js           # Entry point
│   └── post/[id].js       # Dynamic post details route
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── AnimatedBackground.js
│   │   ├── PostCard.js
│   │   └── SkeletonPost.js
│   ├── screens/           # Screen components
│   │   ├── HomeScreen.js
│   │   └── PostDetailsScreen.js
│   ├── hooks/             # Custom React hooks
│   │   └── usePosts.js
│   ├── services/          # API services
│   │   └── api.js
│   └── utils/             # Utility functions
│       └── storage.js
└── package.json
```

### How to Run
1. Install dependencies: `npm install`
2. Start Expo: `npx expo start`
3. Scan QR code with Expo Go app or press `a` for Android, `i` for iOS

### API Used
- **Endpoint:** https://jsonplaceholder.typicode.com/posts
- **Method:** GET
- **Response:** Array of 100 posts with id, title, body, userId
