// Alt bilgi ve bilgi sayfaları
const POSTA = ['info@nscstr.com', 'abdullah.baydogan@nscstr.com'].map(m => `<a href="mailto:${m}">${m}</a>`).join('<br>');
const TELEFON = '<a href="https://wa.me/201206403742" dir="ltr">+20 120 640 37 42</a> (Mısır, WhatsApp)<br><a href="tel:+905424177714" dir="ltr">+90 542 417 77 14</a> (Türkiye)';
const LOGO = '<svg class="logo-im" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#e8b64c"/><g fill="#0b1220"><rect x="7" y="19" width="4.5" height="6" rx="1.5"/><rect x="13.75" y="15" width="4.5" height="10" rx="1.5"/><rect x="20.5" y="11" width="4.5" height="14" rx="1.5"/></g><path d="M7 13.5L13 9l4 2.500L24 6" fill="none" stroke="#0b1220" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const MARKA = `${LOGO}<span><small>NSCS</small>Finans</span>`;
const METIN = {
  hakkimizda: ['Hakkımızda', `<p>NSCS Finans; hisse, altın, döviz, fon ve kripto fiyatlarını tek ekranda, sade bir dille izlemek için hazırlanmış kişisel bir takip sitesidir.</p>
    <h2>Ne yapar?</h2><p>Güncel fiyatları ve geçmiş grafikleri gösterir, dönem getirilerini karşılaştırır, girdiğiniz birikimin bugünkü değerini hesaplar ve belirlediğiniz fiyatlarda uyarır.</p>
    <h2>Ne yapmaz?</h2><p>Alım satım yapmaz, para tutmaz ve yatırım tavsiyesi vermez.</p>`],
  gizlilik: ['KVKK ve Gizlilik', `<p>Sorumlu: NSCS. Başvuru için aşağıdaki iletişim adreslerini kullanabilirsiniz.</p>
    <h2>Hangi bilgiler tutulur?</h2><p>Üyelik ve form yoktur. “Bana Özel” bölümüne yazdığınız birikim ve uyarılar yalnız kendi cihazınızın tarayıcısında saklanır; bize gönderilmez. Bu bilgileri göremeyiz.</p>
    <h2>Başka kimlerle bağlantı kurulur?</h2><p>Site GitHub Pages üzerinde barınır; sayfayı açtığınızda barındırma hizmeti IP adresiniz gibi teknik bilgileri kaydedebilir. Anlık kripto fiyatları tarayıcınızdan doğrudan Binance’e istek gönderilerek alınır; Binance de IP adresinizi görür. Hisse sayfasındaki tablo TradingView’den yüklenir; TradingView IP adresinizi görür ve kendi kurallarına göre çerez kullanabilir.</p>
    <h2>Haklarınız</h2><p>6698 sayılı KVKK’nın 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme haklarınız vardır. Cihazınızdaki kayıtları tarayıcının site verilerini temizleyerek siz de silebilirsiniz.</p>`],
  cerez: ['Çerezler', '<p>Sitenin kendisi çerez, reklam veya ziyaretçi izleme aracı kullanmaz. Girdiğiniz bilgiler tarayıcınızın yerel hafızasında tutulur.</p><p>Yalnız Hisse sayfasındaki tablo TradingView’den gelir; TradingView kendi kurallarına göre çerez kullanabilir.</p>'],
  sartlar: ['Yasal Uyarı', `<p>Buradaki bilgiler yalnız bilgilendirme içindir, yatırım danışmanlığı kapsamında değildir. Alım satım kararı ve riski size aittir.</p>
    <p>Fiyatlar ücretsiz üçüncü taraf kaynaklardan alınır; gecikmeli, eksik veya hatalı olabilir. İşlem yapmadan önce fiyatı bankanızdan veya aracı kurumunuzdan doğrulayın. Geçmiş getiri geleceği göstermez.</p>`],
  iletisim: ['İletişim', `<h2>E-posta</h2><p>${POSTA}</p><h2>Telefon</h2><p>${TELEFON}</p>`],
};
document.getElementById('altbilgi').innerHTML = `<div class="ab-ust"><div><div class="logo">${MARKA}</div><p>Piyasaları sade bir ekranda izleyin.</p></div>
  <div><b>Kurumsal</b>${Object.entries(METIN).map(([k, v]) => `<a href="#${k}">${v[0]}</a>`).join('')}</div>
  <div><b>İletişim</b><p>${POSTA}</p><p>${TELEFON}</p></div></div>
  <p class="ab-alt">© 2026 NSCS · Bilgilendirme amaçlıdır, yatırım tavsiyesi değildir.</p>`;
