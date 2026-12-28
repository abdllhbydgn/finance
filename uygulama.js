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
const GRUP = `<div class="grup"><b>NSCS GRUP</b><div><a href="https://www.nscstr.com/" target="_blank" rel="noopener" title="nscstr.com"><img src="data:image/png;base64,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" alt="NSCS"></a><a href="https://arabic.nscstr.com/" target="_blank" rel="noopener" title="Arapça Öğren"><img class="ar" src="data:image/png;base64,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" alt="Arapça Öğren"></a><a class="fin" href="#ozet" title="NSCS Finans">${MARKA}</a><a href="https://www.linkedin.com/in/abdullahbaydogan/" target="_blank" rel="noopener" title="LinkedIn" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a><a href="https://www.instagram.com/abdullah_baydogan/" target="_blank" rel="noopener" title="Instagram" aria-label="Instagram"><svg viewBox="0 0 24 24"><path fill="#E4405F" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a><a href="https://www.facebook.com/Abdullah.Baydogan" target="_blank" rel="noopener" title="Facebook" aria-label="Facebook"><svg viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a><a href="https://wa.me/201206403742" target="_blank" rel="noopener" title="WhatsApp" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></a></div></div>`;
document.getElementById('altbilgi').innerHTML = `<div class="ab-ust"><div><div class="logo">${MARKA}</div><p>Piyasaları sade bir ekranda izleyin.</p></div>
  <div><b>Kurumsal</b>${Object.entries(METIN).filter(([k]) => k !== 'iletisim').map(([k, v]) => `<a href="#${k}">${v[0]}</a>`).join('')}</div>
  <div><b>İletişim</b><p>${POSTA}</p><p>${TELEFON}</p></div></div>
  <p class="ab-alt">© 2026 NSCS · Bilgilendirme amaçlıdır, yatırım tavsiyesi değildir.</p>${GRUP}`;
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
// Kart olarak yalnız öne çıkanlar; tamamı aşağıdaki aranabilir listede
const ONE_CIKAN = { hisse: ['bist100', 'bist30', 'thy', 'aselsan', 'garanti', 'ktlev', 'sp500', 'nasdaq'], fon: ['spy', 'qqq', 'vt', 'gld', 'gldtr', 'zpx30'] };
const ALTIN_SIRA = ['gramaltin', 'ceyrek', 'yarim', 'tam', 'cumhuriyet', 'gram22', 'gram14', 'gramegp', 'ons', 'gramgumus', 'onsgumus'];
let ara = '';
const kucuk = s => s.toLocaleLowerCase('tr').replace(/ı/g, 'i');
function suz() {
  document.querySelectorAll('.donem tr').forEach(r => r.hidden = !kucuk(r.cells[0].textContent).includes(kucuk(ara)));
}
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
  const satir = ids.map(id => { const k = kalem(id); return { id, k, v: getiri(k, sira.s) }; })
    .sort((a, b) => a.v == null ? 1 : b.v == null ? -1 : (a.v - b.v) * sira.yon);
  const hucre = v => v == null ? '<span class="sub">—</span>' : `<span class="${v >= 0 ? 'up' : 'down'}">${v >= 0 ? '▲' : '▼'} ${yuzde(v)}</span>`;
  return `<div class="card block"><h2>Dönem analizi</h2><div class="secim suzgec">${DONEM.map((ad, i) => `<button data-sirala="${i}" class="${sira.s === i ? 'ana' : ''}">${ad}</button>`).join('')}</div>
    ${ids.length > 12 ? `<input id="ara" type="search" placeholder="Ara (ad veya kod)" aria-label="Ara" value="${esc(ara)}">` : ''}<div class="${ids.length > 12 ? 'uzun' : ''}"><table class="donem">${satir.map(s => `<tr data-sec="${s.id}"><td>${s.k.ad}<br><span class="sub">${fiyat(s.k.p, s.k.pb)}</span></td><td>${hucre(s.v)}</td></tr>`).join('')}</table></div>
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

// Aynı 100.000 ₺ ile geçmişte ne olurdu: sonuç, yıllık ortalama ve en büyük düşüş. Al-sat tavsiyesi üretmez.
async function karsilastir() {
  const bas = String(new Date().getFullYear() - yil) + new Date().toISOString().slice(4, 7);
  const kur$ = new Map(await uzunSeri('usdtry'));
  const sonuc = [];
  for (const [id, ad] of [['gramaltin', 'Altın'], ['usdtry', 'Dolar'], ['eurtry', 'Euro'], ['bist100', 'BIST 100 (hisse)'], ['sp500', 'ABD hisseleri (S&P 500)']]) {
    const dolar = PB_ENDEKS[id] === 'USD';
    const d = (await uzunSeri(id)).filter(x => x[0] >= bas).map(x => [x[0], x[1] * (dolar ? kur$.get(x[0]) : 1)]).filter(x => x[1] > 0);
    if (!d.length || d[0][0] > bas || !kalem(id)) continue;
    const deger = [...d.map(x => x[1]), kalem(id).p * (dolar ? kur('USD') : 1)];
    let tepe = 0, dusus = 0;
    for (const x of deger) { tepe = Math.max(tepe, x); dusus = Math.max(dusus, 1 - x / tepe); }
    const kat = deger.at(-1) / deger[0];
    sonuc.push({ ad, tl: 1e5 * kat, yillik: (kat ** (1 / yil) - 1) * 100, dusus: dusus * 100 });
  }
  const el = $('#karsi');
  if (!el) return;
  if (!sonuc.length) return el.innerHTML = '<p class="not">Bu süre için veri yok.</p>';
  sonuc.sort((a, b) => b.tl - a.tl);
  const sakin = sonuc.reduce((a, b) => b.dusus < a.dusus ? b : a);
  const c = tufe.TR || {}, ilk = new Date().getFullYear() - yil, son = Math.max(...Object.keys(c).map(Number));
  const enf = c[ilk] && son > ilk ? `<p class="not">Enflasyon: ${ilk} yılındaki 100.000 ₺, ${son} yılında ${sayi(1e5 * c[son] / c[ilk], 0)} ₺ ediyordu (resmi veri ${son} sonuna kadar).</p>` : '';
  el.innerHTML = `<p class="sonuc">${yil} yılda en çok artan: <b>${sonuc[0].ad}</b>. En az sarsılan: <b>${sakin.ad}</b>.</p>
    ${sonuc.map(s => `<div class="kalem"><div><b>${s.ad}</b><span class="sub">Yılda ortalama ${yuzde(s.yillik)} · En büyük düşüş %${sayi(s.dusus, 0)}</span></div><div class="sag"><b>${sayi(s.tl, 0)} ₺</b></div></div>`).join('')}
    <p class="not">${yil} yıl önce yatırılan 100.000 ₺’nin bugünkü yaklaşık karşılığı. Aylık veriyle hesaplanır; temettü, vergi ve makas yoktur.</p>${enf}
    <p class="not">Bu bir al-sat tavsiyesi değildir. Geçmiş getiri geleceği göstermez.</p>`;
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

let yil = 5;
const SEKME = { birikim: 'Birikimim', karsi: 'Karşılaştır', gecmis: 'Geçmişte alsaydım', uyari: 'Uyarılar' };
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
    : sekme === 'karsi' ? `<div class="card"><h2>Geçmiş veriye göre karşılaştırma</h2><div class="secim suzgec">${[1, 3, 5, 10, 20].map(y => `<button data-yil="${y}" class="${y === yil ? 'ana' : ''}">${y} yıl</button>`).join('')}</div><div id="karsi"><p class="not">Hesaplanıyor…</p></div></div>`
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
    if (sekme === 'karsi') karsilastir();
  } else {
    const ids = Object.keys(veri.items).filter(i => veri.items[i].grup === s);
    if (s === 'altin') ids.sort((a, b) => ALTIN_SIRA.indexOf(a) - ALTIN_SIRA.indexOf(b));
    const kartlar = ONE_CIKAN[s] ? ONE_CIKAN[s].filter(i => veri.items[i]) : ids;
    const odak = document.activeElement?.id === 'ara', kaydir = $('.uzun')?.scrollTop || 0;
    if (!ids.includes(secili[s])) secili[s] = ids[0];
    ic.innerHTML = `${filtre()}<section class="cards liste">${kartlar.map(i => kart(i, true)).join('')}</section>${donemTablo(ids)}<div class="card" id="grafik"></div>
     ${s === 'fon' ? '<p class="not">Borsada işlem gören fonlardır (Türkiye BYF ve ABD). TEFAS yatırım fonları otomatik veri alımına izin vermediği için eklenemedi.</p>' : ''}`;
    if (s === 'altin') ic.insertAdjacentHTML('beforeend', '<p class="not">Çeyrek, yarım, tam, Cumhuriyet, 22 ve 14 ayar fiyatları has altın değeridir; kuyumcu fiyatı işçilik ve alış-satış farkı yüzünden daha yüksek olur.</p>');
    suz();
    if ($('.uzun')) $('.uzun').scrollTop = kaydir;
    if (odak) $('#ara')?.focus();
  }
  grafik(secili[s]);
}
// Otomatik yenilemede form dolduran kişinin yazdıkları silinmesin.
function tazele() {
  uyariKontrol();
  if (sayfa() !== 'ozel' && !METIN[sayfa()]) ciz();
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-yil],[data-sekme],[data-piyasa],[data-liste],[data-kd],[data-sirala],[data-sec],[data-ar],[data-psil],[data-usil],#indir,#yukle');
  if (!t) return;
  if (t.dataset.yil) { yil = +t.dataset.yil; ciz(); }
  else if (t.dataset.sekme) { sekme = t.dataset.sekme; ciz(); }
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
document.addEventListener('input', e => { if (e.target.closest('#ekle')) anlik(); if (e.target.id === 'ara') { ara = e.target.value; suz(); } });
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
