# MuhammadZain — React Native Assignments

[![CI](https://github.com/zainmustafam977/React-Native-Assignments/actions/workflows/ci.yml/badge.svg)](https://github.com/zainmustafam977/React-Native-Assignments/actions/workflows/ci.yml)
[![React Native](https://img.shields.io/badge/React%20Native-0.88.1-61DAFB?logo=react&logoColor=white)](https://reactnative.dev)
[![Platform](https://img.shields.io/badge/platform-Android-3DDC84?logo=android&logoColor=white)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178C6?logo=typescript&logoColor=white)](#)

**Name:** Muhammad Zain
**ID:** F2023266257
**Course:** Mobile Application Development (MAD)
**University:** University of Management and Technology (UMT) — School of Systems and Technology (SST)
**Instructor:** M. Shahbaz Ali
**Assignments:** 1 — React Native project setup (20 marks) · 3 — Auth screens + Bottom Tab Navigation (40 marks)

---

## Overview

A production-structured React Native application scaffolded from the official
`@react-native-community/cli` template, built with Gradle, installed on an Android
Emulator, and verified end-to-end — JS bundle served by Metro, Hermes engine, native
app launching on device, lint and unit tests green.

Assignment 1 delivered the default React Native welcome screen on the Android
Emulator (proof screenshots below, from that stage). The app has since grown
into Assignment 3, described next; the native Android/iOS projects, CI and
history from Assignment 1 are preserved.

| Item | Value |
| --- | --- |
| Application name | `MuhammadZain` |
| Android package | `com.muhammadzain` |
| React Native | 0.88.1 |
| React | 19.3.0 |
| JS engine | Hermes |
| Architecture | New Architecture enabled |
| TypeScript | strict config from `@react-native/typescript-config` |

---

## Assignment 3 — Auth Screens + Bottom Tab Navigation (40 marks)

A real mobile app (bare React Native CLI + TypeScript, no Expo/web code),
built Component Driven Development (CDD) style with reusable components in
`src/components/` and screens in `src/screens/`.

**Name:** Muhammad Zain · **ID:** F2023266257

### Task 1 — Stack Navigation (20 marks)

- **WelcomeScreen** — "Say hello to your new app", Log In and Sign Up buttons.
- **SignInScreen** — E-mail or phone number, Password (show/hide eye),
  Log in button, "OR", and Login with Facebook button.
- **SignUpScreen** — Full Name, Phone Number, E-mail Address, Password,
  and Sign Up button.
- Stack routes: `Welcome`, `SignIn`, `SignUp` (plus `Main` for the tabs),
  using `@react-navigation/native-stack`.
- Log In → Sign In, Sign Up → Sign Up, back arrow returns to Welcome.
- Flexbox layouts, pill inputs/buttons and consistent coral-red styling
  matching the provided design; form validation with inline errors.

### Task 2 — Bottom Tab Navigation (20 marks)

- Four tab screens: **Home**, **Profile**, **Settings**, **About** — each
  shows its screen title and a welcome message; About also shows the
  student Name and ID.
- Each tab has a vector icon (`react-native-vector-icons`, Ionicons,
  native font linked on Android and iOS) and a label.
- Active tab: filled icon + coral-red tint. Inactive: outline icon +
  grey tint. Customized tab bar: white background, active/inactive tint
  colours, icon size 24, custom height and label style.
- Log Out on Profile/Settings resets navigation back to Welcome.

> Note: Log In, Sign Up and the Facebook button are UI/navigation only —
> there is no real authentication backend, and no session is persisted.

Run it on a device/emulator with `npm run android` (see Setup below).
Verified with `npm run lint`, `npx tsc --noEmit`, `npm test`, a Metro
Android bundle, and a full emulator build/install
(**BUILD SUCCESSFUL**, APK installed on `Medium_Phone_API_37.0`);
CI runs lint, type-check and tests on every push.

### Screenshots — Assignment 3 running on the Android Emulator

Captured on the `Medium_Phone_API_37.0` emulator (1080×2400).
Full-size files live in [`docs/screenshots/assignment-3/`](docs/screenshots/assignment-3/).

<table>
  <tr>
    <td align="center"><img src="./docs/screenshots/assignment-3/01-welcome.png" alt="Welcome screen" width="220" /><br /><sub><b>Welcome</b> — Log In / Sign Up</sub></td>
    <td align="center"><img src="./docs/screenshots/assignment-3/02-sign-up.png" alt="Sign Up screen" width="220" /><br /><sub><b>Sign Up</b> — name, phone, email, password</sub></td>
    <td align="center"><img src="./docs/screenshots/assignment-3/03-home.png" alt="Home tab" width="220" /><br /><sub><b>Home</b> tab (active, coral)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="./docs/screenshots/assignment-3/04-profile.png" alt="Profile tab" width="220" /><br /><sub><b>Profile</b> tab + Log Out</sub></td>
    <td align="center"><img src="./docs/screenshots/assignment-3/05-settings.png" alt="Settings tab" width="220" /><br /><sub><b>Settings</b> tab + toggles</sub></td>
    <td align="center"><img src="./docs/screenshots/assignment-3/06-about.png" alt="About tab with student name and ID" width="220" /><br /><sub><b>About</b> — Name: Muhammad Zain, ID: F2023266257</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/screenshots/assignment-3/07-build-successful.png" alt="Gradle BUILD SUCCESSFUL and APK installed on the emulator" width="460" /><br />
      <sub><b>Build proof</b> — <code>BUILD SUCCESSFUL</code>, <code>app-debug.apk</code> installed on <code>Medium_Phone_API_37.0</code>, app launched on <code>emulator-5554</code></sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/screenshots/assignment-3/08-android-studio-about.png" alt="Project open in Android Studio with the About screen in the emulator" width="460" /><br />
      <sub><b>Android Studio</b> — project open, About screen running in the embedded emulator</sub>
    </td>
  </tr>
</table>

---

## Proof of setup (Assignment 1)

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./emulator-proof.png" alt="App running on the Android Emulator showing the Welcome to React Native screen" width="300" /><br />
      <sub><b>emulator-proof.png</b><br />Default React Native welcome screen running on the Android Emulator (captured from the device itself)</sub>
    </td>
    <td align="center" width="50%">
      <img src="./structure-proof.png" alt="Project structure as shown in the VS Code Explorer" width="420" /><br />
      <sub><b>structure-proof.png</b><br />Project file structure — Android and iOS native projects, source files, and proof artifacts</sub>
    </td>
  </tr>
</table>

---

## Verified environment

Everything below was used for the build and the captured screenshots.

| Tool | Version |
| --- | --- |
| Node.js | 24.22.1 (project requires `>= 22.11.0`) |
| npm | 12.2.2 |
| JDK | OpenJDK 25.0.3 (Android Studio bundled JBR) |
| Gradle | 9.4.1 (wrapper) |
| Android NDK | 27.1.12297006 |
| CMake | 3.22.1 |
| compileSdk / targetSdk / minSdk | 37 / 36 / 24 |
| AVD | `Medium_Phone_API_37.0` (Android 15, x86_64, API 37) |

---

## Prerequisites

| Requirement | Version / notes |
| --- | --- |
| Node.js | `>= 22.11.0` (tested with 24.22.1) |
| npm | bundled with Node (tested with 12.2.2) |
| Git | any recent version |
| Android Studio | latest stable, with the Android SDK |
| Android SDK Platform | 37 (compileSdk 37, targetSdk 36, minSdk 24) |
| Android SDK Build-Tools | 36.0.0 |
| Android SDK Platform-Tools | provides `adb` |
| Android Emulator + AVD | tested with `Medium_Phone_API_37.0` (API 37, x86_64) |
| JDK | 17+ on `JAVA_HOME` — the JBR bundled with Android Studio works (tested: OpenJDK 25.0.3) |
| NDK / CMake | 27.1.12297006 / 3.22.1 — downloaded automatically by Gradle on first build |
| Gradle | 9.4.1 via the project wrapper (`gradlew`) — nothing to install |

---

## Setup (Windows / PowerShell)

### 1. Environment variables (one time)

Point `JAVA_HOME` at Android Studio's bundled JDK and `ANDROID_HOME` at the
SDK, permanently with `setx`, then **close and reopen PowerShell** so the new
values load:

```powershell
setx JAVA_HOME "C:\Program Files\Android\Android Studio\jbr"
setx ANDROID_HOME "C:\Users\<you>\AppData\Local\Android\Sdk"
```

To use them in the **current** window without reopening (and to verify):

```powershell
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$env:ANDROID_HOME = "C:\Users\<you>\AppData\Local\Android\Sdk"
$env:Path = "$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator;$env:Path"

java -version                                   # OpenJDK version printed
Test-Path "$env:ANDROID_HOME\platform-tools\adb.exe"   # True
adb devices                                     # emulator listed once booted
```

> Replace `<you>` with your Windows username. If Android Studio was installed
> somewhere else, adjust both paths. Without `JAVA_HOME` the build stops with
> `ERROR: JAVA_HOME is not set`; without `ANDROID_HOME` Gradle stops with
> `SDK location not found` (see Troubleshooting).

### 2. Clone and install dependencies

Clone into a short path to avoid Windows' 260-character path limit during the
native build:

```powershell
mkdir C:\dev
cd C:\dev
git clone https://github.com/zainmustafam977/React-Native-Assignments.git
cd React-Native-Assignments
npm ci
```

### 3. Start the emulator

Start `Medium_Phone_API_37.0` from Android Studio's Device Manager and wait
for the home screen, or from PowerShell:

```powershell
emulator -avd Medium_Phone_API_37.0
adb devices        # confirm: emulator-5554   device
```

### 4. Build, install and run

```powershell
npm run android
```

This starts Metro, builds the debug APK with Gradle, installs it on the
emulator and launches the app. The first build downloads Gradle, AGP, NDK
and CMake and can take 15–30 minutes; later builds are incremental.

If Metro is already running on port 8081, the CLI asks
`Use port 8082 instead?` — accept with Enter. To run Metro separately:

```powershell
npm start          # terminal 1 — Metro bundler only
npm run android    # terminal 2 — build + install + launch
```

### 5. Verify (lint, types, tests)

```powershell
npm run lint
npx tsc --noEmit
npm test -- --ci
```

Expected: ESLint clean, no TypeScript errors, **2 test suites / 6 tests passing**.
CI (`.github/workflows/ci.yml`) runs the same checks on every push to `main`.

### Demo flow

Welcome → **Log In** (try empty fields to see validation, then
`abc@xyz.com` / `123456`) → bottom tabs **Home → Profile → Settings → About**
(active tab icon/label turn coral-red; About shows Name/ID) → **Log Out**
returns to Welcome. Sign Up from Welcome takes Full Name, Phone, Email and
Password. Auth and the Facebook button are UI/navigation only — no backend.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run android` | Build and install the debug app on a connected device, starting Metro |
| `npm start` | Start the Metro bundler only |
| `npm run lint` | ESLint over the whole project |
| `npm test` | Jest unit tests |
| `npx tsc --noEmit` | TypeScript type-check |

Continuous integration runs lint, type-check and tests on every push to `main`
(see `.github/workflows/ci.yml`).

---

## Project structure

```
.
├── .github/workflows/ci.yml   CI: lint, type-check, tests
├── android/                   Android native project (Gradle, Kotlin, manifest)
│   └── app/src/main/java/com/muhammadzain/
│       ├── MainActivity.kt    Android entry activity
│       └── MainApplication.kt Application host / ReactNativeHost
├── ios/                       iOS native project (Xcode)
├── docs/screenshots/          Proof screenshots (Assignment 3 emulator run)
│   └── assignment-3/          Welcome, Sign Up, Home, Profile, Settings, About, build
├── src/
│   ├── components/            11 reusable components (button, input, toggle, …)
│   ├── screens/               7 screens (Welcome, SignIn, SignUp, Home, Profile, Settings, About)
│   ├── navigation/            Stack + bottom-tab navigators, typed route params
│   ├── config/student.ts      Student Name / ID shown in the app
│   ├── theme/colors.ts        Shared coral-red palette
│   └── utils/validation.ts    Email / phone / name / password validation
├── __tests__/                 Jest tests (App render + validation)
├── App.tsx                    Root React component
├── index.js                   Registers the app with AppRegistry
├── app.json                   App name and display name
├── metro.config.js            Metro bundler configuration
├── babel.config.js            Babel configuration
├── tsconfig.json              TypeScript configuration
├── package.json               Dependencies and scripts
├── emulator-proof.png         Proof: app running on the emulator
├── structure-proof.png        Proof: project structure
└── README.md
```

---

## How this was verified

1. `npm ci` — 857 packages installed, lockfile respected.
2. `cd android && ./gradlew app:installDebug` — **BUILD SUCCESSFUL** across all four
   ABIs (armeabi-v7a, arm64-v8a, x86, x86_64), APK installed on `emulator-5554`.
3. `adb shell am start -n com.muhammadzain/.MainActivity` — app process launched;
   `mCurrentFocus` confirms `com.muhammadzain/com.muhammadzain.MainActivity`.
4. Metro served the bundle on port 8081 and the welcome screen rendered, showing
   `Version: 0.88.1` and `JS Engine: Hermes`.
5. `npm run lint` — passes with no warnings.
6. `npm test -- --ci` — Assignment 1: 1 suite / 1 test passing. Assignment 3: 2 suites / 6 tests passing, lint and type-check clean, Metro Android bundle builds.
7. Assignment 3 emulator run — `npm run android` on `Medium_Phone_API_37.0`:
   **BUILD SUCCESSFUL**, `app-debug.apk` installed on 1 device, app launched on
   `emulator-5554`; Welcome, Sign Up, Home, Profile, Settings and About screens
   captured in `docs/screenshots/assignment-3/`.

---

## Troubleshooting

**`ERROR: JAVA_HOME is not set and no 'java' command could be found in your PATH`**
`JAVA_HOME` is missing in that terminal. Run the `setx` + `$env:` commands in
Setup step 1, then retry `npm run android`. Note `$env:` values last only for
that PowerShell window; `setx` makes them permanent for new windows.

**`SDK location not found. Define a valid SDK location with an ANDROID_HOME …`**
`ANDROID_HOME` is missing, or `android/local.properties` has no `sdk.dir`.
Set `ANDROID_HOME` as in Setup step 1 (permanent with `setx`, current window
with `$env:`), verify `Test-Path "$env:ANDROID_HOME\platform-tools\adb.exe"`
prints `True`, then retry.

**`Another process is running on port 8081. Use port 8082 instead?`**
An older Metro server is still running. Accept the alternate port with Enter,
or stop the old Metro terminal with Ctrl+C and run `npm run android` again.

**`Invalid file path` while configuring the Android build**
`android/local.properties` must use forward slashes on Windows:

```properties
sdk.dir=C:/Users/<you>/AppData/Local/Android/Sdk
```

**`ninja: error: Filename longer than 260 characters`**
Windows' default path limit is exceeded by NDK object files when the project sits deep in
the file system. Clone into a short path (for example `C:\dev\React-Native-Assignments`)
or build through a short drive mapping, e.g. `subst M: C:\long\path\to\project` and build
from `M:\android`. Enabling Windows long paths (`LongPathsEnabled`) also resolves it.

**Emulator shows "Allow MuhammadZain to find nearby devices?"**
React Native's dev tooling requests a runtime permission on first launch. Tap **Allow**, or
pre-grant it: `adb shell pm grant com.muhammadzain android.permission.NEARBY_WIFI_DEVICES`.

**App shows a red screen / cannot connect to Metro**
Run `adb reverse tcp:8081 tcp:8081` and make sure Metro is running (`npm start`).

---

## Assignment checklist

| Requirement | Status |
| --- | --- |
| New React Native project named after the student | `MuhammadZain` |
| Project opened in VS Code | `structure-proof.png` |
| App run on the Android Emulator | `emulator-proof.png` |
| Default React Native welcome screen reached | Confirmed in `emulator-proof.png` |
| Screenshots stored in the project root | `emulator-proof.png`, `structure-proof.png` |
| Git repository, `main` branch, pushed to GitHub | This repository |
| Assignment 3 Task 1: Welcome/SignIn/SignUp stack screens | `src/screens/`, routes `Welcome`/`SignIn`/`SignUp` |
| Assignment 3 Task 2: Home/Profile/Settings/About bottom tabs, vector icons, active/inactive styling | `src/navigation/MainTabNavigator.tsx` |
| Separate screens and separate components (CDD) | 7 screens in `src/screens/`, 11 components in `src/components/` |
| Student Name and ID in app and README | Muhammad Zain · F2023266257 (About screen) |
| Assignment 3 emulator proof screenshots | `docs/screenshots/assignment-3/` |
| Setup commands and prerequisites documented | Setup section above |

## Repository

<https://github.com/zainmustafam977/React-Native-Assignments>

## References

- React Native — Get started: <https://reactnative.dev/docs/getting-started>
- Environment setup: <https://reactnative.dev/docs/set-up-your-environment>
- Android Studio emulator: <https://developer.android.com/studio/run/emulator>
