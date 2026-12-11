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

const bigWordmark = findNode('1:12466');
console.log('=== 1:12466 Group 2085665122 ===');
console.log(JSON.stringify(bigWordmark, null, 2).slice(0, 3000));

const smallLogo = findNode('1:12514');
console.log('=== 1:12514 Inforisen header/footer logo ===');
console.log(JSON.stringify(smallLogo, null, 2));
