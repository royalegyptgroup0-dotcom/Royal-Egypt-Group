# Royal Egypt Group Android app delivery

## Current production state
- The installable PWA is merged into `main` and deployed by Cloudflare Pages.
- Public install guide: `https://royalegyptgroup-vy7.pages.dev/app.html`.
- The website remains the single source of truth for pages, APIs and customer data.
- The PWA is installable from Android Chrome; it is not a standalone APK.

## Native Android preview
- A separate native WebView wrapper is implemented on branch `feat/android-native-wrapper-preview-2026-12-30` (PR #90, still draft and not merged).
- The wrapper loads only `https://royalegyptgroup-vy7.pages.dev` as first-party content.
- HTTPS-only, mixed content disabled, local file/content access disabled, third-party cookies disabled.
- External phone, email, maps and messaging links are handed to Android.
- Geolocation and WebView runtime permissions are denied by default.
- Android CI build succeeded on 2026-12-30: run `52826710802`, commit `a6d6e948aa2e159ebe021f8205a0b66f302c01cb`; all eight build/upload steps passed.
- Artifact: `royal-egypt-android-preview-apk`, GitHub artifact ID `18272846514`, 2,201,098-byte ZIP, expires 2027-01-13.
- Extracted APK SHA-256: `2fe62cdd1444bc7efd484c95b19cbc9d8211b15af5d1ba45a5baf94ab9baa9d6`.
- The artifact is a debug preview APK for internal device testing only. It is not a Play Store release or a stable public download.
- **USER-REPORTED (2026-12-30):** The user reports that the APK was downloaded, installed and launched successfully on their Motorola Moto G35 5G running Android 15. This confirms the initial install/launch check by user report only; it does not verify navigation, integrations, offline recovery or release signing.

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
1. Android CI successfully builds the APK. **VERIFIED** by run `52826710802`.
2. APK installs and launches on Android 15, including Motorola Moto G35 5G. **USER-REPORTED** on 2026-12-30; broader independent verification remains pending.
3. Navigation, Arabic layout, forms, maps, tel, mail and WhatsApp links are physically tested.
4. Network loss and recovery are tested.
5. A stable release signing identity is created and protected outside the repository.
6. A signed release APK/AAB is built and its SHA-256 checksum and signing certificate are recorded.
7. The website download link points to the exact verified release artifact.

No signing key, password, production secret, D1 migration or database write belongs in this repository. CI success alone does not replace physical device QA.
