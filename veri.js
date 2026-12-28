// Fiyatları indirip veri/ klasörüne yazar. Kullanım: node veri.js
const fs = require('fs');
const OZ = 31.1035;
// [kimlik, kaynak sembolü, ad, grup, para birimi]
const LISTE = [
  ['bist100', 'XU100.IS', 'BIST 100', 'hisse', 'puan'], ['bist30', 'XU030.IS', 'BIST 30', 'hisse', 'puan'],
  ['thy', 'THYAO.IS', 'Türk Hava Yolları', 'hisse', 'TRY'], ['aselsan', 'ASELS.IS', 'Aselsan', 'hisse', 'TRY'],
  ['garanti', 'GARAN.IS', 'Garanti BBVA', 'hisse', 'TRY'], ['ktlev', 'KTLEV.IS', 'Katılımevim', 'hisse', 'TRY'], ['sp500', '^GSPC', 'S&P 500 (ABD)', 'hisse', 'puan'],
  ['nasdaq', '^IXIC', 'Nasdaq (ABD)', 'hisse', 'puan'], ['apple', 'AAPL', 'Apple', 'hisse', 'USD'],
  ['microsoft', 'MSFT', 'Microsoft', 'hisse', 'USD'], ['egx30', '^CASE30', 'EGX 30 (Mısır)', 'hisse', 'puan'],
  ['ons', 'GC=F', 'Ons altın', 'altin', 'USD'], ['onsgumus', 'SI=F', 'Ons gümüş', 'altin', 'USD'],
  ['usdtry', 'TRY=X', 'Dolar / TL', 'doviz', 'TRY'], ['eurtry', 'EURTRY=X', 'Euro / TL', 'doviz', 'TRY'],
  ['gbptry', 'GBPTRY=X', 'Sterlin / TL', 'doviz', 'TRY'], ['usdegp', 'EGP=X', 'Dolar / Mısır lirası', 'doviz', 'EGP'],
  ['spy', 'SPY', 'SPY — S&P 500 fonu', 'fon', 'USD'], ['qqq', 'QQQ', 'QQQ — Nasdaq fonu', 'fon', 'USD'],
  ['vt', 'VT', 'VT — Dünya hisse fonu', 'fon', 'USD'], ['gld', 'GLD', 'GLD — Altın fonu', 'fon', 'USD'],
  ['vfinx', 'VFINX', 'VFINX — Vanguard 500', 'fon', 'USD'],
  ['btc', 'BTC-USD', 'Bitcoin', 'kripto', 'USD'], ['eth', 'ETH-USD', 'Ethereum', 'kripto', 'USD'],
  ['bnb', 'BNB-USD', 'BNB', 'kripto', 'USD'], ['sol', 'SOL-USD', 'Solana', 'kripto', 'USD'],
  ['xrp', 'XRP-USD', 'XRP', 'kripto', 'USD'], ['ada', 'ADA-USD', 'Cardano', 'kripto', 'USD'],
  ['doge', 'DOGE-USD', 'Dogecoin', 'kripto', 'USD'], ['avax', 'AVAX-USD', 'Avalanche', 'kripto', 'USD'],
];
const bekle = ms => new Promise(r => setTimeout(r, ms));
async function al(url, tip = 'json') {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(30000) });
      if (r.ok) return await r[tip]();
    } catch (e) {}
    await bekle(1500);
  }
  return null;
}
const gun = s => new Date(s * 1000).toISOString().slice(0, 10);
const yuvar = v => +v.toPrecision(7);
async function yahoo(sembol, q) {
  const j = await al(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sembol)}?${q}`);
  const r = j && j.chart && j.chart.result && j.chart.result[0];
  if (!r) return null;
  const c = r.indicators.quote[0].close || [], ofs = r.meta.gmtoffset || 0;
  const d = (r.timestamp || []).map((t, i) => [t, c[i], gun(t + ofs)]).filter(x => x[1] > 0);
  return { meta: r.meta, d };
}
// Kaynaktaki para birimi değişimi gibi sahte sıçramalardan önceki kısmı at.
function temizle(d) {
  let bas = 0;
  for (let i = 1; i < d.length; i++) { const o = d[i][1] / d[i - 1][1]; if (o > 4 || o < 0.2) bas = i; }
  return d.slice(bas);
}
const aylik = d => [...new Map(d.map(x => [x[0].slice(0, 7), x[1]]))];
// eski seri, yeni serinin başladığı aydan öncesini tamamlar
const birlestir = (eski, yeni) => yeni.length ? [...eski.filter(x => x[0] < yeni[0][0]), ...yeni] : eski;

async function kurYillik(ulke) {
  const j = await al(`https://api.worldbank.org/v2/country/${ulke}/indicator/PA.NUS.FCRF?format=json&per_page=100&date=1970:2026`);
  const out = [];
  for (const x of (j && j[1]) || []) if (x.value) for (let m = 1; m <= 12; m++) out.push([`${x.date}-${String(m).padStart(2, '0')}`, yuvar(x.value)]);
  return out.sort((a, b) => a[0].localeCompare(b[0]));
}
async function tufe() {
  const out = {};
  const j = await al('https://api.worldbank.org/v2/country/TR;EG;US/indicator/FP.CPI.TOTL?format=json&per_page=300&date=1970:2026');
  for (const x of (j && j[1]) || []) if (x.value) (out[x.country.id] ||= {})[x.date] = x.value;
  return out;
}