const SAYFA = {
  ozet: ['Özet', 'Piyasa Özeti', 'home'], hisse: ['Hisse', 'Hisse Senetleri', 'stock'], altin: ['Altın', 'Altın ve Gümüş', 'gold'],
  doviz: ['Döviz', 'Döviz', 'fx'], fon: ['Fonlar', 'Fonlar', 'fund'], kripto: ['Kripto', 'Bitcoin ve Tokenler', 'btc'], ozel: ['Bana Özel', 'Bana Özel', 'user'],
};
const BINANCE = { btc: 'BTCUSDT', eth: 'ETHUSDT', bnb: 'BNBUSDT', sol: 'SOLUSDT', xrp: 'XRPUSDT', ada: 'ADAUSDT', doge: 'DOGEUSDT', avax: 'AVAXUSDT' };
const ARALIK = [['1G', 0], ['1H', 7], ['1A', 31], ['1Y', 366], ['5Y', 5], ['10Y', 10], ['50Y', 50], ['Tümü', 999]];
let veri = { t: 0, items: {} }, tufe = {}, canli = {}, gecmis = {}, secili = {}, aralik = '1Y';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const oku = (k, v) => { try { return JSON.parse(localStorage.getItem('fin_' + k)) ?? v; } catch (e) { return v; } };
const yaz = (k, v) => localStorage.setItem('fin_' + k, JSON.stringify(v));
const sayi = (v, h) => v.toLocaleString('tr-TR', { maximumFractionDigits: h ?? (Math.abs(v) >= 1000 ? 0 : Math.abs(v) >= 1 ? 2 : 6) });
const SEMBOL = { TRY: ' ₺', USD: ' $', EGP: ' E£', puan: '' };
const fiyat = (v, pb) => sayi(v) + (SEMBOL[pb] ?? '');
const yuzde = v => `${v < 0 ? '−' : '+'}%${sayi(Math.abs(v), 1)}`;
const degisim = c => c == null ? '<span class="sub">—</span>' : `<span class="${c >= 0 ? 'up' : 'down'}">${c >= 0 ? '▲' : '▼'} %${sayi(Math.abs(c), 2)}</span>`;
const zaman = t => new Date(t * 1000).toLocaleString('tr-TR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const tarih = s => s.split('-').reverse().join('.');
const ikon = i => `<svg class="ic"><use href="#i-${i}"/></svg>`;
const kalem = id => veri.items[id] && { ...veri.items[id], ...canli[id] };
const sayfa = () => SAYFA[location.hash.slice(1)] || METIN[location.hash.slice(1)] ? location.hash.slice(1) : 'ozet';

async function uzunSeri(id) {
  if (!(id in gecmis)) gecmis[id] = await fetch(`veri/g/${id}.json`).then(r => r.ok ? r.json() : []).catch(() => []);
  return gecmis[id];
}
async function seri(id, ar) {
  const k = kalem(id), gunSay = ARALIK.find(a => a[0] === ar)[1];
  if (ar === '1G') return k.i.map(x => [zaman(x[0]), x[1]]);
  if (gunSay <= 366 && ar !== '5Y' && ar !== '10Y' && ar !== '50Y') {
    const sinir = new Date(Date.now() - gunSay * 864e5).toISOString().slice(0, 10);
    return k.g.filter(x => x[0] >= sinir);
  }
  const u = await uzunSeri(id), sinir = gunSay === 999 ? '' : String(new Date().getFullYear() - gunSay) + new Date().toISOString().slice(4, 7);
  return u.filter(x => x[0] >= sinir);
}

function cizgi(d, renk, w = 100, h = 30, log = false) {
  if (d.length < 2) return '';
  const v = d.map(x => log ? Math.log(x[1]) : x[1]), mn = Math.min(...v), fark = Math.max(...v) - mn || 1;
  return v.map((y, i) => `${(i / (v.length - 1) * w).toFixed(1)},${(h - 3 - (y - mn) / fark * (h - 6)).toFixed(1)}`).join(' ');
}
const KART_DONEM = { 1: 'Günlük', 7: 'Haftalık', 30: 'Aylık' };
let kartDonem = 1;
const filtre = () => `<div class="ranges block">${Object.entries(KART_DONEM).map(([g, ad]) => `<b data-kd="${g}" tabindex="0" class="${+g === kartDonem ? 'on' : ''}">${ad}</b>`).join('')}</div>`;
// Seçili döneme göre değişim yüzdesi ve küçük grafiğin noktaları
function kartVeri(k) {
  const once = new Date(Date.now() - kartDonem * 864e5).toISOString().slice(0, 10);
  if (kartDonem === 1) return { ch: k.ch, d: k.i.length > 1 ? k.i : k.g.slice(-2) };
  const bas = [...k.g].reverse().find(x => x[0] <= once);
  return { ch: bas ? (k.p / bas[1] - 1) * 100 : null, d: k.g.filter(x => x[0] >= (bas ? bas[0] : once)) };
}
function kart(id, tikla) {
  const k = kalem(id);
  if (!k) return '';
  const { ch, d } = kartVeri(k), renk = (ch ?? 0) >= 0 ? '#2fcf8a' : '#ff6b6b';
  return `<div class="card ${tikla ? 'sec' : ''} ${tikla && secili[sayfa()] === id ? 'on' : ''}" ${tikla ? `data-sec="${id}" tabindex="0"` : ''}>
    <div class="ct">${ikon(SAYFA[k.grup][2])}${k.ad}</div><div class="val">${fiyat(k.p, k.pb)}</div>${degisim(ch)}${k.hata ? ' <span class="down">eski fiyat</span>' : ''}<span class="sub" style="float:right">${KART_DONEM[kartDonem]}</span>
    <svg class="spark" viewBox="0 0 100 30" preserveAspectRatio="none"><polyline fill="none" stroke="${renk}" stroke-width="2" points="${cizgi(d)}"/></svg></div>`;
}

const ULKE = k => k.pb === 'TRY' ? 'TR' : k.pb === 'EGP' ? 'EG' : k.pb === 'USD' ? 'US' : null;
const PUAN_ULKE = { bist100: 'TR', bist30: 'TR', sp500: 'US', nasdaq: 'US', egx30: 'EG' };
function istatistik(id, d) {
  const k = kalem(id), v = d.map(x => x[1]);
  let tepe = v[0], dusus = 0;
  for (const x of v) { tepe = Math.max(tepe, x); dusus = Math.min(dusus, x / tepe - 1); }
  const getiri = v.at(-1) / v[0] - 1;
  const r = v.slice(1).map((x, i) => Math.log(x / v[i])), ort = r.reduce((a, b) => a + b, 0) / r.length;
  const yil = (new Date(d.at(-1)[0]) - new Date(d[0][0])) / 31557600000;
  const sapma = Math.sqrt(r.reduce((a, b) => a + (b - ort) ** 2, 0) / r.length) * Math.sqrt(r.length / yil);
  let h = `<div>Dönem getirisi<b class="${getiri >= 0 ? 'up' : 'down'}">${yuzde(getiri * 100)}</b></div><div>En büyük düşüş<b class="down">${yuzde(dusus * 100)}</b></div>`;
  if (yil >= .5) h += `<div>Yıllık oynaklık (risk)<b>%${sayi(sapma * 100, 1)}</b></div>`;
  const c = tufe[PUAN_ULKE[id] || ULKE(k)];
  if (c && yil >= 2 && !['usdtry', 'eurtry', 'gbptry', 'usdegp', 'egptry'].includes(id)) {
    const son = Math.max(...Object.keys(c).map(Number)), ilk = +d[0][0].slice(0, 4);
    const bitis = [...d].reverse().find(x => +x[0].slice(0, 4) <= son);
    if (c[ilk] && bitis && son > ilk) {
      const reel = bitis[1] / v[0] / (c[son] / c[ilk]) - 1;
      h += `<div>Enflasyon sonrası (${ilk}–${son}, yaklaşık)<b class="${reel >= 0 ? 'up' : 'down'}">${yuzde(reel * 100)}</b></div>`;
    }
  }
  return h;
}

async function grafik(id) {
  const kutu = $('#grafik');
  if (!kutu) return;
  const k = kalem(id), ar = aralik, d = await seri(id, ar);
  if (!kutu.isConnected || ar !== aralik) return;
  const log = d.length > 1 && Math.max(...d.map(x => x[1])) / Math.min(...d.map(x => x[1])) > 20;
  const pts = cizgi(d, '', 600, 200, log);
  kutu.innerHTML = `<div class="row"><h2>${k.ad} — geçmiş</h2><div class="ranges">${ARALIK.map(a => `<b data-ar="${a[0]}" tabindex="0" class="${a[0] === ar ? 'on' : ''}">${a[0]}</b>`).join('')}</div></div>
   ${d.length > 1 ? `<div class="tip">${fiyat(d.at(-1)[1], k.pb)}</div>
   <div class="kutu"><svg class="chart" viewBox="0 0 600 200" preserveAspectRatio="none">
    <g stroke="#233049"><path d="M0 40H600M0 90H600M0 140H600M0 190H600"/></g>
    <path fill="#e8b64c22" d="M${pts.split(' ').join('L')}L600 200H0z"/><polyline fill="none" stroke="#e8b64c" stroke-width="2.5" vector-effect="non-scaling-stroke" points="${pts}"/></svg></div>
   <div class="axis"><span>${tarih(d[0][0])}</span><span>${log ? 'logaritmik ölçek' : ''}</span><span>${tarih(d.at(-1)[0])}</span></div>
   <div class="stats">${istatistik(id, d)}</div>` : '<p class="not">Bu aralık için veri yok.</p>'}
   <p class="not">Son fiyat: ${zaman(k.t)} · Kaynak: ${canli[id] ? canli[id].kaynak : 'Yahoo Finance (gecikmeli olabilir)'}${ar === '50Y' || ar === 'Tümü' ? ` · Verinin başladığı tarih: ${d[0] ? tarih(d[0][0]) : '—'}` : ''}
   ${k.hesap ? '<br>Hesaplanan değerdir (ons fiyatı × kur), kuyumcu fiyatı değildir.' : ''}${['usdtry', 'usdegp', 'gramaltin', 'gramegp', 'egptry'].includes(id) ? '<br>2005 öncesi kurlar yıllık ortalamadır (Dünya Bankası); eski TL, yeni TL’ye çevrilmiştir.' : ''}</p>`;
  const svg = kutu.querySelector('svg.chart');
  if (svg) svg.onpointermove = svg.onpointerdown = e => {
    const r = svg.getBoundingClientRect(), x = d[Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * (d.length - 1))];
    kutu.querySelector('.tip').textContent = `${tarih(x[0])}  ·  ${fiyat(x[1], k.pb)}`;
  };
}

