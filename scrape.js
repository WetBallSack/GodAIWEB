import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://ezai.craft.me/EZAI/b/72B48BA4-9736-4914-8DB8-CE6A205A35CE/EZAI%E5%AE%89%E8%A3%85%E6%95%99%E7%A8%8B%EF%BC%88%E5%8F%8C%E6%9C%BA%E6%A8%A1%E5%BC%8F%EF%BC%89', { waitUntil: 'networkidle0' });
  const content = await page.content();
  console.log(content);
  await browser.close();
})();
