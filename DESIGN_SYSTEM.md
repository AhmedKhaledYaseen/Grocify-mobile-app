# Grocify Design System Rules (Figma MCP Integration)

## 1. Token Definitions
- **Location:**
  - App screens (List, Planner, Insights): `src/constants/app-theme.ts` (`APP_THEMES.light`, `APP_THEMES.dark`, `CATEGORY_BAR_COLORS`)
  - Auth screen (Sign-in): `src/constants/auth-theme.ts` (`AUTH_THEMES.light`, `AUTH_THEMES.dark`, `DARK_BG_CIRCLES`)
- **Format:** Strongly typed TypeScript interfaces (`AppTheme`, `AuthTheme`) pairing Light and Dark mode tokens with local `expo-image` asset references.
- **Mode Switching:** Automatic via React Native `useColorScheme()` (`"userInterfaceStyle": "automatic"` in `app.json`).
- **Key Palette Tokens:**
  - Screen background: Light `#f4fbf5`, Dark `#101f17` (Auth: `#009645` / `#1d3d2f`)
  - Brand primary green: Light `#168f45` / `#128f4c` / `#14934e`, Dark `#38d670` / `#32d973` / `#39dc75`
  - Surface cards: Light `#ffffff` (border `#ccefe0` / `#bfe7d4` / `#bcead5`), Dark `#16271d` / `#15261d` (border `#2d4237` / `#34483d` / `#304539`)
  - Category bars (shared Light & Dark): Dairy `#8ec5ff`, Produce `#74c69d`, Snacks `#fa9bb7`, Pantry `#b49aff`, Bakery `#f9bb80`

## 2. Component Library
- **Location:** `src/components/` organized by domain:
  - `src/components/auth/SocialAuthButton.tsx`
  - `src/components/grocery/GroceryItemCard.tsx`
  - `src/components/layout/ScreenBackdrop.tsx`
  - `src/components/layout/FloatingTabBar.tsx`
- **Architecture:** Functional React 19 components using `StyleSheet.create` with theme prop injection.
- **NativeWind v4 Pitfall:** Avoid function-style props on `<Pressable>` (`style={({ pressed }) => [...]}`) because NativeWind v4's `CssInterop.Pressable` can drop callback styles — put visual styles on a child `<View>` with plain style arrays instead.

## 3. Frameworks & Libraries
- **Runtime:** Expo SDK 58 (`expo ~58.1.5`), React 19.3, React Native 0.88.2 (New Architecture + React Compiler enabled).
- **Navigation & Backend:** Expo Router (`expo-router ~58.1.2`) with file-based screens in `src/app/` and server API routes (`+api.ts`, `web.output: "server"`).
- **Auth & Data:** Clerk (`@clerk/expo`) + Neon PostgreSQL (`@neondatabase/serverless`) + Drizzle ORM (`drizzle-orm`).
- **Styling:** NativeWind v4 (`global.css`, `tailwind.config.js`) + `StyleSheet.create`.

## 4. Asset Management
- **Storage:** Local static assets in `assets/images/auth/` and `assets/images/app/`.
- **Rendering:** Always use `expo-image` (`<Image />`) with static `require(...)` references centralized in `src/constants/*-theme.ts`. Never reference temporary Figma asset URLs at runtime.
- **Cropped Artwork:** Framed hero illustrations use an `overflow: 'hidden'` container with fixed `aspectRatio` and an absolutely positioned `<Image contentFit="fill" />` matching the Figma crop percentages.

## 5. Icon System
- **Storage:** Downloaded Figma SVGs stored in `assets/images/auth/` and `assets/images/app/` with explicit `-light` / `-dark` (and `-active` / `-inactive`) suffixes.
- **Usage:** Rendered via `expo-image` with their exact intrinsic dimensions (`width`/`height`) and `contentFit="contain"`. Monochrome interactive icons (category chips, priority chips, checked state) use `tintColor` for active/inactive contrast.

## 6. Styling Approach
- **Global styles:** `global.css` imported once in `src/app/_layout.tsx`.
- **Component styles:** Colocated `StyleSheet.create` blocks combined with dynamic theme tokens.
- **Responsive & Safe Area:** `useSafeAreaInsets()` from `react-native-safe-area-context`, `ScrollView` with safe bottom clearance for the floating tab bar, and `KeyboardAvoidingView` on form screens.

## 7. Project Structure
```text
src/
  app/
    _layout.tsx                  # Root ClerkProvider + Slot
    (auth)/                      # Signed-out stack (sign-in, sso-callback)
    (home)/                      # Signed-in Tabs (index=List, planner, insights)
    api/items/                   # Expo Router API routes backed by Drizzle
  components/                    # Reusable UI (auth/, grocery/, layout/)
  constants/                     # Light & Dark design tokens + asset maps
  contexts/                      # Shared client state (GroceryContext)
  hooks/                         # Custom hooks (useSocialAuth)
  lib/server/                    # Drizzle DB client, schema, and CRUD actions
  types/                         # Shared domain types (grocery.ts)
```
