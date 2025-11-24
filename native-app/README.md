# OpenResume Native (Expo)

This Expo Router app mirrors the web builder for mobile. It reuses the existing Redux slices from `src/app/lib/redux` and persists state locally with AsyncStorage.

## Getting started
1. Install dependencies inside `native-app`:
   ```bash
   cd native-app
   npm install
   ```
2. Start a dev server:
   ```bash
   npm run start
   ```
3. Update `EXPO_PUBLIC_API_URL` to point to the web backend (defaults to `http://localhost:3000`).

## Screens
- `/` home hub with quick navigation.
- `/resume-builder` mobile-friendly builder with form + preview + PDF request action.
- `/resume-import` placeholder wired for document pickers.
- `/resume-parser` placeholder for future parsing UX.

## PDF backend
The Expo app posts resume + settings JSON to the Next.js API route at `/api/pdf`. The API renders the existing `ResumePDF` component server-side via `@react-pdf/renderer` and returns a binary PDF response.
