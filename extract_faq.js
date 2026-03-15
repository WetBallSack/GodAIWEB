import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('output_faq.html', 'utf-8');
const $ = cheerio.load(html);

const content = [];

$('h1, h2, h3, h4, p, img, div.documentTitle').each((i, el) => {
  if (el.tagName === 'img') {
    content.push({ type: 'img', src: $(el).attr('src') });
  } else {
    const text = $(el).text().trim();
    if (text && text.length > 0) {
      if ($(el).closest('button').length === 0 && $(el).closest('svg').length === 0) {
        content.push({ type: el.tagName, text: text, html: $(el).html() });
      }
    }
  }
});

fs.writeFileSync('extracted_faq.json', JSON.stringify(content, null, 2));
