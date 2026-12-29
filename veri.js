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
  ['gbptry', 'GBPTRY=X', 'Sterlin / TL', 'doviz', 'TRY'], ['chftry', 'CHFTRY=X', 'İsviçre frangı / TL', 'doviz', 'TRY'], ['usdegp', 'EGP=X', 'Dolar / Mısır lirası', 'doviz', 'EGP'],
  ['spy', 'SPY', 'SPY — S&P 500 fonu', 'fon', 'USD'], ['qqq', 'QQQ', 'QQQ — Nasdaq fonu', 'fon', 'USD'],
  ['vt', 'VT', 'VT — Dünya hisse fonu', 'fon', 'USD'], ['gld', 'GLD', 'GLD — Altın fonu', 'fon', 'USD'],
  ['vfinx', 'VFINX', 'VFINX — Vanguard 500', 'fon', 'USD'],
  ['btc', 'BTC-USD', 'Bitcoin', 'kripto', 'USD'], ['eth', 'ETH-USD', 'Ethereum', 'kripto', 'USD'],
  ['bnb', 'BNB-USD', 'BNB', 'kripto', 'USD'], ['sol', 'SOL-USD', 'Solana', 'kripto', 'USD'],
  ['xrp', 'XRP-USD', 'XRP', 'kripto', 'USD'], ['ada', 'ADA-USD', 'Cardano', 'kripto', 'USD'],
  ['doge', 'DOGE-USD', 'Dogecoin', 'kripto', 'USD'], ['avax', 'AVAX-USD', 'Avalanche', 'kripto', 'USD'],
];
// Ek hisse ve fonlar (gün içi grafik indirilmez, istek sayısı az kalsın)
const EK = [["akbnk","AKBNK.IS","AKBNK","hisse","TRY"],
  ["isctr","ISCTR.IS","ISCTR","hisse","TRY"],
  ["ykbnk","YKBNK.IS","YKBNK","hisse","TRY"],
  ["vakbn","VAKBN.IS","VAKBN","hisse","TRY"],
  ["halkb","HALKB.IS","HALKB","hisse","TRY"],
  ["tskb","TSKB.IS","TSKB","hisse","TRY"],
  ["albrk","ALBRK.IS","ALBRK","hisse","TRY"],
  ["skbnk","SKBNK.IS","SKBNK","hisse","TRY"],
  ["kchol","KCHOL.IS","KCHOL","hisse","TRY"],
  ["sahol","SAHOL.IS","SAHOL","hisse","TRY"],
  ["dohol","DOHOL.IS","DOHOL","hisse","TRY"],
  ["alark","ALARK.IS","ALARK","hisse","TRY"],
  ["aghol","AGHOL.IS","AGHOL","hisse","TRY"],
  ["tkfen","TKFEN.IS","TKFEN","hisse","TRY"],
  ["enkai","ENKAI.IS","ENKAI","hisse","TRY"],
  ["sise","SISE.IS","SISE","hisse","TRY"],
  ["eregl","EREGL.IS","EREGL","hisse","TRY"],
  ["krdmd","KRDMD.IS","KRDMD","hisse","TRY"],
  ["tuprs","TUPRS.IS","TUPRS","hisse","TRY"],
  ["petkm","PETKM.IS","PETKM","hisse","TRY"],
  ["sasa","SASA.IS","SASA","hisse","TRY"],
  ["hekts","HEKTS.IS","HEKTS","hisse","TRY"],
  ["gubrf","GUBRF.IS","GUBRF","hisse","TRY"],
  ["froto","FROTO.IS","FROTO","hisse","TRY"],
  ["toaso","TOASO.IS","TOASO","hisse","TRY"],
  ["doas","DOAS.IS","DOAS","hisse","TRY"],
  ["ttrak","TTRAK.IS","TTRAK","hisse","TRY"],
  ["otkar","OTKAR.IS","OTKAR","hisse","TRY"],
  ["asuzu","ASUZU.IS","ASUZU","hisse","TRY"],
  ["arclk","ARCLK.IS","ARCLK","hisse","TRY"],
  ["vestl","VESTL.IS","VESTL","hisse","TRY"],
  ["vesbe","VESBE.IS","VESBE","hisse","TRY"],
  ["bimas","BIMAS.IS","BIMAS","hisse","TRY"],
  ["mgros","MGROS.IS","MGROS","hisse","TRY"],
  ["sokm","SOKM.IS","SOKM","hisse","TRY"],
  ["ccola","CCOLA.IS","CCOLA","hisse","TRY"],
  ["aefes","AEFES.IS","AEFES","hisse","TRY"],
  ["ulker","ULKER.IS","ULKER","hisse","TRY"],
  ["tcell","TCELL.IS","TCELL","hisse","TRY"],
  ["ttkom","TTKOM.IS","TTKOM","hisse","TRY"],
  ["pgsus","PGSUS.IS","PGSUS","hisse","TRY"],
  ["tavhl","TAVHL.IS","TAVHL","hisse","TRY"],
  ["clebi","CLEBI.IS","CLEBI","hisse","TRY"],
  ["ekgyo","EKGYO.IS","EKGYO","hisse","TRY"],
  ["isgyo","ISGYO.IS","ISGYO","hisse","TRY"],
  ["oyakc","OYAKC.IS","OYAKC","hisse","TRY"],
  ["cimsa","CIMSA.IS","CIMSA","hisse","TRY"],
  ["akcns","AKCNS.IS","AKCNS","hisse","TRY"],
  ["bucim","BUCIM.IS","BUCIM","hisse","TRY"],
  ["enjsa","ENJSA.IS","ENJSA","hisse","TRY"],
  ["aksen","AKSEN.IS","AKSEN","hisse","TRY"],
  ["zoren","ZOREN.IS","ZOREN","hisse","TRY"],
  ["odas","ODAS.IS","ODAS","hisse","TRY"],
  ["aydem","AYDEM.IS","AYDEM","hisse","TRY"],
  ["gwind","GWIND.IS","GWIND","hisse","TRY"],
  ["astor","ASTOR.IS","ASTOR","hisse","TRY"],
  ["kontr","KONTR.IS","KONTR","hisse","TRY"],
  ["yeotk","YEOTK.IS","YEOTK","hisse","TRY"],
  ["smrtg","SMRTG.IS","SMRTG","hisse","TRY"],
  ["eupwr","EUPWR.IS","EUPWR","hisse","TRY"],
  ["alfas","ALFAS.IS","ALFAS","hisse","TRY"],
  ["gesan","GESAN.IS","GESAN","hisse","TRY"],
  ["miatk","MIATK.IS","MIATK","hisse","TRY"],
  ["logo","LOGO.IS","LOGO","hisse","TRY"],
  ["mavi","MAVI.IS","MAVI","hisse","TRY"],
  ["mpark","MPARK.IS","MPARK","hisse","TRY"],
  ["selec","SELEC.IS","SELEC","hisse","TRY"],
  ["deva","DEVA.IS","DEVA","hisse","TRY"],
  ["ecilc","ECILC.IS","ECILC","hisse","TRY"],
  ["aksa","AKSA.IS","AKSA","hisse","TRY"],
  ["ansgr","ANSGR.IS","ANSGR","hisse","TRY"],
  ["tursg","TURSG.IS","TURSG","hisse","TRY"],
  ["agesa","AGESA.IS","AGESA","hisse","TRY"],
  ["kcaer","KCAER.IS","KCAER","hisse","TRY"],
  ["brsan","BRSAN.IS","BRSAN","hisse","TRY"],
  ["cemts","CEMTS.IS","CEMTS","hisse","TRY"],
  ["ismen","ISMEN.IS","ISMEN","hisse","TRY"],
  ["bryat","BRYAT.IS","BRYAT","hisse","TRY"],
  ["quagr","QUAGR.IS","QUAGR","hisse","TRY"],
  ["karsn","KARSN.IS","KARSN","hisse","TRY"],
  ["tmsn","TMSN.IS","TMSN","hisse","TRY"],
  ["gldtr","GLDTR.IS","GLDTR — Altın BYF","fon","TRY"],
  ["gmstr","GMSTR.IS","GMSTR — Gümüş BYF","fon","TRY"],
  ["zgold","ZGOLD.IS","ZGOLD — Ziraat Altın BYF","fon","TRY"],
  ["zpx30","ZPX30.IS","ZPX30 — BIST 30 BYF","fon","TRY"],
  ["usdtr","USDTR.IS","USDTR — Dolar BYF","fon","TRY"],
  ["zplib","ZPLIB.IS","ZPLIB — Likit BYF","fon","TRY"],
  ["zre20","ZRE20.IS","ZRE20 — Getiri endeksi BYF","fon","TRY"],
  ["voo","VOO","VOO — S&P 500","fon","USD"],
  ["vti","VTI","VTI — ABD toplam piyasa","fon","USD"],
  ["dia","DIA","DIA — Dow Jones","fon","USD"],
  ["iwm","IWM","IWM — Küçük şirketler","fon","USD"],
  ["vxus","VXUS","VXUS — ABD dışı dünya","fon","USD"],
  ["vea","VEA","VEA — Gelişmiş ülkeler","fon","USD"],
  ["vwo","VWO","VWO — Gelişen ülkeler","fon","USD"],
  ["bnd","BND","BND — Tahvil","fon","USD"],
  ["agg","AGG","AGG — Tahvil piyasası","fon","USD"],
  ["tlt","TLT","TLT — Uzun vadeli tahvil","fon","USD"],
  ["shy","SHY","SHY — Kısa vadeli tahvil","fon","USD"],
  ["schd","SCHD","SCHD — Temettü","fon","USD"],
  ["vym","VYM","VYM — Yüksek temettü","fon","USD"],
  ["vnq","VNQ","VNQ — Gayrimenkul","fon","USD"],
  ["xlk","XLK","XLK — Teknoloji","fon","USD"],
  ["xlf","XLF","XLF — Finans","fon","USD"],
  ["xle","XLE","XLE — Enerji","fon","USD"],
  ["xlv","XLV","XLV — Sağlık","fon","USD"],
  ["smh","SMH","SMH — Yarı iletken","fon","USD"],
  ["iau","IAU","IAU — Altın","fon","USD"],
  ["slv","SLV","SLV — Gümüş","fon","USD"],
  ["arkk","ARKK","ARKK — Yenilikçi şirketler","fon","USD"]];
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

