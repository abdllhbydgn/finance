// Geçmiş veriden öneri listesi: son 10 yılın aylık fiyatlarıyla 1, 3, 6 ve 12 aylık dönemler. veri.js çağırır; tek başına: node oneri.js
const fs = require('fs');
module.exports = function oneri() {
  const { t, items } = JSON.parse(fs.readFileSync('veri/son.json'));
  const simdi = new Date(t * 1000), son = simdi.getUTCFullYear() * 12 + simdi.getUTCMonth() + 1;
  const seri = id => {
    const yol = `veri/g/${id}.json`;
    if (!fs.existsSync(yol)) return null;
    const d = new Map(JSON.parse(fs.readFileSync(yol)).map(([ay, p]) => [+ay.slice(0, 4) * 12 + +ay.slice(5, 7), p]).filter(x => x[0] >= son - 120 && x[1] > 0));
    // 10 yılı doldurmayan seri karşılaştırmaya girmez
    return d.size >= 110 ? d : null;
  };
  const hisseler = Object.entries(items).filter(([, x]) => x.grup === 'hisse' && x.pb === 'TRY' && !x.hata).map(([id]) => id);
  const hepsi = new Map(['gramaltin', 'usdtry', 'eurtry', ...hisseler].map(id => [id, seri(id)]).filter(x => x[1]));
  const hesap = (id, n) => {
    const d = hepsi.get(id), o = [...d].filter(([m]) => d.has(m + n)).map(([m, p]) => d.get(m + n) / p).sort((a, b) => a - b);
    const yuzde = y => +((o[Math.round((o.length - 1) * y)] - 1) * 100).toFixed(1);
    return { id, ad: items[id].ad, artis: Math.round(o.filter(x => x > 1).length / o.length * 100), orta: yuzde(0.5), kotu: yuzde(0.1) };
  };
  // Önce en sık kazandıran, eşitse tipik getirisi yüksek olan
  const sirala = l => l.sort((a, b) => b.artis - a.artis || b.orta - a.orta);
  const d = {};
  for (const n of [1, 3, 6, 12]) d[n] = {
    para: sirala(['gramaltin', 'usdtry', 'eurtry'].filter(id => hepsi.has(id)).map(id => hesap(id, n))),
    hisse: sirala(hisseler.filter(id => hepsi.has(id)).map(id => hesap(id, n))).slice(0, 5),
  };
  fs.writeFileSync('veri/oneri.json', JSON.stringify({ t, sayi: hisseler.filter(id => hepsi.has(id)).length, d }));
};
if (require.main === module) module.exports();
