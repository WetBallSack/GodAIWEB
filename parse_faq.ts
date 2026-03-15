import fs from 'fs';

const data = JSON.parse(fs.readFileSync('extracted_faq.json', 'utf8'));
let out = `import React from 'react';

export const FAQContent = () => {
  return (
    <div className="space-y-8">
`;

data.forEach((item: any, index: number) => {
  if (item.type === 'img') {
    out += `      <img src="${item.src}" alt="FAQ Image ${index}" className="w-full max-w-2xl mx-auto rounded-lg shadow-md" />\n`;
  } else if (item.type === 'h1') {
    out += `      <h1 className="text-3xl font-light tracking-tight text-stone-800 mb-6">${item.text}</h1>\n`;
  } else if (item.type === 'p') {
    out += `      <p className="text-stone-600 leading-relaxed">${item.text}</p>\n`;
  } else if (item.type === 'div') {
    out += `      <div className="text-stone-600 leading-relaxed">${item.text}</div>\n`;
  }
});

out += `    </div>
  );
};
`;
fs.writeFileSync('src/FAQContent.tsx', out);
