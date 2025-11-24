# React Native (Expo) Port Plan

This document outlines how to bring the existing OpenResume experience to React Native using Expo, Expo Router, NativeWind, and Expo UI, while keeping PDF generation workable through a small backend helper.

## Goals
- Reuse the existing page-based routing semantics in a mobile setting via Expo Router.
- Preserve Tailwind-style ergonomics using NativeWind.
- Lean on Expo UI primitives for form and layout where possible to reduce bespoke styling.
- Keep Redux slices for resume/settings state to minimize business-logic rewrites.
- Maintain PDF generation by offloading PDF rendering to a lightweight backend service compatible with the current React PDF usage.

## App structure
- **Routing:** Mirror the Next.js route structure under `app/` with Expo Router directories:
  - `/` → landing/onboarding screen.
  - `/resume-import` → import screen (swap drag-and-drop for DocumentPicker buttons).
  - `/resume-builder` → builder screen with form + preview.
  - `/resume-parser` → parser screen if needed on mobile.
- **Navigation shell:** Add a root layout that provides the Redux `Provider`, theme context, and shared UI chrome (header/actions). Use `app/_layout.tsx` to wrap routes.

## UI layer
- Replace DOM elements with React Native primitives (`View`, `Text`, `ScrollView`, `Pressable`, `TextInput`, `Switch`).
- Convert Tailwind class usage to NativeWind className props. Keep style tokens close to existing `globals.css` design decisions; create a `tailwind.config.js` entry for NativeWind if needed.
- Prefer Expo UI components for buttons, inputs, modals, and navigation bars to minimize custom styling and maintain accessibility.

## State management
- Port existing Redux slices from `src/app/lib/redux` into a shared package/module importable by both web and native. Ensure selectors/actions remain platform-agnostic (avoid browser APIs).
- Recreate hooks (`useAppDispatch`, `useAppSelector`) in the Expo app. Initialize the store in `app/_layout.tsx` and persist if desired using Expo `SecureStore`/`AsyncStorage`.

## PDF handling
- Keep using the current React PDF logic by delegating PDF rendering to a backend microservice:
  - Expose an API endpoint (e.g., `/api/pdf`) that accepts resume JSON and returns a rendered PDF using existing server-side PDF code.
  - Call the endpoint from the Expo app and stream/download the result. Use Expo`s `FileSystem` + `Sharing` to store/share the PDF client-side.
  - For previews on-device, consider returning a PNG/thumbnail alongside the PDF or using `react-native-pdf` to display the generated file.

## Data input & import
- Replace file dropzones with `expo-document-picker` or `expo-image-picker` for resume uploads.
- Offer clipboard/paste import as a secondary path using `expo-clipboard`.
- Validate imported data against existing schemas before updating Redux state.

## Theming & assets
- Map existing color palette and typography tokens into NativeWind theme config.
- Replace web-specific assets (favicons, SVG-only icons) with React Native-friendly assets (PNG/SVG via `react-native-svg`).

## Testing & quality
- Add Jest/React Native Testing Library coverage for key screens (builder form, PDF request flow, navigation guards).
- Use Expo EAS builds or `expo run` to validate iOS/Android parity.

## Incremental rollout
1. Establish the Expo project scaffold with Expo Router + NativeWind + Redux store wrapper.
2. Port resume builder form and preview with mocked PDF responses.
3. Implement backend PDF endpoint and wire it into the native app.
4. Polish navigation, theming, and import flows; add tests and QA on devices/emulators.

## Implementation status
- ✅ Expo Router scaffold lives under `native-app/` with NativeWind styling, Redux provider, and typed routes for the landing hub, builder, import, and parser screens.
- ✅ Redux slices from `src/app/lib/redux` are reused directly with AsyncStorage persistence hooks tailored for React Native.
- ✅ Backend PDF helper is available at `/api/pdf`, rendering the existing `ResumePDF` server-side so the Expo client can fetch binary PDFs.
- ⏳ Import and parser screens are placeholders; wire up `expo-document-picker` and parser UX next.
