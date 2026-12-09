// Optional cloud sync for Reminder App using Firebase (Auth + Firestore).
// The app works without this file: if Firebase is not set up, it just runs on this device.
const V = "10.12.2";
const base = "https://www.gstatic.com/firebasejs/" + V + "/";

function announce(api) {
  window.reminderCloud = api;
  window.dispatchEvent(new Event("reminder-cloud-ready"));
}

(async function () {
  let cfg;
  try { cfg = (await import("./firebase-config.js")).firebaseConfig; }
  catch (e) { return announce({ configured: false }); }
  if (!cfg || !cfg.apiKey || cfg.apiKey.indexOf("PASTE_") === 0) return announce({ configured: false });

  try {
    const appMod = await import(base + "firebase-app.js");
    const authMod = await import(base + "firebase-auth.js");
    const fsMod = await import(base + "firebase-firestore.js");

    const app = appMod.initializeApp(cfg);
    const auth = authMod.getAuth(app);
    let db;
    try {
      db = fsMod.initializeFirestore(app, { localCache: fsMod.persistentLocalCache() });
    } catch (e) {
      db = fsMod.getFirestore(app);
    }
    const stateDoc = () => fsMod.doc(db, "users", auth.currentUser.uid, "data", "state");

    announce({
      configured: true,
      onAuth(cb) { authMod.onAuthStateChanged(auth, cb); },
      signIn(email, pw) { return authMod.signInWithEmailAndPassword(auth, email, pw); },
      signUp(email, pw) { return authMod.createUserWithEmailAndPassword(auth, email, pw); },
      google() { return authMod.signInWithPopup(auth, new authMod.GoogleAuthProvider()); },
      signOut() { return authMod.signOut(auth); },
      subscribe(next, error) {
        return fsMod.onSnapshot(stateDoc(), (snap) => {
          next({ exists: snap.exists(), data: () => snap.data(), metadata: snap.metadata });
        }, error);
      },
      set(payload) { return fsMod.setDoc(stateDoc(), payload); }
    });
  } catch (e) {
    // Offline on first load, or Firebase blocked: run on this device only.
    announce({ configured: false });
  }
})();
