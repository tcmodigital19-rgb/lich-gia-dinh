// Renders wallpaper.html to wallpaper/today.png (1290x2796) in Vietnam time.
import { chromium } from 'playwright';
import { writeFileSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const browser = await chromium.launch();
const page = await browser.newPage({ timezoneId: 'Asia/Ho_Chi_Minh', locale: 'vi-VN' });
const cfg = JSON.parse(readFileSync('wallpaper/config.json', 'utf8'));
await page.goto('file://' + resolve('wallpaper.html') + '?' + new URLSearchParams({ name: cfg.name, lat: cfg.lat, lon: cfg.lon }));
await page.waitForFunction(() => window.__done === true, null, { timeout: 60000 });
const data = await page.evaluate(() => window.__png);
writeFileSync('wallpaper/today.png', Buffer.from(data.split(',')[1], 'base64'));
await browser.close();
console.log('wallpaper/today.png written');
