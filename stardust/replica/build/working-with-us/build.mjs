// Assembles stardust/prototypes/working-with-us-proposed.html: canon chrome (header/footer) taken verbatim
// from the gated index prototype + this archetype's main parts.
import fs from 'node:fs';
const W = '/workspace/e64d9d43/stardust';
const idx = fs.readFileSync(W + '/prototypes/index-proposed.html', 'utf8');
const head = idx.slice(0, idx.indexOf('<main id="main">'));
const foot = idx.slice(idx.indexOf('</main>') + '</main>'.length);
const main = ['1', '2', '3', '4'].map(n => fs.readFileSync(`${W}/.work/working-with-us/part-main${n}.html`, 'utf8')).join('');
const desc = 'Join our rapidly growing team at Emirates Careers Group. Search and apply for the vacancies that meet your needs.';
let h = head
  .replace(/<title>[^<]*<\/title>/, '<title>Working With Us | Emirates Group Careers</title>')
  .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${desc}">`)
  .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="Working With Us | Emirates Group Careers">')
  .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${desc}">`)
  .replace('<link rel="stylesheet" href="index.css">', '<link rel="stylesheet" href="working-with-us.css">')
  .replace('<li><a href="/working-with-us/">Working with us</a></li>', '<li><a href="/working-with-us/" aria-current="page">Working with us</a></li>');
if (!h.includes('working-with-us.css') || !h.includes('aria-current')) throw new Error('head replace failed');
const f = foot.replace('<script src="index.js" defer></script>', '<script src="working-with-us.js" defer></script>');
if (!f.includes('working-with-us.js')) throw new Error('foot replace failed');
const html = h + main + f;
fs.writeFileSync(W + '/prototypes/working-with-us-proposed.html', html);
console.log('written', html.length);
