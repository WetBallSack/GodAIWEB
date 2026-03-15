import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://ezai.craft.me/EZAI/b/48A4D835-FE3A-4015-B337-F6616F164AD0/EZAI---%E7%96%91%E9%9A%BE%E6%9D%82%E7%97%87', { waitUntil: 'networkidle0' });
  const content = await page.content();
  console.log(content);
  await browser.close();
})();