(async () => {
  fs.mkdirSync('veri/g', { recursive: true });
  const eskiSon = fs.existsSync('veri/son.json') ? JSON.parse(fs.readFileSync('veri/son.json')) : { items: {} };
  const items = {}, uzun = {};
  let alinan = 0;
  for (const [id, sembol, ad, grup, pb] of LISTE) {
    const hepsi = await yahoo(sembol, 'period1=0&period2=2000000000&interval=1mo');
    const yil = await yahoo(sembol, 'range=1y&interval=1d');
    const bugun = await yahoo(sembol, 'range=1d&interval=15m');
    if (!yil) { if (eskiSon.items[id]) items[id] = { ...eskiSon.items[id], hata: true }; console.log(id, 'ALINAMADI'); continue; }
    alinan++;
    const suz = d => grup === 'kripto' ? d : temizle(d);
    const m = yil.meta, gd = suz(yil.d.map(x => [x[2], yuvar(x[1])]));
    const p = m.regularMarketPrice ?? gd.at(-1)?.[1];
    const zg = gun((m.regularMarketTime || 0) + (m.gmtoffset || 0));
    const onceki = [...gd].reverse().find(x => x[0] < zg)?.[1];
    items[id] = {
      ad, grup, pb, p: yuvar(p), ch: onceki ? +((p / onceki - 1) * 100).toFixed(2) : null,
      t: m.regularMarketTime, g: gd, i: bugun ? bugun.d.map(x => [x[0], yuvar(x[1])]) : [],
    };
    if (hepsi) uzun[id] = suz(aylik(hepsi.d.map(x => [x[2], yuvar(x[1])])));
    console.log(id, p, uzun[id]?.[0]?.[0] || '-');
  }

  // 50 yıla tamamlama
  const [trKur, egKur] = [await kurYillik('TR'), await kurYillik('EG')];
  uzun.usdtry = birlestir(trKur, uzun.usdtry || []);
  uzun.usdegp = birlestir(egKur, uzun.usdegp || []);
  const altinCsv = await al('https://raw.githubusercontent.com/datasets/gold-prices/main/data/monthly.csv', 'text');
  if (altinCsv) uzun.ons = birlestir(altinCsv.trim().split('\n').slice(1).map(s => s.split(',')).filter(x => x[0] >= '1970').map(x => [x[0], +x[1]]), (uzun.ons || []).slice(-2));
  const spCsv = await al('https://raw.githubusercontent.com/datasets/s-and-p-500/main/data/data.csv', 'text');
  if (spCsv) uzun.sp500 = birlestir(spCsv.trim().split('\n').slice(1).map(s => s.split(',')).filter(x => x[0] >= '1970' && +x[1] > 0).map(x => [x[0].slice(0, 7), +x[1]]), uzun.sp500 || []);

  // Hesaplanan seriler: gram = ons / 31,1035 × kur
  function hesapla(id, ad, grup, pb, a, b, f, degisim) {
    const A = items[a], B = items[b];
    if (!A || !B) return;
    const es = (x, y) => { let j = 0; const out = []; for (const [t, v] of x) { while (j + 1 < y.length && y[j + 1][0] <= t) j++; if (y[j] && (y[j][0] <= t || typeof t === 'number')) out.push([t, yuvar(f(v, y[j][1]))]); } return out; };
    const g = es(A.g, B.g), p = yuvar(f(A.p, B.p));
    const ch = A.ch == null || B.ch == null ? null : +((degisim(1 + A.ch / 100, 1 + B.ch / 100) - 1) * 100).toFixed(2);
    items[id] = { ad, grup, pb, p, ch, t: Math.min(A.t, B.t), g, i: es(A.i, B.i), hesap: true, hata: A.hata || B.hata };
    if (uzun[a] && uzun[b]) uzun[id] = es(uzun[a], uzun[b]);
  }
  hesapla('gramaltin', 'Gram altın', 'altin', 'TRY', 'ons', 'usdtry', (o, k) => o / OZ * k, (a, b) => a * b);
  hesapla('gramgumus', 'Gram gümüş', 'altin', 'TRY', 'onsgumus', 'usdtry', (o, k) => o / OZ * k, (a, b) => a * b);
  hesapla('gramegp', 'Gram altın (Mısır lirası)', 'altin', 'EGP', 'ons', 'usdegp', (o, k) => o / OZ * k, (a, b) => a * b);
  hesapla('egptry', 'Mısır lirası / TL', 'doviz', 'TRY', 'usdtry', 'usdegp', (t, e) => t / e, (a, b) => a / b);

  // Kaynak çoğunlukla cevap vermiyorsa eski dosya ve eski saati kalsın.
  if (alinan < LISTE.length * 0.8) { console.error('Veri alınamadı, dosyalar değiştirilmedi.'); process.exit(1); }
  // Kısmi hatada geçmiş kısalmasın: eski dosyayla birleştir, yeni değer geçerli.
  for (const [id, d] of Object.entries(uzun)) {
    const yol = `veri/g/${id}.json`, eski = fs.existsSync(yol) ? JSON.parse(fs.readFileSync(yol)) : [];
    const tum = [...new Map([...eski, ...d])].sort((a, b) => a[0].localeCompare(b[0]));
    if (tum.length > 1) fs.writeFileSync(yol, JSON.stringify(tum));
  }
  const t = await tufe();
  if (Object.keys(t).length) fs.writeFileSync('veri/tufe.json', JSON.stringify(t));
  fs.writeFileSync('veri/son.json', JSON.stringify({ t: Math.floor(Date.now() / 1000), items }));
})();
