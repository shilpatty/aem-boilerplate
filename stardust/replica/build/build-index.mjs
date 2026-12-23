// Assembles stardust/prototypes/index-proposed.html from the authored template parts + harvested svgs + insta snapshot.
import fs from 'node:fs';
const W = '/workspace/e64d9d43/stardust';
const svg = JSON.parse(fs.readFileSync(W + '/.work/ref/p360-svgs.json', 'utf8'));
const insta = fs.readFileSync(W + '/.work/insta.jsonl', 'utf8').trim().split('\n').map(JSON.parse);
const parts = ['head', 'main1', 'main2', 'footer'].map(p => fs.readFileSync(`${W}/.work/tools/part-${p}.html`, 'utf8'));
const countries = [
 ['United Arab Emirates','uae.png','80'],['United States of America','generic-w80x80.jpg','4'],['India','india.png','3'],
 ['United Kingdom of Great Britain and Northern Ireland','uk-callout.jpg','3'],['Australia','austrralia.png','2'],['China','china.png','2'],
 ['Iraq','iraq.png','2'],['Kenya','kenya.png','2'],['Finland','finland.png','1'],['Greece','greece.png','1'],['Hong Kong','generic-w80x80.jpg','1'],
 ['Japan','japan.png','1'],['New Zealand','new-zealand.png','1'],['Singapore','singapore.png','1']];
const track = (hidden) => `<div class="marquee-inner"${hidden ? ' aria-hidden="true"' : ''}>\n` + countries.map(([n, f, c]) =>
 `<div class="country"><a href="/search-and-apply/?location=${n}"${hidden ? ' tabindex="-1"' : ''}><span class="visually-hidden">${n}</span></a><figure><div class="thumb"><img src="assets/img/${f}" alt="${n}" width="80" height="80"></div><figcaption><span class="title">${n}</span> <span class="num">${c}</span></figcaption></figure></div>`).join('\n') + '\n</div>';
const FOL = '9,187,656 followers';
const posts = insta.map(p => `<article class="insta-post">
<div class="_head"><picture><source srcset="assets/insta/avatar.jpg"><img src="assets/insta/avatar.jpg" alt="Emirates" width="34" height="34"></picture><div class="who"><div class="name">Emirates</div><div class="followers">${FOL}</div></div></div>
<figure><div class="media"><picture><source srcset="assets/insta/post-${p.n}.jpg"><img src="assets/insta/post-${p.n}.jpg" alt="${p.alt}"></picture>${p.play ? '<button class="play" type="button" tabindex="-1" aria-hidden="true"></button>' : ''}</div>
<figcaption class="light"><div class="clamp">${p.cap}</div></figcaption></figure>
<a class="overlay-link" href="${p.href}" target="_blank" rel="noopener" aria-label="Instagram post"></a>
</article>`).join('\n');
const dots = insta.map((_, i) => `<li${i ? '' : ' class="active"'}></li>`).join('');
const social = svg.social.map(s => { const [t, v] = [s.slice(0, s.indexOf('|')), s.slice(s.indexOf('|') + 1)];
 const href = { Facebook: 'https://www.facebook.com/Emirates/?fref=ts', Twitter: 'https://twitter.com/emirates', Linkedin: 'https://www.linkedin.com/company/emirates', Instagram: 'https://www.instagram.com/emirates/?hl=en' }[t];
 return `<li><a href="${href}" title="${t}" target="_blank" rel="noopener"><span class="visually-hidden">${t}</span>${v}</a></li>`; }).join('\n');
let html = parts.join('');
const rep = { LOGO: svg.logo, FOOTERLOGO: svg.footerLogo, SEARCH: svg.search, TRACK1: track(false), TRACK2: track(true), POSTS: posts, DOTS: dots, SOCIAL: social };
for (const [k, v] of Object.entries(rep)) html = html.split(`{{${k}}}`).join(v);
fs.writeFileSync(W + '/prototypes/index-proposed.html', html);
console.log('written', html.length);
