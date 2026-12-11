const fs = require('fs');
const s = JSON.parse(fs.readFileSync('C:/Users/Nishat/AppData/Local/Temp/opencode/openfig-home/spec.json', 'utf8'));

function findNode(id, n = s.tree) {
  if (n.id === id) return n;
  for (const c of n.children || []) {
    const res = findNode(id, c);
    if (res) return res;
  }
  return null;
}

// 1. Check Footer Inforisen logo / wordmark
const footer = findNode('1:12369');
console.log('--- FOOTER CHILDREN ---');
function dumpChildren(node, depth = 0) {
  const pad = '  '.repeat(depth);
  console.log(pad + node.id + ' ' + node.name + ' (' + node.type + ') ' + JSON.stringify(node.box || {}));
  if (node.asset) console.log(pad + '  -> asset: ' + node.asset);
  if (node.image) console.log(pad + '  -> image: ' + JSON.stringify(node.image));
  if (depth < 4 && node.children) {
    node.children.forEach(c => dumpChildren(c, depth + 1));
  }
}
if (footer) dumpChildren(footer);

// 2. Check PaymentStrip cards (1:11781 container for Pay Station, 1:11940 container for EPS)
const payStation = findNode('1:11781');
console.log('--- PAY STATION CARDS ---');
if (payStation) {
  const cards = [];
  function getCards(n) {
    if (n.name === 'Card') cards.push(n);
    (n.children || []).forEach(getCards);
  }
  getCards(payStation);
  cards.forEach((c, idx) => {
    const nonBg = (c.children || []).filter(ch => ch.name !== 'bg');
    console.log('Card ' + idx + ': id=' + c.id + ', children=' + nonBg.map(x => x.name + ' (' + (x.asset || x.image?.src || (x.children||[]).map(k=>k.asset||k.name).join(',')) + ')').join('; '));
  });
}

const eps = findNode('1:11940');
console.log('--- EPS CARDS ---');
if (eps) {
  const cards = [];
  function getCards(n) {
    if (n.name === 'Card') cards.push(n);
    (n.children || []).forEach(getCards);
  }
  getCards(eps);
  cards.forEach((c, idx) => {
    const nonBg = (c.children || []).filter(ch => ch.name !== 'bg');
    console.log('Card ' + idx + ': id=' + c.id + ', children=' + nonBg.map(x => x.name + ' (' + (x.asset || x.image?.src || (x.children||[]).map(k=>k.asset||k.name).join(',')) + ')').join('; '));
  });
}
