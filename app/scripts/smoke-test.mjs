// Rauchtest: lädt die gebaute App im Demo-Modus in happy-dom, startet die Einrichtung
// und öffnet alle Seiten. Bricht ab, wenn dabei Fehler auftreten.
import { Window } from "happy-dom";
import fs from "node:fs";
const win = new Window({ url: "https://localhost/" , settings: { disableJavaScriptEvaluation: false }});
const doc = win.document;
doc.body.innerHTML = '<div id="root"></div>';
const errors = [];
win.console.error = (...a) => errors.push(a.map(String).join(" "));
win.addEventListener("error", (e) => errors.push("ERR " + (e.error?.stack || e.message)));
const code = fs.readFileSync(new URL("../dist/copilot-clues-app.js", import.meta.url), "utf8");
try { win.eval(code); } catch (e) { errors.push("EVAL " + e.stack); }
const wait = (ms) => new Promise(r => setTimeout(r, ms));
await wait(4000);
console.log("TEXT1:", doc.body.textContent.slice(0, 400));
// click setup button
const btn = [...doc.querySelectorAll("button")].find(b => /Einrichtung starten|Start setup|Update/.test(b.textContent));
console.log("button:", !!btn);
if (btn) { btn.click(); await wait(4000); }
console.log("TEXT2:", doc.body.textContent.slice(0, 600));
const nav = [...doc.querySelectorAll("nav a")].map(a => a.textContent);
console.log("NAV:", nav);
console.log("ERRORS:", errors.slice(0, 8));
const failed = errors.length > 0 || nav.length < 3;
await win.happyDOM.close();
process.exit(failed ? 1 : 0);