// Borsa İstanbul'daki bütün hisseler (liste: bist-liste.json). Özet veri/bist.json, geçmiş veri/bist/KOD.json
async function bistTum() {
  const liste = JSON.parse(fs.readFileSync('bist-liste.json'));
  const eski = fs.existsSync('veri/bist.json') ? JSON.parse(fs.readFileSync('veri/bist.json')) : {};
  fs.mkdirSync('veri/bist', { recursive: true });
  const once = g => new Date(Date.now() - g * 864e5).toISOString().slice(0, 10);
  const out = {}, sira = [...liste];
  let alinan = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let x; (x = sira.shift());) {
      const [kod, tam] = x;
      const yil = await yahoo(kod + '.IS', 'range=1y&interval=1d');
      if (!yil || !yil.d.length) { if (eski[kod]) out[kod] = eski[kod]; continue; }
      const tumu = await yahoo(kod + '.IS', 'period1=0&period2=2000000000&interval=1mo');
      const g = temizle(yil.d.map(y => [y[2], yuvar(y[1])])), m = yil.meta;
      const p = yuvar(m.regularMarketPrice ?? g.at(-1)[1]);
      const zg = gun((m.regularMarketTime || 0) + (m.gmtoffset || 0));
      const yuzdesi = o => o ? +((p / o - 1) * 100).toFixed(2) : null;
      const bul = gunSay => { const h = once(gunSay); return ([...g].reverse().find(y => y[0] <= h) || (g[0][0] <= once(gunSay - 10) ? g[0] : null))?.[1]; };
      out[kod] = { tam, p, ch: yuzdesi([...g].reverse().find(y => y[0] < zg)?.[1]), t: m.regularMarketTime, r: [7, 30, 91, 182, 365].map(n => yuzdesi(bul(n))) };
      fs.writeFileSync(`veri/bist/${kod}.json`, JSON.stringify({ g, u: tumu ? temizle(aylik(tumu.d.map(y => [y[2], yuvar(y[1])]))) : [] }));
      alinan++;
    }
  }));
  console.log('BIST', alinan, '/', liste.length);
  if (alinan >= liste.length * 0.5) fs.writeFileSync('veri/bist.json', JSON.stringify(out));
}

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
  const ekSet = new Set(EK.map(x => x[0]));
  for (const [id, sembol, ad, grup, pb] of [...LISTE, ...EK]) {
    await bekle(100);
    const hepsi = await yahoo(sembol, 'period1=0&period2=2000000000&interval=1mo');
    const yil = await yahoo(sembol, 'range=1y&interval=1d');
    const bugun = ekSet.has(id) ? null : await yahoo(sembol, 'range=1d&interval=15m');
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
  // Has altın değeri = ağırlık × ayar; kuyumcu işçiliği ve makası dahil değildir
  for (const [id, ad, kat] of [['ceyrek', 'Çeyrek altın', 1.754 * 0.916], ['yarim', 'Yarım altın', 3.508 * 0.916], ['tam', 'Tam altın', 7.016 * 0.916],
    ['cumhuriyet', 'Cumhuriyet altını', 7.216 * 0.916], ['gram22', '22 ayar (gram)', 0.916], ['gram14', '14 ayar (gram)', 0.585]])
    hesapla(id, ad, 'altin', 'TRY', 'gramaltin', 'gramaltin', x => x * kat, a => a);
  hesapla('gramgumus', 'Gram gümüş', 'altin', 'TRY', 'onsgumus', 'usdtry', (o, k) => o / OZ * k, (a, b) => a * b);
  hesapla('kilogumus', 'Kilo gümüş', 'altin', 'TRY', 'gramgumus', 'gramgumus', x => x * 1000, a => a);
  hesapla('gramegp', 'Gram altın (Mısır lirası)', 'altin', 'EGP', 'ons', 'usdegp', (o, k) => o / OZ * k, (a, b) => a * b);
  hesapla('egptry', 'Mısır lirası / TL', 'doviz', 'TRY', 'usdtry', 'usdegp', (t, e) => t / e, (a, b) => a / b);

  // Kaynak çoğunlukla cevap vermiyorsa eski dosya ve eski saati kalsın.
  if (alinan < (LISTE.length + EK.length) * 0.8) { console.error('Veri alınamadı, dosyalar değiştirilmedi.'); process.exit(1); }
  // Kısmi hatada geçmiş kısalmasın: eski dosyayla birleştir, yeni değer geçerli.
  for (const [id, d] of Object.entries(uzun)) {
    const yol = `veri/g/${id}.json`, eski = fs.existsSync(yol) ? JSON.parse(fs.readFileSync(yol)) : [];
    const tum = [...new Map([...eski, ...d])].sort((a, b) => a[0].localeCompare(b[0]));
    if (tum.length > 1) fs.writeFileSync(yol, JSON.stringify(tum));
  }
  const t = await tufe();
  if (Object.keys(t).length) fs.writeFileSync('veri/tufe.json', JSON.stringify(t));
  await bistTum();
  const t0 = Math.floor(Date.now() / 1000);
  fs.writeFileSync('veri/son.json', JSON.stringify({ t: t0, items }));
  // İlk açılış için küçük dosya: geçmişin yalnız son ayı; tamamı son.json ile arkadan gelir.
  fs.writeFileSync('veri/kisa.json', JSON.stringify({ t: t0, items: Object.fromEntries(Object.entries(items).map(([id, x]) => [id, { ...x, g: x.g.slice(-35) }])) }));
  require('./oneri.js')();
})();