/* ---------- dönem getirileri ---------- */
const DONEM = ['Günlük', 'Haftalık', 'Aylık', '3 Ay', '6 Ay', 'Yıllık'];
let sira = { s: 0, yon: -1 };
function donemGetiri(k, ay) {
  const t = new Date();
  t.setMonth(t.getMonth() - ay);
  const h = t.toISOString().slice(0, 10), tolerans = new Date(+t + 10 * 864e5).toISOString().slice(0, 10);
  const x = [...k.g].reverse().find(y => y[0] <= h) || (k.g[0] && k.g[0][0] <= tolerans ? k.g[0] : null);
  return x ? (k.p / x[1] - 1) * 100 : null;
}
// Sıra DONEM ile aynı: günlük, haftalık, sonra ay sayısı
function getiri(k, i) {
  if (i === 0) return k.ch ?? null;
  if (i === 1) {
    const once = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
    const bas = [...k.g].reverse().find(x => x[0] <= once);
    return bas ? (k.p / bas[1] - 1) * 100 : null;
  }
  return donemGetiri(k, [1, 3, 6, 12][i - 2]);
}
function donemTablo(ids) {
  const satir = ids.map(id => { const k = kalem(id); return { k, v: getiri(k, sira.s) }; })
    .sort((a, b) => a.v == null ? 1 : b.v == null ? -1 : (a.v - b.v) * sira.yon);
  const hucre = v => v == null ? '<span class="sub">—</span>' : `<span class="${v >= 0 ? 'up' : 'down'}">${v >= 0 ? '▲' : '▼'} ${yuzde(v)}</span>`;
  return `<div class="card block"><h2>Dönem analizi</h2><div class="secim suzgec">${DONEM.map((ad, i) => `<button data-sirala="${i}" class="${sira.s === i ? 'ana' : ''}">${ad}</button>`).join('')}</div>
    <table class="donem">${satir.map(s => `<tr><td>${s.k.ad}<br><span class="sub">${fiyat(s.k.p, s.k.pb)}</span></td><td>${hucre(s.v)}</td></tr>`).join('')}</table>
    <p class="not">${sira.yon < 0 ? 'En çok yükselen üstte' : 'En çok düşen üstte'}. Seçili düğmeye tekrar basınca sıra değişir.</p></div>`;
}

