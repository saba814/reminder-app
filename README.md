# Reminder App

A routine and reminder app that installs on a phone like a normal app. Add tasks with a time, get a full-screen alert with sound and vibration, snooze or mark done, and apply a saved daily routine in one tap.

## Features
- Add a task in plain words: "4:30 call the doctor" or "tomorrow 9 pay the bill"
- Single task, a whole night list, or a saved daily routine (apply for today or tomorrow, shift all times)
- Full-screen alert with sound and vibration, repeated until you answer; warn before a task (5, 30 or 10 minutes)
- Works offline and installs as an app (PWA) on Android and desktop
- Optional sync across devices with Firebase (email or Google sign-in); runs on one device without it

## Built with
HTML, CSS, JavaScript (no framework), a service worker and a web app manifest. Optional: Firebase Authentication and Firestore.

## Run it
Service workers need https or localhost. From this folder:

```
python3 -m http.server 8080
```

Open http://localhost:8080. To install on a phone, host the folder (Netlify, GitHub Pages or Firebase Hosting), open the address in Chrome and choose "Install app".

## Sync (optional)
Create a Firebase project, add a Web app, and put its settings in `firebase-config.js`. Turn on Email/Password sign-in, create a Firestore database and publish `firestore.rules`. Each account can read and write only its own data.

## Limits
A web app cannot ring while it is closed or the phone is locked. Alerts work while the app is open and the screen is on. For alarms on a locked phone, wrap it as a native Android app (for example with Capacitor local notifications).
