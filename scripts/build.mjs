#!/usr/bin/env node
// Baut das komplette SharePoint-Paket (copilot-clues.sppkg):
//   1. Spiel-App (app/) mit Vite bauen und im Demo-Modus testen
//   2. Dateien mit Inhalts-Hash versehen und dem Webpart bekannt machen
//   3. SharePoint-Framework-Webpart (spfx/) bauen
//   4. App-Dateien in die Paket-Assets legen und das .sppkg erzeugen
//   5. Prüfen, ob alles im Paket ist, und nach dist/ kopieren
//
// Aufruf:  node scripts/build.mjs [--skip-install] [--skip-smoke]
import { execSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const app = path.join(root, "app");
const spfx = path.join(root, "spfx");
const args = new Set(process.argv.slice(2));
const COMPONENT_ID = "79c1c46e-5600-431b-bdf0-fd336e8d7993";

function step(title) {
  console.log(`\n=== ${title} ===`);
}
function run(cmd, cwd) {
  console.log(`> ${cmd}   (${path.relative(root, cwd) || "."})`);
  execSync(cmd, { cwd, stdio: "inherit", env: { ...process.env, CI: process.env.CI ?? "true" } });
}
function hash(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex").slice(0, 10);
}

/** Einträge einer ZIP-Datei (Central Directory) lesen – ohne zusätzliche Pakete. */
function zipEntries(file) {
  const buf = fs.readFileSync(file);
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("Keine gültige ZIP-Datei: " + file);
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const out = [];
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) break;
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    out.push({ name: buf.toString("utf8", p + 46, p + 46 + nameLen), size: buf.readUInt32LE(p + 24) });
    p += 46 + nameLen + extraLen + commentLen;
  }
  return out;
}

// 1. Spiel-App
step("1/5 Spiel-App bauen");
if (!args.has("--skip-install")) run("npm install --no-audit --no-fund", app);
run("npm run typecheck", app);
run("npm run build", app);
if (!args.has("--skip-smoke")) run("npm run smoke", app);

// 2. Hash-Namen und Webpart-Konfiguration
step("2/5 App-Dateien vorbereiten");
const dist = path.join(app, "dist");
const js = path.join(dist, "copilot-clues-app.js");
const css = path.join(dist, "copilot-clues-app.css");
for (const f of [js, css]) if (!fs.existsSync(f)) throw new Error("Fehlt: " + f);
const jsName = `copilot-clues-app-${hash(js)}.js`;
const cssName = `copilot-clues-app-${hash(css)}.css`;
const appDist = path.join(spfx, "app-dist");
fs.rmSync(appDist, { recursive: true, force: true });
fs.mkdirSync(appDist, { recursive: true });
fs.copyFileSync(js, path.join(appDist, jsName));
fs.copyFileSync(css, path.join(appDist, cssName));
const stamp = new Date().toISOString();
fs.writeFileSync(
  path.join(spfx, "src/webparts/copilotClues/appAssets.ts"),
  `// Wird von scripts/build.mjs überschrieben: Dateinamen der gebauten Spiel-App
// (mit Inhalts-Hash, damit Browser nach einem Update die neue Version laden).
export const APP_SCRIPT: string = '${jsName}';
export const APP_STYLE: string = '${cssName}';
export const APP_BUILD: string = '${stamp}';
`,
);
console.log(`App: ${jsName}, ${cssName}`);

// Teams-Symbole (als Base64 im Repository, damit es reine Textdateien bleiben)
const icons = JSON.parse(fs.readFileSync(path.join(spfx, "teams/icons.base64.json"), "utf8"));
fs.writeFileSync(path.join(spfx, `teams/${COMPONENT_ID}_color.png`), Buffer.from(icons["color.png"], "base64"));
fs.writeFileSync(path.join(spfx, `teams/${COMPONENT_ID}_outline.png`), Buffer.from(icons["outline.png"], "base64"));

// 3. Webpart
step("3/5 SharePoint-Framework-Webpart bauen");
if (!args.has("--skip-install")) run("npm install --no-audit --no-fund", spfx);
run("npx heft test --clean --production", spfx);

// 4. Paket
step("4/5 Paket erzeugen");
const assets = path.join(spfx, "release/assets");
if (!fs.existsSync(assets)) {
  console.log("Inhalt von release/:", fs.existsSync(path.join(spfx, "release")) ? fs.readdirSync(path.join(spfx, "release")) : "(fehlt)");
  throw new Error("release/assets fehlt nach dem Build");
}
for (const f of fs.readdirSync(appDist)) fs.copyFileSync(path.join(appDist, f), path.join(assets, f));
console.log("Assets:", fs.readdirSync(assets).join(", "));
run("npx heft package-solution --production", spfx);

// 5. Prüfen
step("5/5 Paket prüfen");
const sppkg = path.join(spfx, "sharepoint/solution/copilot-clues.sppkg");
if (!fs.existsSync(sppkg)) throw new Error("Paket fehlt: " + sppkg);
const entries = zipEntries(sppkg);
const names = entries.map((e) => e.name);
console.log(names.map((n) => "  " + n).join("\n"));
for (const needed of [jsName, cssName]) {
  if (!names.some((n) => n.endsWith("/" + needed) || n === needed)) throw new Error(`Datei fehlt im Paket: ${needed}`);
}
const outDir = path.join(root, "dist");
fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(sppkg, path.join(outDir, "copilot-clues.sppkg"));
console.log(`\nFertig: dist/copilot-clues.sppkg (${(fs.statSync(sppkg).size / 1024 / 1024).toFixed(2)} MB)`);
