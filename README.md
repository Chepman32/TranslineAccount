# Transline Account

React Native CLI app for a localized account registration flow. The app is client-only: phone verification, registration validation, drafts, and the finished profile are handled locally on the device.

## Stack

- React Native 0.85 with TypeScript
- React Navigation native stack
- react-hook-form with zod validation
- react-i18next resources for Russian and English
- AsyncStorage for language, draft, and profile persistence
- react-native-mask-text for the Kazakhstan phone mask
- @react-native-community/datetimepicker and @react-native-picker/picker

## Requirements

- Node in the range required by this project: `^20.19.4 || ^22.13.0 || ^24.3.0 || >=25.0.0`
- Yarn 1.x
- Android Studio and a configured Android SDK for Android builds
- Xcode and CocoaPods for iOS builds
- Ruby `>= 2.6.10` if installing iOS pods through Bundler

The repo includes `.yarnrc` with `ignore-engines true` so Yarn can install under the bundled Node toolchain used by the workspace.

## Install

```sh
yarn install
```

For iOS, install pods after JavaScript dependencies:

```sh
bundle install
cd ios
bundle exec pod install
cd ..
```

## Run

Start Metro:

```sh
yarn start
```

Run Android from another terminal:

```sh
yarn android
```

Run iOS from another terminal:

```sh
yarn ios
```

## Verification

```sh
yarn typecheck
yarn lint
yarn test
```

Android compile-only check:

```sh
cd android
./gradlew :app:assembleDebug --no-daemon
```

iOS compile-only check:

```sh
xcodebuild \
  -workspace ios/TranslineAccount.xcworkspace \
  -scheme TranslineAccount \
  -configuration Debug \
  -destination 'generic/platform=iOS' \
  CODE_SIGNING_ALLOWED=NO \
  build
```

## App Flow

1. Enter a Kazakhstan phone number.
2. Choose a role: customer or carrier.
3. Enter the SMS verification code.
4. Complete the registration form.
5. Review the saved profile, edit it, or log out to clear local profile and draft data.

If a completed profile exists, the app opens the profile screen on launch. If there is no profile but a draft exists, the registration screen restores that draft.

## Manual Test Values

These values pass the current validation rules and are suitable for manual QA.

Phone:

```text
+7 (978) 827-30-47
Editable digits: 9788273047
Stored E.164 value: +79788273047
```

SMS verification:

```text
123456
```

Customer profile:

```text
Full name: Ivan Petrov
Birth date: 1990-05-10
Citizenship: Kazakhstan
IIN: 900510300010
ID series/number: 123456789
ID issue date: 2021-01-10
Issued by: Ministry of Justice
```

Carrier-only fields:

```text
Driver license number: DL123456
Driver category: CE
Driver license issue date: 2022-04-15
```

## Validation Rules

- Phone input uses a fixed `+7` mask and accepts 10 editable digits after it.
- SMS code is fixed to `123456`.
- Full name is required and must be at least 3 characters.
- Birth date must be valid, not in the future, and produce an age from 18 to 64.
- Citizenship must be selected.
- IIN must contain 12 digits and pass the Kazakhstan checksum.
- ID series/number must be at least 4 characters.
- ID issue date must be valid and not in the future.
- Issuing authority must be at least 3 characters.
- Carrier registrations also require driver license number, driver category, and driver license issue date.

## Local Data

AsyncStorage keeps:

- `@transline-account/language`
- `@transline-account/draft`
- `@transline-account/profile`

Logging out from the profile screen clears the saved profile and draft. Language remains stored so the next launch keeps the selected locale.

## Limits

- There is no backend integration.
- SMS sending is simulated with a local delay.
- Profile and draft data are stored only on the device.
