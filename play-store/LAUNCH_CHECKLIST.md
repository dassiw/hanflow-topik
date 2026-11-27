# Google Play Launch Checklist — HanFlow TOPIK (`com.hanflow.topik`)

## 1. Ready Assets Generated in This Repo
- **App Icon (512×512 PNG)**: `play-store/assets/icon-512.png`
- **Feature Graphic (1024×500 PNG)**: `play-store/assets/feature-graphic-1024x500.png`
- **Privacy Policy HTML**: `play-store/privacy-policy.html` (and bundled at `public/privacy-policy.html`)
- **Store Listing Copy & Data Safety Answers**: `play-store/store-listing.md`
- **Capacitor Android Project**: `android/` (configured for `com.hanflow.topik`, `compileSdkVersion 35`, `targetSdkVersion 35`, adaptive launcher icons, R8 minification)
- **Cloud Build Workflow**: `.github/workflows/android-release.yml`

---

## 2. Generate Your Upload Keystore (One-Time)
Keep your `.jks` keystore file and passwords backed up safely outside git — Google Play requires the same upload key for all future app updates.

If you have Java `keytool` (bundled with Android Studio or JDK 21):
```powershell
keytool -genkey -v -keystore hanflow-upload.jks -alias hanflow -keyalg RSA -keysize 2048 -validity 10000
```

---

## 3. Build the Signed `.aab` (Two Options)

### Option A — Cloud Build via GitHub Actions (No Local Android SDK Needed)
1. Push `c:\old\topik-prep-app` to a GitHub repository.
2. Encode your keystore to Base64 in PowerShell:
   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("hanflow-upload.jks")) | Set-Clipboard
   ```
3. In your GitHub repo **Settings → Secrets and variables → Actions**, add:
   - `ANDROID_KEYSTORE_BASE64`: pasted Base64 string
   - `ANDROID_KEYSTORE_PASSWORD`: your keystore password
   - `ANDROID_KEY_ALIAS`: `hanflow`
   - `ANDROID_KEY_PASSWORD`: your key password
4. Run **Actions → Build Android Release (.aab) → Run workflow**.
5. Download the signed `app-release.aab` artifact!

### Option B — Local Build in Android Studio
1. Install Android Studio + JDK 21.
2. Copy `android/keystore.properties.example` to `android/keystore.properties` and fill in your keystore path/passwords.
3. Run:
   ```powershell
   npm run cap:sync
   Set-Location android; .\gradlew.bat bundleRelease
   ```
4. Output bundle: `android\app\build\outputs\bundle\release\app-release.aab`.

---

## 4. Play Console Submission Steps
1. **Host Privacy Policy**: Publish `play-store/privacy-policy.html` on GitHub Pages, Netlify, or your domain and paste the HTTPS URL into **App content → Privacy policy**.
2. **Upload Graphics & Screenshots**:
   - Upload `play-store/assets/icon-512.png` (512×512)
   - Upload `play-store/assets/feature-graphic-1024x500.png` (1024×500)
   - Capture 4–8 phone screenshots (`1080×1920` or `9:16` from Chrome DevTools or Android Emulator) showing:
     1. Past Exam Practice & `제35회` / `제60회` cards
     2. Active Exam + 4-tab AI Explanation Sheet
     3. Exam Summary + Time Spent chart
     4. Flashcard Deck + Active Flip Card
     5. Retention Stats + 7-day chart
     6. Grammar Guide (`-(으)ㄴ 채(로)`) & Vocabulary Quiz
3. **Complete App Content Declarations**: Use answers in `play-store/store-listing.md` (Data Safety = No data collected/shared, No ads, Content Rating = Everyone).
4. **Test Track → Production**:
   - Upload `app-release.aab` to **Internal testing** first to verify installation on a real Android phone.
   - Note: New personal Google Play Developer accounts require a **Closed testing** track with at least **12 opted-in testers for 14 continuous days** before applying for Production access.
