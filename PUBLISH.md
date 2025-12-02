# How to Publish Tab-Tab

## 1. Firebase Setup (Backend)
1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Create a new project.
3. Enable **Authentication** (Email/Password, Google, etc.).
4. Enable **Firestore Database**.
5. Copy your project configuration keys.
6. Open `src/lib/firebase.js` and replace the placeholder values with your actual keys.

## 2. Deploying the Web App
You can deploy this app for free on Vercel, Netlify, or Firebase Hosting.

### Option A: Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project folder.
3. Follow the prompts.

### Option B: Firebase Hosting
1. Install Firebase Tools: `npm i -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init` (Select Hosting).
4. Build: `npm run build`
5. Deploy: `firebase deploy`

## 3. Converting to Mobile App (PWA)
This app is already PWA-ready. Users can "Add to Home Screen" to install it.
To wrap it as a native app (APK/IPA):
1. Use **CapacitorJS**.
   ```bash
   npm install @capacitor/core @capacitor/cli
   npx cap init
   npm run build
   npx cap add android
   npx cap open android
   ```

## 4. Admin Panel
For the admin area, you can build a separate route (e.g., `/admin`) protected by a special admin role in Firebase, or use the Firebase Console directly to manage users and announcements.
