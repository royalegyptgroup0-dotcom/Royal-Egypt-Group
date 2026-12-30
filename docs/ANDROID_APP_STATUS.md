# Royal Egypt Group Android app delivery

**Implementation decision:** installable Progressive Web App (PWA), served from the same origin as the production website.

## Why this is the first Android delivery
The existing product is a static multilingual website backed by Cloudflare Pages Functions and D1. The current API endpoints use same-origin paths and origin allowlists. An installable PWA preserves the exact existing website behavior, authentication boundaries, approved-listing rules, and ongoing website updates without creating a second backend, duplicate data store, paid app-store account, or API credential in a mobile binary.

This is an Android-installable app experience, not a native APK. It is intentionally not described as an APK download.

## Install
Open `https://royalegyptgroup-vy7.pages.dev/app.html` in Chrome on Android and choose **Install app** or **Add to Home screen**. The install page also provides a browser-native prompt when Chrome exposes `beforeinstallprompt`.

## Included
- Web app manifest with standalone display mode and Royal Egypt Group branding.
- Service worker with a small static shell cache and offline fallback.
- Network-first page navigation; no HTML page caching.
- API, admin, and notes paths are excluded from service-worker caching.
- Static same-origin assets may be cached for repeat visits.
- Homepage navigation and promotional section link to the install page.
- No new API, D1 migration, secret, DNS, or paid service.

## Existing feature parity and limitations
The installed experience runs the same site, so it inherits the same live website functionality. It does not create functionality that the website does not already have:
- Public catalogue reads only approved listings; current Production inventory must be checked before making availability claims.
- Listing submissions remain pending review.
- Property image upload is disabled by the current backend; the app must not advertise image upload.
- Coffee and Transportation are interest-registration pages, not booking, order, payment, or dispatch services.
- Sophia uses the existing `/api/assistant` endpoint and existing provider/quota constraints.
- Owner/admin pages are not added to the public app navigation and retain their server-side authentication.
- Offline mode is limited to the offline fallback and cached static assets. API and private data are never stored by the service worker.

## QA
GitHub Actions runs the existing syntax and application test suite plus `tests/pwa-installability.test.mjs`. A successful CI run does not replace install testing on a physical Android device. Verify Chrome install prompt, standalone launch, Arabic/English/Russian language switching, public listing read, synthetic Preview form submission, maps, tel/mail/WhatsApp links, offline fallback, and that API/admin responses are never cached.

## Native APK path
A distributable APK would require a separate Android packaging project (for example, a Trusted Web Activity or Capacitor shell), package signing, Android 15 device testing, and a stable release artifact. A Trusted Web Activity also requires a Digital Asset Links file containing the SHA-256 fingerprint of the actual release signing certificate. Do not publish an APK or enable an APK download button until these steps are completed and verified. Do not commit signing keys or secrets.
