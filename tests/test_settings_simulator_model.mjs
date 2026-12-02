import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const model = JSON.parse(readFileSync("data/settings-simulator.json", "utf8"));
const html = readFileSync("site/index.html", "utf8");
const app = readFileSync("site/app.js", "utf8");
const css = readFileSync("site/styles.css", "utf8");

assert.equal(model.schemaVersion, 1);
assert.equal(model.navigation.viewport.width, 960);
assert.equal(model.navigation.viewport.height, 544);
assert.equal(model.safety.mode, "simulation-only");
assert.equal(model.safety.hardwareWrites, false);
assert.equal(model.safety.pluginActivation, false);
assert.equal(model.safety.storageWrites, false);
assert.equal(model.safety.unknownCompatibility, "review-required");
assert.equal(model.profile.note.includes("does not detect hardware"), true);

const groupIds = model.exclusiveGroups.map(group => group.id);
assert.equal(new Set(groupIds).size, groupIds.length, "exclusive group IDs must be unique");
for (const group of model.exclusiveGroups) {
  assert.ok(group.members.length >= 2, `${group.id} must describe a real exclusive choice`);
  assert.equal(new Set(group.members).size, group.members.length, `${group.id} has duplicate members`);
  assert.ok(group.policy.length > 0, `${group.id} needs an explicit policy`);
}
assert.ok(model.exclusiveGroups.some(g => g.members.includes("YAMT") && g.members.includes("StorageMgr")));
assert.ok(model.exclusiveGroups.some(g => g.members.includes("PSVshell") && g.members.includes("LOLIcon")));
assert.ok(model.exclusiveGroups.some(g => g.members.includes("QuickMenuReborn") && g.members.includes("Quick Menu Plus")));

for (const page of [
  "Network & Connectivity", "Storage", "Controllers & Bluetooth",
  "Sound & Display", "Energy Saving", "Quick Menu & UI", "Performance",
  "System Extensions & Runtime", "Capture & Recording", "Diagnostics & Maintenance",
]) {
  assert.ok(app.includes(page), `missing Rt Settings simulator page: ${page}`);
}

assert.match(html, /id="screen"/);
assert.match(html, /id="content"/);
assert.match(html, /id="back"/);
assert.match(app, /addEventListener\("keydown"/);
assert.match(app, /e\.key==="Home"/, "Home must select the first setting");
assert.match(app, /e\.key==="End"/, "End must select the last setting");
assert.match(app, /aria-current/, "the selected setting must be announced to assistive technology");
assert.match(app, /focus\(\{preventScroll:true\}\)/, "keyboard navigation must retain focus");
assert.match(app, /data-mode/);
assert.match(app, /Demo only/);
assert.match(app, /not connected to hardware/);
assert.doesNotMatch(app, /\bfetch\s*\(/, "browser simulator must not make network requests");
assert.doesNotMatch(app, /XMLHttpRequest|WebSocket/, "browser simulator must not open device/network channels");
assert.match(css, /aspect-ratio:960\/544/);
console.log("Settings simulator model, page coverage and disconnected-safety contract: PASS");

const wallpaper = readFileSync("assets-psvita/psvita-settings.jpeg");
assert.ok(wallpaper.byteLength > 1024, "PS Vita Settings wallpaper asset must be present");
assert.match(css, /url\(['"]?\.\.\/assets-psvita\/psvita-settings\.jpeg['"]?\)/);
assert.match(css, /\.wallpaper\{[^}]*pointer-events:none/s);
