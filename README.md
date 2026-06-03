# Messages Directory

**React Native (Expo) — Android / iOS / Web Mobile Application**

CS5450 Mobile Programming — Exercise 3
Lakehead University · Department of Computer Science
Instructor: Dr. Sabah Mohammed

|              |                                                         |
| ------------ | ------------------------------------------------------- |
| Student Name | Meet Ashokbhai Moradiya                                 |
| Course       | COMP-5450 Mobile Programming                            |
| Platform     | Android / iOS / Web (React Native + Expo)               |
| Expo SDK     | 54                                                      |
| React Native | 0.81                                                    |
| Language     | TypeScript / JavaScript                                 |
| Navigation   | Expo Router (file-based)                                |
| GitHub       | https://github.com/Meet7405/Meet7405-COMP5450_exercise3 |

## 1. Project Overview

Messages Directory is a mobile message-directory app built with React Native and Expo.
The home screen presents a grid of six important directories — **You, Home, Love,
Family, Friends, and School** — each shown as a coloured circular icon with a label.
Tapping any directory opens a chat-style screen that lists the messages stored locally
for that directory, with incoming and outgoing bubbles distinguished by colour and
alignment. A back arrow returns to the directory grid.

All message data is local; no backend or network call is required. The app applies a
consistent theme: primary accent `#4A6FA5`, message-bubble grey `#E9ECEF`, and
background `#F8F9FA`.

**Features implemented:**

- Home screen with a responsive two-column grid of six directory tiles
- Each directory rendered with its own coloured icon circle and label
- File-based navigation (Expo Router) from the grid to a per-directory messages screen
- Chat-style message list: incoming bubbles left in grey, outgoing bubbles right in the accent colour
- Sender name and timestamp on each message; a live message count in the header
- Local data set covering all six directories (You, Home, Love, Family, Friends, School)
- Centralised theme tokens (colours, spacing, radius) reused across all components
- Each UI component organised in its own folder under `src/components`
- Runs on Android, iOS, and the web from a single code base

## 2. Project Structure

```
MessagesDirectory/
  app/                          # Expo Router routes (file-based)
    _layout.tsx                 # Root Stack navigator
    index.tsx                   # Home: directory grid
    messages/
      [id].tsx                  # Messages for the selected directory
  src/
    theme/
      colors.ts                 # COLORS, SPACING, RADIUS tokens
    data/
      messages.ts               # Local DIRECTORIES + MESSAGES data
    components/
      Header/Header.tsx
      DirectoryCard/DirectoryCard.tsx
      DirectoryGrid/DirectoryGrid.tsx
      MessageBubble/MessageBubble.tsx
      MessageList/MessageList.tsx
  assets/                       # App icons and images
  app.json                      # Expo configuration (theme #4A6FA5)
  package.json                  # Dependencies and scripts
  tsconfig.json
  README.md
```

### Key files

| File / Symbol           | Purpose                                                      |
| ----------------------- | ------------------------------------------------------------ |
| `app/_layout.tsx`       | Root Stack navigator; hides default headers                  |
| `app/index.tsx`         | Home screen; renders the directory grid and routes on tap    |
| `app/messages/[id].tsx` | Reads the directory id from the route and shows its messages |
| `src/data/messages.ts`  | `DIRECTORIES` list and `MESSAGES` keyed by directory id      |
| `src/theme/colors.ts`   | Theme constants used by every component                      |
| `DirectoryGrid`         | Two-column `FlatList` of `DirectoryCard` tiles               |
| `DirectoryCard`         | Single tappable icon-circle tile with label                  |
| `MessageList`           | `FlatList` of `MessageBubble` items                          |
| `MessageBubble`         | One chat bubble; aligns and colours by sender                |
| `Header`                | Top app bar with title, subtitle, and optional back arrow    |

## 3. Configuration and Setup

### Requirements

- Node.js 18 or later
- Expo CLI (run via `npx`, no global install required)
- The Expo Go app on a physical Android or iOS device, or an emulator / simulator

### Step 1 — Unzip the project

Unzip the archive to a folder of your choice. The project root is the
`MessagesDirectory/` folder inside the archive.

### Step 2 — Install dependencies

```bash
npm install
```

### Step 3 — Start the development server

```bash
npx expo start
```

A QR code appears in the terminal. On Android, scan it from inside the Expo Go app; on
iOS, scan it with the Camera app. The phone and computer must be on the same Wi-Fi
network. On restricted or campus networks, start with a tunnel instead:

```bash
npx expo start --tunnel
```

### Step 4 — Run on a specific target

```bash
npm run android   # Android emulator
npm run ios       # iOS simulator (macOS)
npm run web       # Chrome (web)
```

### Step 5 — Use the app

1. The app opens on the Messages Directory home screen.
2. Tap any directory tile (You, Home, Love, Family, Friends, School).
3. The messages stored for that directory are listed as chat bubbles.
4. Tap the back arrow in the header to return to the directory grid.

## 4. Application Screenshots

|                                                         |                                                       |
| ------------------------------------------------------- | ----------------------------------------------------- |
| ![Home — directory grid](screenshots/m_dash.PNG)        | ![School — stored messages](screenshots/m_school.PNG) |
| **Home — directory grid**                               | **School — stored messages**                          |
| ![Home — stored messages](screenshots/m_home.PNG)       | ![Family — stored messages](screenshots/m_family.PNG) |
| **Home — stored messages**                              | **Family — stored messages**                          |
| ![Friends — stored messages](screenshots/m_friends.PNG) | ![School — stored messages](screenshots/m_school.PNG) |
| **Friends — stored messages**                           | **School — stored messages**                          |

## 5. How It Works

The home route `app/index.tsx` renders a two-column grid of `DirectoryCard` tiles
through `DirectoryGrid`, driven by the `DIRECTORIES` array. Tapping a card calls
`router.push('/messages/<id>')`. The dynamic route `app/messages/[id].tsx` reads the
directory id with `useLocalSearchParams`, looks up the matching array in `MESSAGES`,
and renders it with `MessageList` and `MessageBubble`. Each bubble aligns right with
the accent colour when the message is the user's own, and left in grey otherwise. The
`Header` component shows the directory title, the message count, and a back arrow that
calls `router.back()` to return to the grid.

## 6. Technical Notes

No third-party data or network library is used — all directories and messages are
defined locally in `src/data/messages.ts`. Icons are drawn with `@expo/vector-icons`
(Ionicons), which ships with Expo. Colours are defined once in `src/theme/colors.ts`
and imported wherever needed, so the theme stays consistent across every screen and
component. The two screens are wired together with Expo Router's file-based routing, so
adding a new route is simply a matter of adding a file under `app/`.
