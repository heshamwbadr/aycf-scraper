require('dotenv').config({ path: './.env' });
const express = require('express');
const { chromium } = require('playwright');

const app = express();
app.use(express.json());

app.post('/scrape', async (req, res) => {
  const { from, date } = req.body;

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    // Step 1: Go to login page
    await page.goto('https://wizzair.com/#/login', { waitUntil: 'domcontentloaded' });
    await page.fill('#login-input', process.env.WIZZ_EMAIL);
    await page.fill('#password-input', process.env.WIZZ_PASSWORD);
    await page.click('[data-test="login-submit"]');

    await page.waitForNavigation({ waitUntil: 'networkidle' });

    // Step 2: Go to AYCF page
    await page.goto('https://wizzair.com/#/aycf', { waitUntil: 'networkidle' });

    // Step 3: Scrape data
    const flights = await page.evaluate(() => {
      const data = [];
      document.querySelectorAll('.flight-card').forEach(card => {
        data.push({
          route: card.querySelector('.route')?.innerText,
          date: card.querySelector('.date')?.innerText,
          price: card.querySelector('.price')?.innerText || 'Included',
        });
      });
      return data;
    });

    res.json({ success: true, flights });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  } finally {
    await browser.close();
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`AYCF Scraper running on http://localhost:${PORT}`);
});