/* ---------- Bana Özel ---------- */
const kur = pb => pb === 'USD' ? kalem('usdtry')?.p : pb === 'EGP' ? kalem('egptry')?.p : 1;
const PB_ENDEKS = { sp500: 'USD', nasdaq: 'USD', egx30: 'EGP', bist100: 'TRY', bist30: 'TRY' };
const alinabilir = () => Object.keys(veri.items).filter(id => id !== 'usdegp');
const secenek = ids => ids.map(id => `<option value="${id}">${esc(veri.items[id].ad)}</option>`).join('');

function ozelHesap() {
  const liste = oku('portfoy', []).filter(x => veri.items[x.id]);
  let top = 0, mal = 0, karli = 0;
  const grup = {};
  const satir = liste.map(x => {
    const k = kalem(x.id), f = kur(PB_ENDEKS[x.id] || k.pb), deger = x.adet * k.p * f;
    top += deger;
    if (x.odenen > 0) { mal += x.odenen; karli += deger; }
    grup[k.grup] = (grup[k.grup] || 0) + deger;
    return { x, k, deger };
  });
  return { liste, top, mal, karli, grup, satir };
}
const RENK = { altin: '#e8b64c', doviz: '#4c8dff', hisse: '#2fcf8a', kripto: '#a879ff', fon: '#ff8a5c' };
function dagilim() {
  const o = ozelHesap();
  if (!o.liste.length) return '<p class="not">Henüz kayıt yok. “Bana Özel” sayfasından paranızı ekleyin.</p>';
  let a = 0;
  const dil = Object.entries(o.grup).map(([g, v]) => `${RENK[g]} ${a / o.top * 100}% ${(a += v) / o.top * 100}%`);
  const kz = o.mal ? (o.karli / o.mal - 1) * 100 : null;
  return `<div class="row" style="margin-top:12px"><div class="donut" style="background:conic-gradient(${dil})"><span><div>${kz == null ? `${sayi(o.top, 0)} ₺` : `${kz >= 0 ? 'Kâr' : 'Zarar'}<br><em class="${kz >= 0 ? 'up' : 'down'}" style="font-style:normal">%${sayi(Math.abs(kz), 1)}</em>`}</div></span></div>
    <div class="leg">${Object.entries(o.grup).map(([g, v]) => `<div><i style="background:${RENK[g]}"></i>${SAYFA[g][0]}<b>%${sayi(v / o.top * 100, 0)}</b></div>`).join('')}</div></div>
    <p class="not">Toplam değer: <b>${sayi(o.top, 0)} ₺</b> ${o.mal ? ` · Ödenen: ${sayi(o.mal, 0)} ₺` : ''}</p>`;
}
const uyariMetni = u => `${esc(veri.items[u.id]?.ad || u.id)} ${fiyat(u.seviye, veri.items[u.id]?.pb)} ${u.yon === 'ust' ? 'üstüne çıkarsa' : 'altına inerse'}`;
function uyarilar(silinebilir) {
  const l = oku('uyari', []);
  return l.length ? l.map((u, i) => `<div class="alert">${ikon('bell')}<span style="flex:1">${uyariMetni(u)}</span>${silinebilir ? `<button data-usil="${i}">Sil</button>` : ''}</div>`).join('') : '<p class="not">Uyarı yok.</p>';
}
let calan = new Set();
function uyariKontrol() {
  for (const u of oku('uyari', [])) {
    const k = kalem(u.id), a = JSON.stringify(u);
    if (!k || calan.has(a) || !(u.yon === 'ust' ? k.p >= u.seviye : k.p <= u.seviye)) continue;
    calan.add(a);
    const el = document.createElement('div');
    el.textContent = `Uyarı: ${k.ad} şu an ${fiyat(k.p, k.pb)}`;
    el.onclick = () => el.remove();
    $('#toast').append(el);
  }
}

