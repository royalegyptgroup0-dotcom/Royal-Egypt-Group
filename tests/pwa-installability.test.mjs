import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
const manifest = JSON.parse(read("../manifest.webmanifest"));
const worker = read("../service-worker.js");
const home = read("../index.html");
const app = read("../app.html");

test("PWA manifest identifies the official standalone app", () => {
  assert.equal(manifest.name, "Royal Egypt Group");
  assert.equal(manifest.start_url, "/?source=android-app");
  assert.equal(manifest.scope, "/");
  assert.equal(manifest.display, "standalone");
  assert.ok(manifest.icons.some(icon => icon.src === "/assets/app-icon.svg"));
});

test("service worker never intercepts API or private admin routes", () => {
  assert.match(worker, /PRIVATE_PREFIXES\s*=\s*\["\/api\/\",\s*"\/admin-",\s*"\/notes\/"]/);
  assert.match(worker, /if \(PRIVATE_PREFIXES\.some\(prefix => url\.pathname\.startsWith\(prefix\)\)\) return/);
  assert.match(worker, /if \(request\.mode === "navigate"\)/);
  assert.doesNotMatch(worker, /cache\.put\(request, response\.clone\(\)\)[\s\S]{0,80}api/);
});

test("homepage and multilingual install page expose the PWA installation route", () => {
  assert.match(home, /rel="manifest" href="\/manifest\.webmanifest"/);
  assert.match(home, /href="\/app\.html"/);
  assert.match(app, /beforeinstallprompt/);
  assert.match(app, /serviceWorker\.register\("\/service-worker\.js"\)/);
  assert.match(app, /ليس ملف APK مستقلًا/);
  assert.match(app, /English/);
  assert.match(app, /Русский/);
  assert.match(app, /setLanguage\(next\)/);
});
