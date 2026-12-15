// Rebuilds brochure/caregiver-guide.pdf from brochure/brochure.html.
// Only needed when you change the brochure. The website itself
// doesn't need this file or Playwright at all.
//
//   npm install playwright      (one time)
//   npx playwright install chromium   (one time)
//   node brochure/make-pdf.js
//
// No Node? Open brochure.html in Chrome, press Ctrl+P (Cmd+P),
// choose "Save as PDF", Layout: Landscape, Margins: None,
// and turn on "Background graphics".

const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(__dirname, 'brochure.html'));
  await page.waitForLoadState('networkidle');
  await page.pdf({
    path: path.join(__dirname, 'caregiver-guide.pdf'),
    width: '11in',
    height: '8.5in',
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });
  await browser.close();
  console.log('Saved brochure/caregiver-guide.pdf');
})();