async function alsaydim() {
  const f = $('#als'), id = f.id_.value, tutar = +f.tutar.value, ay = f.ay.value, sonuc = $('#als-sonuc');
  if (!(tutar > 0) || !ay) return sonuc.textContent = 'Tutar ve tarih girin.';
  const pb = PB_ENDEKS[id] || veri.items[id].pb;
  const s = await uzunSeri(id), usd = await uzunSeri('usdtry'), egp = await uzunSeri('egptry');
  const bul = d => d.find(x => x[0] === ay)?.[1];
  const f0 = pb === 'USD' ? bul(usd) : pb === 'EGP' ? bul(egp) : 1, p0 = bul(s);
  if (!p0 || !f0) return sonuc.textContent = `Bu tarih için veri yok. Veri başlangıcı: ${s[0] ? tarih(s[0][0]) : '—'}`;
  const bugun = tutar / (p0 * f0) * kalem(id).p * kur(pb);
  let h = `${tarih(ay)} ayında ${sayi(tutar, 0)} ₺ ile alsaydınız bugün yaklaşık <b class="${bugun >= tutar ? 'up' : 'down'}">${sayi(bugun, 0)} ₺</b> ederdi.`;
  const c = tufe.TR, yil = +ay.slice(0, 4);
  if (c && c[yil]) {
    const son = Math.max(...Object.keys(c).map(Number));
    if (son > yil) h += `<br>Karşılaştırma: ${yil} yılındaki ${sayi(tutar, 0)} ₺, Türkiye enflasyonuna göre ${son} yılında ${sayi(tutar * c[son] / c[yil], 0)} ₺ eder.`;
  }
  if (yil < 2005) h += '<br>Buradaki ₺ bugünkü yeni TL’dir (1 yeni TL = 1.000.000 eski TL); eski yıllarda bu çok büyük bir paraydı.';
  sonuc.innerHTML = h + '<br>Temettü, vergi ve komisyon hesaba katılmaz. Geçmiş getiri geleceği göstermez.';
}

const SEKME = { birikim: 'Birikimim', gecmis: 'Geçmişte alsaydım', uyari: 'Uyarılar' };
let sekme = 'birikim';
// Altın her listede ilk sırada
const altinOnce = ids => ['gramaltin', 'usdtry', 'eurtry', ...ids.filter(i => !['gramaltin', 'usdtry', 'eurtry'].includes(i))].filter(i => veri.items[i]);
const birim = id => id.startsWith('gram') ? 'gram' : 'adet';

