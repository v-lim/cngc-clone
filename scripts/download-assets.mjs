// Download all assets from cngc-kh.com to public/
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join, basename } from "node:path";

const ROOT = "https://www.cngc-kh.com";
const OUT = "public";

const ASSETS = [
  // Logos
  "/assets/logo/light-logo.svg",
  "/assets/logo/footer-logo-w.svg",
  "/assets/logo/logo-footer.svg",
  "/assets/img/logo-w.png",
  // Flags
  "/assets/img/flags/us.png",
  "/assets/img/flags/kh.png",
  "/assets/img/flags/cn.png",
  // Hero & section images
  "/assets/img/sections/home/1.jpg",
  "/assets/img/sections/home/2.jpg",
  "/assets/img/sections/home/4.jpg",
  "/assets/img/sections/home/free-consult.jpg",
  "/assets/img/sections/home/design.jpg",
  "/assets/img/sections/home/ma.jpg",
  // Background SVGs
  "/assets/svg/bg/dot-w.svg",
  "/assets/svg/bg/ma.svg",
  "/assets/svg/bg/gear.svg",
  // Background images
  "/assets/img/bg/bg-water-drop.png",
  // Construction-planning card icons (hashed paths)
  "/hand-waterdrop.0ab610c0ad986e40.svg",
  "/user-chat.30cbd8d21c15e6d7.svg",
  "/design.3abacae2d689cce1.svg",
  "/gear-setting.c865a496073de984.svg",
  // Timeline (development) photos
  "/assets/img/sections/progress/2015.jpg",
  "/assets/img/sections/progress/2017.jpg",
  "/assets/img/sections/progress/2018.jpg",
  "/assets/img/sections/progress/2020.jpg",
  "/assets/img/sections/progress/2021.jpg",
  "/assets/img/sections/progress/2022.jpg",
  "/assets/img/sections/progress/2024.png",
  "/assets/img/sections/progress/2025.png",
  // About licenses (referenced from other pages)
  "/assets/img/sections/aboutus/license-of-lng-terminal-3.png",
  "/assets/img/sections/aboutus/license-of-transmission-pipeline-3.png",
  // Favicon / manifest
  "/favo.ico",
  "/manifest.webmanifest",
];

async function downloadOne(path) {
  const url = ROOT + path;
  const dest = join(OUT, path.replace(/^\//, ""));
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.warn(`✗ ${path} (${res.status})`);
      return false;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, buf);
    console.log(`✓ ${path} → ${dest} (${buf.length} bytes)`);
    return true;
  } catch (e) {
    console.warn(`✗ ${path} — ${e.message}`);
    return false;
  }
}

// Batch in chunks of 4
const CHUNK = 4;
let done = 0,
  failed = 0;
for (let i = 0; i < ASSETS.length; i += CHUNK) {
  const batch = ASSETS.slice(i, i + CHUNK);
  const results = await Promise.all(batch.map(downloadOne));
  done += results.filter(Boolean).length;
  failed += results.filter((r) => !r).length;
}
console.log(`\nDone. ${done} ok, ${failed} failed.`);
