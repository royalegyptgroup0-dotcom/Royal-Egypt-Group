# Royal Egypt Group Android app delivery

## Current production state
- The installable PWA is merged into `main` and deployed by Cloudflare Pages.
- Public install guide: `https://royalegyptgroup-vy7.pages.dev/app.html`.
- The website remains the single source of truth for pages, APIs and customer data.
- The PWA is installable from Android Chrome; it is not a standalone APK.

## Native Android preview
- A separate native WebView wrapper is being prepared on branch `feat/android-native-wrapper-preview-2026-12-30`.
- The wrapper loads only `https://royalegyptgroup-vy7.pages.dev` as first-party content.
- HTTPS-only, mixed content disabled, local file/content access disabled, third-party cookies disabled.
- External phone, email, maps and messaging links are handed to Android.
- Geolocation and WebView runtime permissions are denied by default.
- The Android CI workflow is intended to build a debug preview APK and retain it as a GitHub Actions artifact for 14 days.
- A debug preview APK is for internal device testing only. It is not a Play Store release or a stable public download.

## Product parity and retained limits
The native wrapper displays the existing website rather than duplicating product logic. It therefore inherits the live website's current capabilities and limits:
- Public catalogue reads only approved listings; no current inventory availability is promised.
- Listing submissions remain pending review.
- Property image upload remains unavailable in the current backend.
- Coffee and Transportation remain interest-registration pages, not booking, ordering, payment or dispatch systems.
- Sophia uses the existing `/api/assistant` endpoint and provider/quota constraints.
- Admin pages retain server-side authentication.

## Release gates
Do not advertise a native APK download until all of the following are verified:
1. Android CI successfully builds the APK.
2. The APK installs and launches on Android 15, including Motorola Moto G35 5G.
3. Navigation, Arabic layout, forms, maps, tel, mail and WhatsApp links are physically tested.
4. Network loss and recovery are tested.
5. A stable release signing identity is created and protected outside the repository.
6. A signed release APK/AAB is built and its SHA-256 checksum and signing certificate are recorded.
7. The website download link points to the exact verified release artifact.

No signing key, password, production secret, D1 migration or database write belongs in this repository. CI success alone does not replace physical device QA.
