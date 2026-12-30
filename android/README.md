# Royal Egypt Group Android wrapper (preview)

This is a thin Android WebView shell for the existing production website. It does not duplicate the website backend or store customer data locally.

## Build

Requires JDK 17, Android SDK platform 35, and Gradle 8.9:

```powershell
cd android
gradle assembleDebug
```

APK output: `app/build/outputs/apk/debug/app-debug.apk`.

The GitHub Actions workflow builds and uploads a **debug preview APK** for 14 days. The debug APK is for internal installation testing only. It is not a Play Store release, does not have a production signing identity, and must not be advertised as a stable public release.

## Security behavior

- HTTPS only; cleartext traffic and mixed content are disabled.
- WebView file/content access is disabled.
- Third-party cookies are disabled.
- External telephone, email, maps and messaging links are handed to Android.
- Geolocation and WebView runtime permissions are denied by default.
- Website content remains served by the existing site and APIs.

Before public release: perform physical Android 15 QA, define a protected release signing process, generate a stable signed release APK/AAB, verify the signing certificate and app identity, and only then add a public download link.
