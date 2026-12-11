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

function inspectCard(cardId) {
  const node = findNode(cardId);
  console.log('=== CARD ' + cardId + ' ===');
  function dump(n, depth=0) {
    const pad = '  '.repeat(depth);
    console.log(pad + n.id + ' ' + n.name + ' (' + n.type + ') ' + JSON.stringify(n.box||{}) + ' ' + JSON.stringify(n.style||{}) + (n.asset ? ' asset:'+n.asset : '') + (n.image ? ' img:'+JSON.stringify(n.image) : ''));
    (n.children||[]).forEach(c => dump(c, depth+1));
  }
  dump(node);
}

// Inspect Card 0, 6, 9, 10 in Pay Station
inspectCard('1:11783'); // Card 0 (Visa)
inspectCard('1:11866'); // Card 6 (Rocket)
inspectCard('1:11888'); // Card 9 (image 35)
inspectCard('1:11895'); // Card 10 (image 30)

// Inspect Card 3, 9 in EPS
inspectCard('1:11972'); // Card 3 (image 37)
inspectCard('1:12039'); // Card 9 (image 38)
