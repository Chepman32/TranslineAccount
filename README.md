# Transline Account

React Native CLI test project for a localized registration flow. The app is client-only: SMS checks, registration validation, drafts, and the finished profile are simulated and stored locally on the device.

## Stack

- React Native 0.85 + TypeScript
- React Navigation native stack
- react-hook-form + zod
- react-i18next with RU/EN resources
- AsyncStorage for draft/profile/language persistence
- react-native-mask-text for the phone mask
- @react-native-community/datetimepicker and @react-native-picker/picker

## Run

Install dependencies with Yarn:

```sh
yarn install
```

Start Metro:

```sh
yarn start
```

Run Android from another terminal:

```sh
yarn android
```

The project follows the Node range supported by React Native 0.85: `^20.19.4 || ^22.13.0 || ^24.3.0 || >=25.0.0`. A local `.yarnrc` also disables stale package engine failures so Yarn scripts work on the bundled Node 20.19.4 toolchain.

## Screens

- Phone entry: masked Kazakhstan `+7` phone input, language switcher, simulated 1 second request.
- Role selection: customer/carrier cards with localized copy.
- SMS verification: six-digit code input, code `123456`, localized error state, 60 second resend timer.
- Registration: required personal/document fields, DatePicker, citizenship/category pickers, IIN checksum, age validation, carrier-only driver fields, save draft, finish.
- Profile: displays saved data, supports edit, and clears local profile/draft on logout.

## Persistence

AsyncStorage stores:

- current language;
- unfinished registration draft;
- completed profile.

On app launch, a completed profile opens the Profile screen. If no profile exists but a draft exists, the app restores the Registration screen.

## Verification

```sh
yarn typecheck
yarn lint
yarn test
```

Android compile-only check:

```sh
cd android
./gradlew assembleDebug
```

## Known Limits

- There is no backend; SMS and user data checks are local by design.
- Test SMS code is fixed to `123456`.
- The Figma file from the task was not accessible in this Codex session, so the implementation follows the supplied SDD and attached overview screenshot.
