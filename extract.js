import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('output.html', 'utf-8');
const $ = cheerio.load(html);

const content = [];

// Find all elements that contain text or images
// The main content seems to be inside elements with class 'sc-kfbEjC CnlvQ' or similar, but let's just find all paragraphs, headers, and images.
// Actually, looking at the HTML:
// <h1 ...>EZAI安装教程（双机模式）</h1>
// <h4 ...>配置EZAI双机环境</h4>
// <p ...>主机下载 ...</p>
// <img src="..." />

$('h1, h2, h3, h4, p, img, div.documentTitle').each((i, el) => {
  if (el.tagName === 'img') {
    content.push({ type: 'img', src: $(el).attr('src') });
  } else {
    const text = $(el).text().trim();
    if (text && text.length > 0) {
      // Check if it's inside a button or something we don't want
      if ($(el).closest('button').length === 0 && $(el).closest('svg').length === 0) {
        content.push({ type: el.tagName, text: text, html: $(el).html() });
      }
    }
  }
});

fs.writeFileSync('extracted.json', JSON.stringify(content, null, 2));
