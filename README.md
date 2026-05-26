# TicTacToe

TicTacToe is a React Native mobile game built with the React Native CLI. The app supports single-player and two-player gameplay, 3x3 and 5x5 boards, side selection, dark mode, game rules, score tracking, restart, and replay.

## Git Repository

- Repository: `git@github.com:Spiderotech/TicTacToe.git`
- Current hosting status: The project is not currently hosted or published.

## Tech Stack

- React Native `0.80.1`
- React `19.1.0`
- TypeScript
- React Navigation
- AsyncStorage
- React Native Vector Icons
- Android native project
- iOS native project
- Jest for tests

## Main Features

- Animated splash screen.
- Select board size: `3x3` or `5x5`.
- Select player mode: single player or two player.
- Select player side: `X` or `O`.
- Single-player bot:
  - Uses minimax for `3x3`.
  - Uses random moves for larger boards.
- Winner, defeat, and draw detection.
- Score tracking for both sides.
- Replay completed game moves.
- Restart current game.
- Dark mode setting persisted with AsyncStorage.
- Rules screen with visual examples.

## Project Structure

```text
TicTacToe/
├── App.tsx
├── index.js
├── package.json
├── package-lock.json
├── app.json
├── tsconfig.json
├── babel.config.js
├── metro.config.js
├── jest.config.js
├── Gemfile
├── README.md
├── PROJECT_DOCUMENTATION.md
├── HOSTING_DOCUMENTATION.md
├── assets/
├── screens/
├── types/
├── __tests__/
├── android/
└── ios/
```

## Important Files and Folders

- `App.tsx`: Main app component. Configures navigation routes and loads the initial route.
- `index.js`: React Native entry point that registers the app.
- `screens/`: Contains all app screens.
- `assets/`: Contains images used by the logo and rules screen.
- `types/`: Contains custom TypeScript declarations.
- `android/`: Native Android project files.
- `ios/`: Native iOS project files.
- `__tests__/`: Jest test files.
- `package.json`: Project metadata, scripts, dependencies, and dev dependencies.

## Screens

- `Splashscreen.tsx`: Animated opening screen.
- `ModeSelectScreen.tsx`: Board size and game mode selection.
- `ChooseSideScreen.tsx`: Player side selection.
- `GameScreen.tsx`: Main TicTacToe game board and gameplay logic.
- `SettingsScreen.tsx`: Dark mode, language toggle UI, and version display.
- `GameRulesScreen.tsx`: Rules and result examples.

## Prerequisites

Install the React Native development environment before running the project:

- Node.js `>=18`
- npm
- Java Development Kit for Android
- Android Studio and Android SDK
- Xcode for iOS development on macOS
- Ruby Bundler and CocoaPods for iOS

## Installation

```sh
npm install
```

For iOS, install pods:

```sh
bundle install
bundle exec pod install --project-directory=ios
```

## Run the App

Start Metro:

```sh
npm start
```

Run Android:

```sh
npm run android
```

Run iOS:

```sh
npm run ios
```

## Scripts

```sh
npm start       # Start Metro bundler
npm run android # Build and run Android app
npm run ios     # Build and run iOS app
npm run lint    # Run ESLint
npm test        # Run Jest tests
```

## Testing

Run:

```sh
npm test
```

## Notes

- The Android application ID is `com.tictactoe`.
- Android release configuration currently uses the debug signing config. For production release, create and configure a dedicated release keystore.
- The app stores dark mode and exit-related state in AsyncStorage.
