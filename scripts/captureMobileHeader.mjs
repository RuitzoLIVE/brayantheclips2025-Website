import { writeFile } from "node:fs/promises";

const debugPort = process.env.CDP_PORT ?? "9224";
const targetUrl = process.env.TARGET_URL;
const outputPath = process.env.OUTPUT_PATH;

if (!targetUrl || !outputPath) {
  throw new Error("TARGET_URL y OUTPUT_PATH son obligatorios.");
}

const targets = await fetch(`http://127.0.0.1:${debugPort}/json/list`).then((response) => response.json());
const page = targets.find((target) => target.type === "page");

if (!page) {
  throw new Error("No se encontró una pestaña disponible para la emulación móvil.");
}

const socket = new WebSocket(page.webSocketDebuggerUrl);
const pending = new Map();
let requestId = 0;

const send = (method, params = {}) => {
  const id = ++requestId;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
};

await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

socket.addEventListener("message", ({ data }) => {
  const message = JSON.parse(data);
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  }
});

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 390,
  height: 844,
  deviceScaleFactor: 3,
  mobile: true,
});
await send("Emulation.setUserAgentOverride", {
  userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1",
});
await send("Page.navigate", { url: targetUrl });
await new Promise((resolve) => setTimeout(resolve, 2500));

if (process.env.OPEN_MENU === "true") {
  await send("Runtime.evaluate", {
    expression: "[...document.querySelectorAll('header button')].find((button) => button.textContent?.trim() === 'Menú')?.click()",
  });
  await new Promise((resolve) => setTimeout(resolve, 200));
}

const viewport = await send("Runtime.evaluate", {
  expression: "JSON.stringify({ width: window.innerWidth, menuVisible: Boolean([...document.querySelectorAll('header button')].find((button) => button.textContent?.trim() === 'Menú')?.offsetParent), desktopSourceVisible: Boolean(document.querySelector('header a[aria-label^=\"Abrir \"]')?.offsetParent), expanded: [...document.querySelectorAll('header button')].find((button) => button.textContent?.trim() === 'Menú')?.getAttribute('aria-expanded'), menuItems: document.querySelectorAll('#mobile-header-menu a, #mobile-header-menu button').length })",
  returnByValue: true,
});
const screenshot = await send("Page.captureScreenshot", { format: "png" });

await writeFile(outputPath, Buffer.from(screenshot.data, "base64"));
console.log(viewport.result.value);
socket.close();
