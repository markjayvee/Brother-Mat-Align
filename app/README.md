# Brother 12x12 Align – Android app (Capacitor)

Your HTML lives in `www/index.html`. Everything runs offline inside the app.

## Option A: Build in the cloud (no Android Studio)
1. Create a GitHub repo and upload all these files (including the `.github` folder).
2. Go to Actions > "Build Android APK" > Run workflow.
3. Download `app-debug-apk` from the run, unzip, install `app-debug.apk` on your phone
   (allow "install unknown apps").

## Option B: Build locally
Requires Node 18+, JDK 17, Android Studio (SDK).
    npm install
    npm run setup
    npm run apk
APK: android/app/build/outputs/apk/debug/app-debug.apk
Or `npx cap open android` to run from Android Studio.

## Updating the app
Replace `www/index.html`, then `npm run sync` and rebuild.

## Play Store
Build a signed release (Android Studio > Build > Generate Signed Bundle) and change `appId` first.
