const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const launchOpts = {
    args: ['--disable-lcd-text', '--font-render-hinting=none'],
  };
  const fallback = process.env.PLAYWRIGHT_BROWSERS_PATH
    ? path.join(process.env.PLAYWRIGHT_BROWSERS_PATH, 'chromium')
    : '/opt/pw-browsers/chromium';
  if (fs.existsSync(fallback)) {
    launchOpts.executablePath = fallback;
  }

  const browser = await chromium.launch(launchOpts);
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  await page.goto('file://' + path.resolve(__dirname, 'carrossel.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  const slides = await page.$$('.slide');
  for (let i = 0; i < slides.length; i++) {
    const num = String(i + 1).padStart(2, '0');
    await slides[i].screenshot({ path: path.resolve(__dirname, `instagram/slide-${num}.png`) });
  }

  await browser.close();
  console.log(`Renderizado: ${slides.length} slides.`);
})();
