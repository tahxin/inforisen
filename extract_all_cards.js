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

function getCardInfo(card) {
  // find the content child (not 'bg' or 'Group 2085665093' which is flash bg)
  const content = (card.children || []).find(c => c.name !== 'bg' && !c.name.startsWith('Group 2085665093'));
  if (!content) return { name: card.name, raw: null };
  return {
    id: card.id,
    contentName: content.name,
    contentType: content.type,
    box: content.box,
    style: content.style,
    image: content.image,
    asset: content.asset,
    children: (content.children || []).map(k => ({ name: k.name, asset: k.asset, type: k.type, box: k.box }))
  };
}

const payStation = findNode('1:11781');
const psCards = [];
(function getCards(n) {
  if (n.name === 'Card') psCards.push(n);
  (n.children || []).forEach(getCards);
})(payStation);

console.log('=== PAY STATION (' + psCards.length + ' cards) ===');
psCards.forEach((c, i) => {
  console.log(i, JSON.stringify(getCardInfo(c)));
});

const eps = findNode('1:11940');
const epsCards = [];
(function getCards(n) {
  if (n.name === 'Card') epsCards.push(n);
  (n.children || []).forEach(getCards);
})(eps);

console.log('=== EPS (' + epsCards.length + ' cards) ===');
epsCards.forEach((c, i) => {
  console.log(i, JSON.stringify(getCardInfo(c)));
});
