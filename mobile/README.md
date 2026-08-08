Quick Expo mobile scaffold for Medi Track

Setup
1. Install Expo CLI globally if you don't have it:

```bash
npm install -g expo-cli
```

2. Install dependencies inside `mobile/`:

```bash
cd mobile
npm install
```

3. Edit `mobile/api/api.js` and set `API_BASE_URL` to your backend host, e.g. `http://192.168.1.10:8000`.

Run

```bash
npm start
# or
npm run android
# or
npm run ios
```

Notes
- The app uses the token endpoint at `/api/auth/token/` to obtain JWT tokens.
- For a physical device, point `API_BASE_URL` at your machine's LAN IP. For Android emulator use `10.0.2.2` (emulator) or `10.0.3.2` (Genymotion).
- This scaffold is minimal; I can add navigation, registration screens, and protected routes next.