// Kripto yalnız eklenmişse görünür
const BOLUM = { altin: 'Altın', doviz: 'Döviz', hisse: 'Hisse senedi', fon: 'Fon', kripto: 'Kripto' };
function bolumKart(o, g, ad) {
  const sira = o.satir.map((s, i) => [s, i]).filter(([s]) => s.k.grup === g);
  if (g === 'kripto' && !sira.length) return '';
  return `<div class="card block bolum"><div class="bas">${ikon(SAYFA[g][2])}<h2>${ad}</h2><b>${sayi(sira.reduce((t, [s]) => t + s.deger, 0), 0)} ₺</b></div>
    ${sira.map(([s, i]) => `<div class="kalem"><div><b>${esc(s.k.ad)}</b><span class="sub">${sayi(s.x.adet, 6)} ${birim(s.x.id)}</span></div>
      <div class="sag"><b>${sayi(s.deger, 0)} ₺</b>${s.x.odenen > 0 ? `<span class="${s.deger >= s.x.odenen ? 'up' : 'down'}">${yuzde((s.deger / s.x.odenen - 1) * 100)}</span>` : ''}</div><button data-psil="${i}" aria-label="Sil">✕</button></div>`).join('')}</div>`;
}
// Ekle kutusundaki seçenekler de aynı başlıklarla
const gruplu = ids => Object.entries(BOLUM).map(([g, ad]) => `<optgroup label="${ad}">${secenek(ids.filter(i => kalem(i).grup === g))}</optgroup>`).join('');
function birikimKart() {
  const o = ozelHesap(), ids = altinOnce(alinabilir());
  const kz = o.mal ? o.karli - o.mal : null;
  return `<div class="card block toplam"><span class="sub">Toplam birikimim</span><b>${sayi(o.top, 0)} ₺</b>
    ${kz == null ? '' : `<span class="${kz >= 0 ? 'up' : 'down'}">${kz >= 0 ? 'Kâr' : 'Zarar'}: ${sayi(Math.abs(kz), 0)} ₺ (${yuzde(kz / o.mal * 100)})</span>`}</div>
  ${Object.entries(BOLUM).map(([g, ad]) => bolumKart(o, g, ad)).join('')}
  <div class="card"><h2>Ekle</h2><form id="ekle" class="form"><select name="id_" aria-label="Ne aldınız">${gruplu(ids)}</select><input name="adet" type="number" step="any" min="0" placeholder="Miktar" required><input name="odenen" type="number" step="any" min="0" placeholder="Ödediğim ₺"><button class="ana">Ekle</button></form><p id="anlik" class="tip"></p></div>`;
}
function ozelSayfa() {
  const ids = altinOnce(alinabilir());
  const govde = sekme === 'birikim' ? birikimKart()
    : sekme === 'gecmis' ? `<div class="card"><h2>Geçmişte alsaydım?</h2>
      <form id="als" class="form"><select name="id_" aria-label="Ne alsaydım">${secenek(ids.filter(i => i !== 'egx30'))}</select><input name="tutar" type="number" min="1" value="100000" aria-label="Tutar (₺)"><input name="ay" type="month" min="1970-01" value="${new Date().getFullYear() - 5}-01" aria-label="Ne zaman"><button class="ana">Hesapla</button></form>
      <p id="als-sonuc" class="sonuc"></p></div>`
    : `<div class="card"><h2>Fiyat uyarılarım</h2>${uyarilar(true)}
      <form id="uyar" class="form"><select name="id_" aria-label="Fiyat">${secenek(altinOnce(Object.keys(veri.items)))}</select><select name="yon" aria-label="Yön"><option value="alt">altına inerse</option><option value="ust">üstüne çıkarsa</option></select><input name="seviye" type="number" step="any" min="0" placeholder="Fiyat" required><button class="ana">Uyarı ekle</button></form>
      <p class="not">Uyarılar yalnız site açıkken çalışır.</p></div>`;
  return `<div class="dar"><div class="secim block">${Object.entries(SEKME).map(([k, v]) => `<button data-sekme="${k}" class="${k === sekme ? 'ana' : ''}">${v}</button>`).join('')}</div>${govde}
    <p class="not">${ikon('user')} Bilgileriniz yalnız bu cihazda saklanır; bu cihazı kullanan herkes görebilir.</p>
    <p class="not"><button id="indir">Yedeği indir</button> <button id="yukle">Yedekten yükle</button><input id="dosya" type="file" accept=".json" hidden></p></div>`;
}

