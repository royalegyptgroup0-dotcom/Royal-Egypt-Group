# Royal Egypt Group Android app delivery

**Implementation decision:** installable Progressive Web App (PWA), served from the same origin as the website.

## Current release state
- Implementation is on branch `feat/royal-eg-android-pwa-2026-12-30` and PR #89.
- The branch Preview is available at `https://feat-royal-eg-android-pwa-20.royalegyptgroup-vy7.pages.dev`.
- Install guide Preview: `https://feat-royal-eg-android-pwa-20.royalegyptgroup-vy7.pages.dev/app.html`.
- The PR is intentionally draft. Production `main` is unchanged until physical Android QA and owner release approval.
- This is an installable PWA, **not a native APK**. No APK artifact or APK download link exists.

## Why PWA first
The current product is a website backed by Cloudflare Pages Functions and D1. The PWA uses the same origin, website routes and APIs. It avoids a second data store, duplicate backend, app-store account fees, and embedding API credentials in a mobile binary.

## Included
- Web app manifest with standalone display mode and Royal Egypt Group branding.
- Arabic, English and Russian installation guide with a language switcher.
- Service worker with a small static shell cache and offline fallback.
- Network-first page navigation; HTML pages are not cached.
- API, admin and notes paths are excluded from service-worker handling.
- Homepage navigation and promotional section link to the install page.
- Automated PWA configuration/security tests.
- No new API, D1 migration, secret, DNS, billing or paid service.

## Existing product limits retained
- Public catalogue reads only approved listings; no current inventory availability is promised.
- Listing submissions remain pending review.
- Property image upload is disabled by the current backend; the app does not advertise it.
- Coffee and Transportation are interest-registration pages, not booking, order, payment or dispatch services.
- Sophia uses the existing `/api/assistant` endpoint and existing provider/quota constraints.
- Admin pages retain server-side authentication.
- Offline mode is limited to the offline fallback and cached static assets. API and private data are not stored by the service worker.

## Physical Android QA still required
Use Chrome on Android 15 and verify:
1. Manifest and service worker load without errors.
2. Install prompt or Chrome's manual **Install app / Add to Home screen** action works.
3. Standalone launch, icon, orientation and back navigation behave correctly.
4. Arabic, English and Russian language switching works.
5. Approved public property catalogue, developer directory, markets and Sophia load correctly.
6. Contact forms are tested only with synthetic data on Preview, never real customer data.
7. Maps, telephone, email and WhatsApp links open correctly.
8. Offline fallback appears when disconnected; reconnect restores page navigation.
9. API, admin and notes responses are never cached.
10. No console errors or broken layout on the target phone.

A CI pass or Cloudflare Preview deployment does not replace this device test.

## Native APK path
A separately distributable APK requires an Android packaging project (for example, Trusted Web Activity or Capacitor), release signing, an actual release artifact, Android 15 installation testing, and a Digital Asset Links file containing the SHA-256 fingerprint of the release signing certificate if using TWA. Never commit signing keys or secrets. Do not advertise or distribute an APK until those steps are complete and verified.
