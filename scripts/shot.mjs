// Renders pages in headless Chrome at a true width (390 is a phone, 900 a desktop), saves
// screenshots as tiles and reports what a reader would hit: script errors and sideways overflow.
// Run: node scripts/shot.mjs <out dir> <width> <page> [more pages]
//   <page> is a file such as lessons/L11-sampling-1.html, or a full URL.
// Needs Google Chrome; set CHROME_PATH if it is not in a usual place.

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const CHROME_PATHS = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/usr/bin/google-chrome",
];
const TILE_HEIGHT = 1400;
const MAX_TILES = 24;
const LOAD_TIMEOUT_MS = 15000;
const SETTLE_MS = 800;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

function startChrome() {
  const chromePath = CHROME_PATHS.find((candidate) => candidate && existsSync(candidate));
  if (!chromePath) throw new Error("Google Chrome was not found. Set CHROME_PATH.");
  const profile = mkdtempSync(join(tmpdir(), "shot-"));
  const child = spawn(chromePath, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--hide-scrollbars", "about:blank"], {
    stdio: ["ignore", "ignore", "pipe"],
  });
  return new Promise((ready, failed) => {
    let output = "";
    const timer = setTimeout(() => failed(new Error("Chrome did not start within 15 seconds")), LOAD_TIMEOUT_MS);
    child.stderr.on("data", (chunk) => {
      output += chunk;
      const match = /DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//.exec(output);
      if (!match) return;
      clearTimeout(timer);
      ready({ child, port: Number(match[1]) });
    });
    child.on("exit", () => failed(new Error("Chrome exited before it was ready")));
  });
}

async function openTab(port) {
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((opened, failed) => {
    socket.addEventListener("open", opened);
    socket.addEventListener("error", failed);
  });
  let nextId = 1;
  const replies = new Map();
  const listeners = new Set();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id) {
      replies.get(message.id)?.(message);
      replies.delete(message.id);
    } else {
      for (const listener of listeners) listener(message);
    }
  });
  const send = (method, params = {}) =>
    new Promise((reply) => {
      const id = nextId++;
      replies.set(id, reply);
      socket.send(JSON.stringify({ id, method, params }));
    });
  return { send, listeners, close: () => socket.close() };
}

/** Loads one page at the given width, writes its tiles, and returns what is wrong with it. */
async function shoot(tab, page, width, outDir) {
  const errors = [];
  const onEvent = (message) => {
    if (message.method === "Runtime.exceptionThrown") {
      const details = message.params.exceptionDetails;
      errors.push(details.exception?.description ?? details.text);
    }
    if (message.method === "Log.entryAdded" && message.params.entry.level === "error") errors.push(message.params.entry.text);
  };
  tab.listeners.add(onEvent);

  const url = /^https?:/.test(page) ? page : pathToFileURL(resolve(page)).href;
  await tab.send("Emulation.setDeviceMetricsOverride", { width, height: TILE_HEIGHT, deviceScaleFactor: 1, mobile: width < 600 });
  const loaded = new Promise((done) => {
    const onLoad = (message) => {
      if (message.method !== "Page.loadEventFired") return;
      tab.listeners.delete(onLoad);
      done();
    };
    tab.listeners.add(onLoad);
  });
  await tab.send("Page.navigate", { url });
  await Promise.race([loaded, sleep(LOAD_TIMEOUT_MS)]);
  await sleep(SETTLE_MS);

  const measured = await tab.send("Runtime.evaluate", {
    expression: "JSON.stringify({ overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth, height: document.documentElement.scrollHeight })",
    returnByValue: true,
  });
  const { overflow, height } = JSON.parse(measured.result.result.value);
  const tiles = Math.min(MAX_TILES, Math.ceil(height / TILE_HEIGHT));
  const stem = basename(page).replace(/\.html?$/, "").replace(/[^\w.-]/g, "_");
  for (let tile = 0; tile < tiles; tile += 1) {
    const top = tile * TILE_HEIGHT;
    const shot = await tab.send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: true,
      clip: { x: 0, y: top, width, height: Math.min(TILE_HEIGHT, height - top), scale: 1 },
    });
    writeFileSync(join(outDir, `${stem}-${width}-${String(tile + 1).padStart(2, "0")}.png`), Buffer.from(shot.result.data, "base64"));
  }
  tab.listeners.delete(onEvent);

  const problems = [];
  if (overflow > 1) problems.push(`content is ${overflow}px wider than the screen`);
  if (errors.length > 0) problems.push(`script errors: ${[...new Set(errors)].join(" | ")}`);
  return { tiles, problems };
}

const [outDir, widthText, ...pages] = process.argv.slice(2);
const width = Number(widthText);
if (!outDir || !Number.isInteger(width) || width < 200 || pages.length === 0) {
  console.error("usage: node scripts/shot.mjs <out dir> <width> <page> [more pages]");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const { child, port } = await startChrome();
let failed = false;
try {
  const tab = await openTab(port);
  for (const domain of ["Page", "Runtime", "Log"]) await tab.send(`${domain}.enable`);
  for (const page of pages) {
    const { tiles, problems } = await shoot(tab, page, width, outDir);
    if (problems.length === 0) {
      console.log(`OK: ${page} at ${width}px, ${tiles} tile(s) in ${outDir}`);
      continue;
    }
    failed = true;
    console.error(`PROBLEM: ${page} at ${width}px, ${tiles} tile(s) in ${outDir}`);
    for (const problem of problems) console.error(`  - ${problem}`);
  }
  tab.close();
} finally {
  child.kill();
}
if (failed) process.exit(1);