/* ---------- tüm hisseler (TradingView'in hazır tablosu) ---------- */
// Tablo #icerik dışında durur; fiyatlar yenilenirken yeniden yüklenmez.
const PIYASA = { turkey: 'Türkiye', egypt: 'Mısır', america: 'ABD' };
const SIRA = { general: 'Tümü', top_gainers: 'En çok yükselen', top_losers: 'En çok düşen' };
let piyasa = 'turkey', siralama = 'general', tumHazir = false;
function tumHisseGoster(acik) {
  const kutu = $('#tum');
  kutu.hidden = !acik;
  if (acik && !tumHazir) tumHisseCiz();
}
function tumHisseCiz() {
  tumHazir = true;
  const dugme = (liste, ad, secili) => `<div class="secim">${Object.entries(liste).map(([k, v]) => `<button data-${ad}="${k}" class="${k === secili ? 'ana' : ''}">${v}</button>`).join('')}</div>`;
  $('#tum').innerHTML = `<div class="card block"><h2>Tüm hisseler</h2>${dugme(PIYASA, 'piyasa', piyasa)}${dugme(SIRA, 'liste', siralama)}
    <div class="tv"><div class="tradingview-widget-container"><div class="tradingview-widget-container__widget"></div></div></div>
    <p class="not">Tablo <a href="https://tr.tradingview.com/" target="_blank" rel="noopener">TradingView</a> tarafından sağlanır; yüklenmesi biraz sürebilir. Sütun başlığına basınca sıralar, yana kaydırınca dönem getirileri görünür. Türkiye’de haftalık ve 1 aylık sütunlar boş gelir.</p></div>`;
  const sc = document.createElement('script');
  sc.src = 'https://s3.tradingview.com/external-embedding/embed-widget-screener.js';
  sc.async = true;
  sc.textContent = JSON.stringify({ width: '100%', height: '100%', market: piyasa, defaultScreen: siralama, defaultColumn: 'performance', showToolbar: true, colorTheme: 'dark', locale: 'tr', isTransparent: true });
  $('#tum .tradingview-widget-container').append(sc);
}

/* ---------- çizim ---------- */
const IZLE = ['eurtry', 'usdegp', 'ons', 'sp500', 'egx30', 'eth'];
function ciz() {
  const s = sayfa();
  $('#menu').innerHTML = `<a class="logo" href="#ozet">${MARKA}</a>` + Object.entries(SAYFA).map(([k, v]) => `<a href="#${k}" class="${k === s ? 'on' : ''} ${k === 'ozel' ? 'sep' : ''}">${ikon(v[2])}${v[0]}</a>`).join('');
  $('#baslik').textContent = SAYFA[s]?.[1] || METIN[s][0];
  tumHisseGoster(s === 'hisse');
  if (METIN[s]) { $('#guncel').textContent = ''; $('#icerik').innerHTML = `<div class="card metin">${METIN[s][1]}</div>`; return; }
  if (!veri.t) return;
  $('#guncel').textContent = `Fiyat dosyası: ${zaman(veri.t)}${Date.now() / 1000 - veri.t > 3600 ? ' — güncel değil!' : ''}`;
  const ic = $('#icerik');
  if (s === 'ozet') {
    secili.ozet ||= 'gramaltin';
    ic.innerHTML = `${filtre()}<section class="cards">${['bist100', 'gramaltin', 'usdtry', 'spy', 'btc'].map(i => kart(i)).join('')}</section>
     <section class="grid"><div class="card" id="grafik"></div><div class="card"><h2>Takip listem</h2><table>${IZLE.map(i => { const k = kalem(i); return k ? `<tr><td>${k.ad}</td><td>${fiyat(k.p, k.pb)}</td><td>${degisim(k.ch)}</td></tr>` : ''; }).join('')}</table></div></section>
     <section class="grid"><div class="card"><h2>Param nerede?</h2>${dagilim()}</div><div class="card"><h2>Uyarılarım</h2>${uyarilar()}</div></section>`;
  } else if (s === 'ozel') {
    ic.innerHTML = ozelSayfa();
  } else {
    const ids = Object.keys(veri.items).filter(i => veri.items[i].grup === s);
    if (!ids.includes(secili[s])) secili[s] = ids[0];
    ic.innerHTML = `${filtre()}<section class="cards liste">${ids.map(i => kart(i, true)).join('')}</section>${donemTablo(ids)}<div class="card" id="grafik"></div>
     ${s === 'fon' ? '<p class="not">Bunlar ABD’de işlem gören fonlardır. Türkiye fonları (TEFAS) otomatik veri alımına izin vermediği için henüz eklenemedi.</p>' : ''}`;
  }
  grafik(secili[s]);
}
// Otomatik yenilemede form dolduran kişinin yazdıkları silinmesin.
function tazele() {
  uyariKontrol();
  if (sayfa() !== 'ozel' && !METIN[sayfa()]) ciz();
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-sekme],[data-piyasa],[data-liste],[data-kd],[data-sirala],[data-sec],[data-ar],[data-psil],[data-usil],#indir,#yukle');
  if (!t) return;
  if (t.dataset.sekme) { sekme = t.dataset.sekme; ciz(); }
  else if (t.dataset.piyasa) { piyasa = t.dataset.piyasa; tumHisseCiz(); }
  else if (t.dataset.liste) { siralama = t.dataset.liste; tumHisseCiz(); }
  else if (t.dataset.kd) { kartDonem = +t.dataset.kd; ciz(); }
  else if (t.dataset.sirala) { const s = +t.dataset.sirala; sira = { s, yon: sira.s === s ? -sira.yon : -1 }; ciz(); }
  else if (t.dataset.sec) { secili[sayfa()] = t.dataset.sec; ciz(); $('#grafik').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  else if (t.dataset.ar) { aralik = t.dataset.ar; grafik(secili[sayfa()]); }
  else if (t.dataset.psil) { if (!confirm('Bu kayıt silinsin mi?')) return; const l = oku('portfoy', []).filter(x => veri.items[x.id]); l.splice(+t.dataset.psil, 1); yaz('portfoy', l); ciz(); }
  else if (t.dataset.usil) { const l = oku('uyari', []); l.splice(+t.dataset.usil, 1); yaz('uyari', l); ciz(); }
  else if (t.id === 'yukle') $('#dosya').click();
  else {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ portfoy: oku('portfoy', []), uyari: oku('uyari', []) })], { type: 'application/json' }));
    a.download = 'finans_yedek.json';
    a.click();
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('[data-kd],[data-sec],[data-ar]')) e.target.click(); });
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === 'als') return alsaydim();
  if (f.id === 'ekle' && +f.adet.value > 0 && +f.odenen.value >= 0) yaz('portfoy', [...oku('portfoy', []), { id: f.id_.value, adet: +f.adet.value, odenen: +f.odenen.value }]);
  if (f.id === 'uyar' && +f.seviye.value > 0) yaz('uyari', [...oku('uyari', []), { id: f.id_.value, yon: f.yon.value, seviye: +f.seviye.value }]);
  ciz(); uyariKontrol();
});
// Miktar yazılırken bugünkü değeri hemen göster.
function anlik() {
  const f = $('#ekle'), p = $('#anlik');
  if (!f || !p) return;
  const k = kalem(f.id_.value), adet = +f.adet.value;
  p.textContent = k && adet > 0 ? `Bugünkü değeri: ${sayi(adet * k.p * kur(PB_ENDEKS[f.id_.value] || k.pb), 0)} ₺  ·  “Ekle” ile kaydedin` : '';
}
document.addEventListener('input', e => { if (e.target.closest('#ekle')) anlik(); });
document.addEventListener('change', async e => {
  if (e.target.id !== 'dosya' || !e.target.files[0]) return;
  try {
    const y = JSON.parse(await e.target.files[0].text());
    const p = y.portfoy.filter(x => typeof x.id === 'string' && x.adet > 0 && x.odenen >= 0);
    const u = y.uyari.filter(x => typeof x.id === 'string' && x.id in veri.items && x.seviye > 0);
    if (!confirm('Bu cihazdaki kayıtların yerine yedek yüklensin mi?')) return;
    yaz('portfoy', p); yaz('uyari', u); ciz();
  } catch (err) { alert('Bu dosya okunamadı.'); }
});
addEventListener('hashchange', () => { ciz(); scrollTo(0, 0); });

async function yukle() {
  try {
    const r = await fetch('veri/son.json', { cache: 'no-store' });
    if (!r.ok) throw 0;
    const yeni = await r.json();
    if (yeni.t !== veri.t) { gecmis = {}; veri = yeni; return true; }
  } catch (e) { if (!veri.t) $('#guncel').textContent = 'Veriler alınamadı. İnternet bağlantısını kontrol edin.'; }
  return false;
}
async function kriptoCanli() {
  try {
    const r = await fetch('https://api.binance.com/api/v3/ticker/24hr?symbols=' + encodeURIComponent(JSON.stringify(Object.values(BINANCE))));
    const l = await r.json(), t = Math.floor(Date.now() / 1000);
    for (const [id, s] of Object.entries(BINANCE)) {
      const x = l.find(y => y.symbol === s);
      if (x) canli[id] = { p: +x.lastPrice, ch: +(+x.priceChangePercent).toFixed(2), t, kaynak: 'Binance (anlık, son 24 saat değişimi)' };
    }
    return true;
  } catch (e) { for (const id in BINANCE) delete canli[id]; return false; }
}

(async () => {
  ciz();
  await Promise.all([yukle(), fetch('veri/tufe.json').then(r => r.json()).then(j => tufe = j).catch(() => {}), kriptoCanli()]);
  ciz(); uyariKontrol();
  // Grafik üzerinde gezinirken sayfa yeniden çizilmesin.
  setInterval(async () => { if (!document.hidden && await kriptoCanli() && ['kripto', 'ozet'].includes(sayfa()) && !document.querySelector('.kutu:hover')) tazele(); }, 15000);
  setInterval(async () => { if (await yukle()) tazele(); }, 60000);
})();
