// Alt bilgi ve bilgi sayfaları
const POSTA = ['info@nscstr.com', 'abdullah.baydogan@nscstr.com'].map(m => `<a href="mailto:${m}">${m}</a>`).join('<br>');
const TELEFON = '<a href="https://wa.me/201206403742" dir="ltr">+20 120 640 37 42</a> (Mısır, WhatsApp)<br><a href="tel:+905424177714" dir="ltr">+90 542 417 77 14</a> (Türkiye)';
const LOGO = '<svg class="logo-im" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#e8b64c"/><g fill="#0b1220"><rect x="7" y="19" width="4.5" height="6" rx="1.5"/><rect x="13.75" y="15" width="4.5" height="10" rx="1.5"/><rect x="20.5" y="11" width="4.5" height="14" rx="1.5"/></g><path d="M7 13.5L13 9l4 2.500L24 6" fill="none" stroke="#0b1220" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const MARKA = '<span class="marka"><img src="veri/logo/l1.png" alt="NSCS-F"><small>Finans</small></span>';
const METIN = {
  hakkimizda: ['Hakkımızda', `<p>NSCS Finans; hisse, altın, döviz, fon ve kripto fiyatlarını tek ekranda, sade bir dille izlemek için hazırlanmış kişisel bir takip sitesidir.</p>
    <h2>Ne yapar?</h2><p>Güncel fiyatları ve geçmiş grafikleri gösterir, dönem getirilerini karşılaştırır ve girdiğiniz birikimin bugünkü değerini hesaplar.</p>
    <h2>Ne yapmaz?</h2><p>Alım satım yapmaz, para tutmaz ve yatırım tavsiyesi vermez.</p>`],
  gizlilik: ['KVKK ve Gizlilik', `<p>Sorumlu: NSCS. Başvuru için aşağıdaki iletişim adreslerini kullanabilirsiniz.</p>
    <h2>Hangi bilgiler tutulur?</h2><p>Üyelik ve form yoktur. “Bana Özel” bölümüne yazdığınız birikim yalnız kendi cihazınızın tarayıcısında saklanır; bize gönderilmez. Bu bilgileri göremeyiz.</p>
    <h2>Başka kimlerle bağlantı kurulur?</h2><p>Site GitHub Pages üzerinde barınır; sayfayı açtığınızda barındırma hizmeti IP adresiniz gibi teknik bilgileri kaydedebilir. Anlık kripto fiyatları tarayıcınızdan doğrudan Binance’e istek gönderilerek alınır; Binance de IP adresinizi görür.</p>
    <h2>Haklarınız</h2><p>6698 sayılı KVKK’nın 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme haklarınız vardır. Cihazınızdaki kayıtları tarayıcının site verilerini temizleyerek siz de silebilirsiniz.</p>`],
  cerez: ['Çerezler', '<p>Sitenin kendisi çerez, reklam veya ziyaretçi izleme aracı kullanmaz. Girdiğiniz bilgiler tarayıcınızın yerel hafızasında tutulur.</p>'],
  sartlar: ['Yasal Uyarı', `<p>Buradaki bilgiler yalnız bilgilendirme içindir, yatırım danışmanlığı kapsamında değildir. Alım satım kararı ve riski size aittir.</p>
    <p>Fiyatlar ücretsiz üçüncü taraf kaynaklardan alınır; gecikmeli, eksik veya hatalı olabilir. İşlem yapmadan önce fiyatı bankanızdan veya aracı kurumunuzdan doğrulayın. Geçmiş getiri geleceği göstermez.</p>`],
  iletisim: ['İletişim', `<h2>E-posta</h2><p>${POSTA}</p><h2>Telefon</h2><p>${TELEFON}</p>`],
};
const GRUP = `<div class="grup"><b>NSCS GROUP</b><div><a href="https://www.linkedin.com/in/abdullahbaydogan/" target="_blank" rel="noopener" title="LinkedIn" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg><span>LinkedIn</span></a><a href="https://www.instagram.com/abdullah_baydogan/" target="_blank" rel="noopener" title="Instagram" aria-label="Instagram"><svg viewBox="0 0 24 24"><path fill="#E4405F" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg><span>Instagram</span></a><a href="https://www.facebook.com/Abdullah.Baydogan" target="_blank" rel="noopener" title="Facebook" aria-label="Facebook"><svg viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg><span>Facebook</span></a><a href="https://wa.me/201206403742" target="_blank" rel="noopener" title="WhatsApp" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg><span>WhatsApp</span></a><a href="https://arabic.nscstr.com/" target="_blank" rel="noopener" title="Arapça Öğren"><img src="veri/logo/l2.png" alt="NSCS Arapça Öğren"><span>Arapça Öğren</span></a><a href="https://directory.nscstr.com/" target="_blank" rel="noopener" title="Firma Rehberi"><img src="veri/logo/l3.png" alt="NSCS Firma Rehberi"><span>Firma Rehberi</span></a><a href="https://www.nscstr.com/" target="_blank" rel="noopener" title="Textile Consulting"><img src="veri/logo/l4.png" alt="NSCS Textile Consulting"><span>Textile Consulting</span></a><a href="https://portal.nscstr.com/" target="_blank" rel="noopener" title="Quality Portal"><img src="veri/logo/l5.png" alt="NSCS Quality Portal"><span>Quality Portal</span></a><a href="#ozet" title="Finans"><img src="veri/logo/l1.png" alt="NSCS Finans"><span>Finans</span></a></div></div>`;
document.getElementById('altbilgi').innerHTML = `<div class="ab-ust"><div><a class="logo" href="#ozet" data-bas title="Ana sayfa">${MARKA}</a><p>Piyasaları sade bir ekranda izleyin.</p></div>
  <div><b>Kurumsal</b>${Object.entries(METIN).filter(([k]) => k !== 'iletisim').map(([k, v]) => `<a href="#${k}">${v[0]}</a>`).join('')}</div>
  <div><b>İletişim</b><p>${POSTA}</p><p>${TELEFON}</p></div></div>
  <p class="ab-alt">© 2026 NSCS · Bilgilendirme amaçlıdır, yatırım tavsiyesi değildir.</p>${GRUP}`;
const SAYFA = {
  ozet: ['Özet', 'Piyasa Özeti', 'home'], bist: ['BIST', 'Borsa İstanbul', 'bist'], hisse: ['Hisse', 'Hisse Senetleri', 'stock'], altin: ['Altın', 'Altın ve Gümüş', 'gold'],
  doviz: ['Döviz', 'Döviz', 'fx'], fon: ['Fonlar', 'Fonlar', 'fund'], kripto: ['Kripto', 'Bitcoin ve Tokenler', 'btc'], ozel: ['Bana Özel', 'Bana Özel', 'user'],
};
const BINANCE = { btc: 'BTCUSDT', eth: 'ETHUSDT', bnb: 'BNBUSDT', sol: 'SOLUSDT', xrp: 'XRPUSDT', ada: 'ADAUSDT', doge: 'DOGEUSDT', avax: 'AVAXUSDT' };
const ARALIK = [['1G', 0], ['1H', 7], ['1A', 31], ['3A', 92], ['6A', 183], ['1Y', 366], ['5Y', 5], ['10Y', 10], ['50Y', 50], ['Tümü', 999]];
let veri = { t: 0, items: {} }, tufe = {}, canli = {}, gecmis = {}, secili = {}, aralik = '1Y';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const oku = (k, v) => { try { return JSON.parse(localStorage.getItem('fin_' + k)) ?? v; } catch (e) { return v; } };
const yaz = (k, v) => localStorage.setItem('fin_' + k, JSON.stringify(v));
const sayi = (v, h) => v.toLocaleString('tr-TR', { maximumFractionDigits: h ?? (Math.abs(v) >= 1000 ? 0 : Math.abs(v) >= 1 ? 2 : 6) });
const SEMBOL = { TRY: ' ₺', USD: ' $', EGP: ' E£', puan: '' };
const fiyat = (v, pb) => sayi(v) + (SEMBOL[pb] ?? '');
const yuzde = v => { const x = Math.round(v * 10) / 10; return `${x < 0 ? '−' : '+'}%${sayi(Math.abs(x), 1)}`; };
const degisim = c => c == null ? '<span class="sub">—</span>' : `<span class="${c >= 0 ? 'up' : 'down'}">${c >= 0 ? '▲' : '▼'} %${sayi(Math.abs(c), 2)}</span>`;
const zaman = t => new Date(t * 1000).toLocaleString('tr-TR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const tarih = s => s.split('-').reverse().join('.');
const ikon = i => `<svg class="ic"><use href="#i-${i}"/></svg>`;
// Borsa İstanbul'un geri kalan hisseleri ayrı dosyadan gelir; geçmişi ancak gerekince indirilir.
let ekler = {};
const KOD_ID = { THYAO: 'thy', ASELS: 'aselsan', GARAN: 'garanti' };
const bul = id => veri.items[id] || ekler[id];
const kalem = id => bul(id) && { ...bul(id), ...canli[id] };
function ekYukle(id) {
  const k = ekler[id];
  if (!k) return Promise.resolve();
  return k.istek ||= fetch(`veri/bist/${k.ek}.json`).then(r => r.ok ? r.json() : Promise.reject()).then(j => { k.g.push(...j.g); k.u = j.u; }).catch(() => { k.istek = null; });
}
const sayfa = () => SAYFA[location.hash.slice(1)] || METIN[location.hash.slice(1)] ? location.hash.slice(1) : 'ozet';

async function uzunSeri(id) {
  if (ekler[id]) return ekler[id].u || [];
  if (!(id in gecmis)) gecmis[id] = await fetch(`veri/g/${id}.json`).then(r => r.ok ? r.json() : []).catch(() => []);
  return gecmis[id];
}
// Günlük geçmiş bir iki gün geriden gelebilir; grafik bugünkü fiyatla bitsin.
const sonEkle = (d, k) => {
  const gun = new Date(k.t * 1000).toISOString().slice(0, 10);
  return d.length && d.at(-1)[0].length === 10 && gun > d.at(-1)[0] ? [...d, [gun, k.p]] : d;
};
async function seri(id, ar) {
  await ekYukle(id);
  const k = kalem(id), gunSay = ARALIK.find(a => a[0] === ar)[1];
  if (ar === '1G') return k.i.length > 1 ? k.i.map(x => [zaman(x[0]), x[1]]) : k.g.slice(-2);
  if (gunSay <= 366 && ar !== '5Y' && ar !== '10Y' && ar !== '50Y') {
    const sinir = new Date(Date.now() - gunSay * 864e5).toISOString().slice(0, 10);
    return sonEkle(k.g.filter(x => x[0] >= sinir), k);
  }
  const u = await uzunSeri(id), sinir = gunSay === 999 ? '' : String(new Date().getFullYear() - gunSay) + new Date().toISOString().slice(4, 7);
  return sonEkle(u.filter(x => x[0] >= sinir), k);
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
  const fk = d.length > 1 ? d.at(-1)[1] - d[0][1] : 0, onceki = k.ch == null ? null : k.p / (1 + k.ch / 100), tl = k.ch == null ? 0 : k.p - onceki;
  const renk = (ar === '1G' ? tl : fk) >= 0 ? '#089981' : '#f23645';
  const kod = k.ek || ({ thy: 'THYAO', aselsan: 'ASELS', garanti: 'GARAN', ktlev: 'KTLEV', bist100: 'XU100', bist30: 'XU030' })[id] || id.toUpperCase();
  const ys = d.map(x => log ? Math.log(x[1]) : x[1]), mn = Math.min(...ys), gen = Math.max(...ys) - mn || 1;
  const yer = v => 197 - ((log ? Math.log(v) : v) - mn) / gen * 194;
  const cizgiVar = ar === '1G' && onceki && yer(onceki) > 0 && yer(onceki) < 200;
  kutu.innerHTML = `<div class="bas-h"><span class="rozet">${kod.slice(0, 2)}</span><div><h2>${esc(k.tam || k.ad)}</h2><p>${k.grup === 'hisse' || k.grup === 'kripto' ? `<em>${kod}</em>` : ''}${k.grup === 'hisse' && (k.pb === 'TRY' || id.startsWith('bist')) ? '<em>BIST</em>' : ''}</p>
     <div class="fy"><b>${fiyat(k.p, k.pb)}</b>${k.ch == null ? '' : `<span class="${tl >= 0 ? 'up' : 'down'}">${tl >= 0 ? '+' : '−'}${sayi(Math.abs(tl), 2)}  ${yuzde(k.ch)}</span>`}</div>
     <p class="sub">${zaman(k.t)} tarihindeki fiyat</p></div></div><div class="ranges">${ARALIK.map(a => `<b data-ar="${a[0]}" tabindex="0" class="${a[0] === ar ? 'on' : ''}">${a[0]}</b>`).join('')}</div></div>
   ${d.length > 1 ? `<div class="tip">${fiyat(d.at(-1)[1], k.pb)}</div>
   <div class="kutu"><svg class="chart" viewBox="0 0 600 200" preserveAspectRatio="none">
    <g stroke="#eceff4" vector-effect="non-scaling-stroke"><path d="M0 40H600M0 90H600M0 140H600M0 190H600"/></g>${cizgiVar ? `<path d="M0 ${yer(onceki)}H600" stroke="#9598a1" stroke-dasharray="2 4" fill="none"/>` : ''}
    <path fill="${renk}1f" d="M${pts.split(' ').join('L')}L600 200H0z"/><polyline fill="none" stroke="${renk}" stroke-width="1.8" vector-effect="non-scaling-stroke" points="${pts}"/></svg><div class="yek">${[1, .66, .33, 0].map(o => { const v = mn + gen * o; return `<span>${sayi(log ? Math.exp(v) : v, (log ? Math.exp(v) : v) < 1000 ? 2 : 0)}</span>`; }).join('')}</div></div>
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
const ONE_CIKAN = { hisse: ['thy', 'aselsan', 'garanti', 'ktlev', 'akbnk', 'kchol', 'tuprs', 'eregl'], fon: ['spy', 'qqq', 'vt', 'gld', 'gldtr', 'zpx30'] };
const ALTIN_SIRA = ['gramaltin', 'ceyrek', 'yarim', 'tam', 'cumhuriyet', 'gram22', 'gram14', 'gramegp', 'ons', 'gramgumus', 'kilogumus', 'onsgumus'];
let ara = '';
const kucuk = s => s.toLocaleLowerCase('tr').replace(/ı/g, 'i');
const ARAMALI = { hisse: 'Hisse ara (ad veya kod)', fon: 'Fon ara (ad veya kod)', kripto: 'Bitcoin veya token ara' };
// Kayıt adı borsa kodundan farklı olanlar
const KOD = { thy: 'thyao', aselsan: 'asels', garanti: 'garan', ktlev: 'katilimevi', apple: 'aapl', microsoft: 'msft' };
const sade = t => kucuk(t).replace(/[çğöşü]/g, c => ({ ç: 'c', ğ: 'g', ö: 'o', ş: 's', ü: 'u' })[c]);
const uyar = id => sade(id + ' ' + (KOD[id] || '') + ' ' + bul(id).ad + ' ' + (bul(id).tam || '')).includes(sade(ara.trim()));
// İki yazı arasında kaç harf değişiklik gerektiği
const fark = (a, b) => {
  let o = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const y = [i]; for (let j = 1; j <= b.length; j++) y[j] = Math.min(o[j] + 1, y[j - 1] + 1, o[j - 1] + (a[i - 1] !== b[j - 1])); o = y; }
  return o[b.length];
};
// Tam eşleşme yoksa yanlış yazılmış olabilir: en yakın en çok üç kayıt
const eslesen = ids => {
  const tam = ids.filter(uyar), q = sade(ara.trim());
  if (tam.length || q.length < 4) return { liste: tam, yakin: false };
  const liste = ids.map(id => [id, Math.min(...[id, KOD[id], bul(id).ad].filter(Boolean).map(t => fark(q, sade(t))))])
    .filter(x => x[1] <= Math.min(3, Math.floor(q.length / 2))).sort((a, b) => a[1] - b[1]).slice(0, 3).map(x => x[0]);
  return { liste, yakin: liste.length > 0 };
};
// Hisse sayfasında borsa endeksleri (puan) gösterilmez, yalnız hisseler.
const grupta = s => [...Object.keys(veri.items), ...Object.keys(ekler)].filter(i => bul(i).grup === s && !(s === 'hisse' && bul(i).pb === 'puan'));
const sayfaKartlari = s => {
  const ids = grupta(s);
  if (ara.trim()) return eslesen(ids).liste.slice(0, 12);
  return ONE_CIKAN[s] ? ONE_CIKAN[s].filter(i => veri.items[i]) : ids;
};
function suz() {
  const bulunan = ara.trim() ? eslesen(grupta(sayfa())).liste : null;
  document.querySelectorAll('.donem tr').forEach(r => r.hidden = !!bulunan && !bulunan.includes(r.dataset.sec));
}
// Arama kutusu sayfanın en üstünde durur; yeniden çizimden etkilenmediği için yazılan silinmez.
let aramaKutu;
function aramaGoster(s) {
  if (!aramaKutu) {
    aramaKutu = Object.assign(document.createElement('div'), { id: 'arama', className: 'block', hidden: true });
    aramaKutu.innerHTML = '<input id="ara" type="search" autocomplete="off"><p class="not" role="status"></p>';
    $('#icerik').before(aramaKutu);
  }
  const kutu = $('#ara');
  if (aramaKutu.dataset.sayfa !== s) { aramaKutu.dataset.sayfa = s; ara = ''; kutu.value = ''; aramaKutu.querySelector('p').textContent = ''; }
  aramaKutu.hidden = !ARAMALI[s];
  if (ARAMALI[s]) { kutu.placeholder = '🔍 ' + ARAMALI[s]; kutu.setAttribute('aria-label', ARAMALI[s]); }
}
function aramaYap() {
  const s = sayfa();
  if (!ARAMALI[s] || !veri.t) return;
  const bulunan = sayfaKartlari(s);
  // Bulunan ilk kaydın grafiği kendiliğinden açılır.
  if (ara.trim() && bulunan.length) { secili[s] = bulunan[0]; grafik(secili[s]); }
  const ciz2 = () => { $('.cards.liste').innerHTML = bulunan.map(i => kart(i, true)).join(''); };
  ciz2();
  Promise.all(bulunan.map(ekYukle)).then(() => { if (sayfaKartlari(s).join() === bulunan.join() && sayfa() === s) ciz2(); });
  aramaKutu.querySelector('p').textContent = ara.trim() && eslesen(grupta(s)).yakin ? 'Tam eşleşme yok, en yakınını gösteriyorum.' : ara.trim() && !bulunan.length ? 'Bulunamadı.'  : '';
  // Arama sürerken sonuçlar en üstte görünsün diye büyük tablo gizlenir.
  suz();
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
  if (k.r && i > 0) return k.r[i - 1];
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
    <div class="${ids.length > 12 ? 'uzun' : ''}"><table class="donem">${satir.map(s => `<tr data-sec="${s.id}"><td>${s.k.ad}<br><span class="sub">${fiyat(s.k.p, s.k.pb)}</span></td><td>${hucre(s.v)}</td></tr>`).join('')}</table></div>
    <p class="not">${sira.yon < 0 ? 'En çok yükselen üstte' : 'En çok düşen üstte'}. Seçili düğmeye tekrar basınca sıra değişir.</p></div>`;
}

/* ---------- Bana Özel ---------- */
// Basit ekran kilidi: şifre kodda açık durmaz, yalnız özeti vardır. Sunucu olmadığı için tam güvenlik sağlamaz.
const KILIT = { tuz: 'c1b6ef2e987b821ac8d7193db5a2bf84', ozet: 'fe7aa5fcf1eb8e677b8ead95c4355fc69263560ab19cc169af5596a136dc3672' };
const acik = () => sessionStorage.getItem('fin_acik') === KILIT.ozet;
const kilitEkrani = () => `<form id="kilit" class="card dar kilit">${ikon('user')}<h2>Admin girişi</h2><input name="sifre" type="password" inputmode="numeric" autocomplete="current-password" placeholder="Şifre" aria-label="Şifre" required><button class="ana">Aç</button><p class="down" role="alert"></p></form>`;
async function sifreDene(f) {
  const kod = new TextEncoder(), tuz = kod.encode(KILIT.tuz);
  const anahtar = await crypto.subtle.importKey('raw', kod.encode(f.sifre.value), 'PBKDF2', false, ['deriveBits']);
  const bit = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: tuz, iterations: 600000, hash: 'SHA-256' }, anahtar, 256);
  const ozet = [...new Uint8Array(bit)].map(b => b.toString(16).padStart(2, '0')).join('');
  if (ozet !== KILIT.ozet) { f.querySelector('p').textContent = 'Şifre yanlış.'; f.sifre.select(); return; }
  sessionStorage.setItem('fin_acik', ozet);
  ciz();
}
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
const RENK = { altin: '#c98500', doviz: '#3987e5', hisse: '#199e70', fon: '#d95926', kripto: '#9085e9' };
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
// Öneriler: veri/oneri.json geçmiş fiyatlardan hesaplanır (oneri.js)
let oneriVade = 1, oneriVeri = null;
async function oneriler() {
  if (!oneriVeri || oneriVeri.t !== veri.t) oneriVeri = await fetch('veri/oneri.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null) || oneriVeri;
  const el = $('#oneri');
  if (!el) return;
  const d = oneriVeri?.d[oneriVade];
  if (!d?.para.length) return el.innerHTML = '<div class="card"><p class="not">Öneriler şu an yüklenemedi.</p></div>';
  const oran = v => `<b class="${v >= 0 ? 'up' : 'down'}">${yuzde(v)}</b>`;
  const satir = (x, i) => `<div class="oneri${i ? '' : ' ilk'}"><span class="no">${i + 1}</span><div class="ad"><b>${esc(x.ad)}</b><span class="sub">Geçmişte ${VADE[oneriVade]} sonunda 100 seferin ${x.artis}’inde kazandırdı</span></div>
    <div><span class="sub">Tipik getiri</span>${oran(x.orta)}</div><div><span class="sub">Kötü dönemde</span>${oran(x.kotu)}</div></div>`;
  el.innerHTML = `<div class="card one"><span class="sub">${VADE[oneriVade]} için geçmiş veriye göre öne çıkanlar</span>
      <div class="ikili"><div><span class="sub">Altın, dolar, euro</span><b>${esc(d.para[0].ad)}</b></div>${d.hisse[0] ? `<div><span class="sub">Hisse</span><b>${esc(d.hisse[0].ad)}</b></div>` : ''}</div></div>
    <div class="card"><h2>Altın, dolar ve euro</h2>${d.para.map(satir).join('')}</div>
    <div class="card"><h2>Hisse: ilk 5</h2><p class="not">10 yıllık geçmişi olan ${oneriVeri.sayi} hisse arasından.</p>${d.hisse.map(satir).join('') || '<p class="not">Veri yok.</p>'}</div>
    <p class="not">Son 10 yılın aylık fiyatlarından otomatik hesaplanır; yatırım danışmanlığı değildir ve kazanç garantisi vermez. Getiriler ₺ üzerindendir, enflasyon düşülmemiştir. Temettü, vergi ve makas yoktur.</p>`;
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
// Tahmin değil, geçmişin aralığı: son 10 yılda aynı uzunluktaki dönemlerin değişimleri bugünkü fiyata uygulanır.
let vade = 12;
const VADE = { 1: '1 ay', 3: '3 ay', 6: '6 ay', 12: '1 yıl' };
async function tahmin() {
  const bas = String(new Date().getFullYear() - 10) + new Date().toISOString().slice(4, 7);
  const sira = m => +m.slice(0, 4) * 12 + +m.slice(5, 7);
  const bloklar = [];
  for (const [id, ad] of [['gramaltin', 'Gram altın'], ['usdtry', 'Dolar'], ['eurtry', 'Euro']]) {
    const d = new Map((await uzunSeri(id)).filter(x => x[0] >= bas && x[1] > 0).map(x => [sira(x[0]), x[1]]));
    const oran = [...d].filter(([m]) => d.has(m + vade)).map(([m, p]) => d.get(m + vade) / p).sort((a, b) => a - b);
    const k = kalem(id);
    if (!k || oran.length < 24) continue;
    const q = y => k.p * oran[Math.round((oran.length - 1) * y)];
    const artis = Math.round(oran.filter(x => x > 1).length / oran.length * 100);
    bloklar.push(`<div class="tah"><div class="bas"><b>${ad}</b><span class="sub">Bugün ${fiyat(k.p, k.pb)}</span></div>
      <div class="uc">${[['Düşük', q(0.1)], ['Orta', q(0.5)], ['Yüksek', q(0.9)]].map(([e, v]) => `<div><span class="sub">${e}</span><b class="${v >= k.p ? 'up' : 'down'}">${fiyat(v, k.pb)}</b></div>`).join('')}</div>
      <span class="sub">Geçmişte ${VADE[vade]} sonra yükselmiş olma oranı: %${artis}</span></div>`);
  }
  const el = $('#tahmin');
  if (!el) return;
  el.innerHTML = `<h2>${VADE[vade]} sonrası için geçmişe dayalı aralık</h2><div class="secim suzgec">${Object.entries(VADE).map(([v, ad]) => `<button data-vade="${v}" class="${+v === vade ? 'ana' : ''}">${ad}</button>`).join('')}</div>
    <div class="tahlar">${bloklar.join('') || '<p class="not">Veri yüklenemedi.</p>'}</div>
    <p class="not">Bu bir tahmin garantisi veya yatırım tavsiyesi değildir. Son 10 yılda fiyatlar nasıl değiştiyse onu gösterir: 10 dönemin yaklaşık 8’inde sonuç düşük ile yüksek arasında kalmıştır. O yıllarda TL hızlı değer kaybettiği için rakamlar yukarı eğilimlidir; gelecek farklı olabilir.</p>`;
}
// Elinizdekiler son 12 ayda aynı olsaydı ay ay ne ederdi
const usdMu = s => (PB_ENDEKS[s.x.id] || s.k.pb) === 'USD';
async function pano() {
  const o = ozelHesap();
  if (!o.top) return;
  const usd = await uzunSeri('usdtry');
  const seriler = await Promise.all(o.satir.map(async s => ({ s, d: await uzunSeri(s.x.id) })));
  // O ay veri yoksa bilinen son ayın değeri kullanılır
  const son = (d, ay) => [...d].reverse().find(x => x[0].slice(0, 7) <= ay)?.[1];
  const t = new Date(), noktalar = [];
  let eksik = false;
  for (let i = 12; i >= 1; i--) {
    const ay = new Date(Date.UTC(t.getFullYear(), t.getMonth() - i, 1)).toISOString().slice(0, 7);
    let top = 0;
    for (const { s, d } of seriler) {
      const f = usdMu(s) ? son(usd, ay) : (PB_ENDEKS[s.x.id] || s.k.pb) === 'EGP' ? null : 1;
      const fiyati = son(d, ay);
      if (!fiyati || !f) eksik = true;
      top += s.x.adet * fiyati * f;
    }
    noktalar.push([ay, top]);
  }
  noktalar.push(['Bugün', o.top]);
  const yer = $('#pano-yil');
  if (!yer) return;
  if (eksik) return yer.innerHTML = '<p class="not">Bazı ürünlerin 12 aylık geçmişi olmadığı için grafik çizilemedi.</p>';
  const en = Math.min(...noktalar.map(n => n[1])), ust = Math.max(...noktalar.map(n => n[1])), ara = ust - en || 1;
  const x = i => i * 1000 / 12, y = v => 190 - (v - en) / ara * 180;
  const ad = m => m === 'Bugün' ? m : tarih(m);
  const yol = noktalar.map((n, i) => `${x(i)},${y(n[1])}`).join(' ');
  const renk = o.top >= noktalar[0][1] ? 'var(--up)' : 'var(--down)';
  yer.innerHTML = `<div class="yil-bas"><h2>Son 12 ay</h2><span class="sub">bugün elinizdekiler aynı olsaydı</span></div>
    <div class="yil"><svg viewBox="0 0 1000 200" preserveAspectRatio="none" role="img" aria-label="Son 12 ayda toplam değer"><polygon points="0,200 ${yol} 1000,200" fill="${renk}" opacity=".08"/><polyline points="${yol}" fill="none" stroke="${renk}" stroke-width="2" vector-effect="non-scaling-stroke"/>
    ${noktalar.map((n, i) => `<rect x="${x(i) - 42}" y="0" width="84" height="200" fill="transparent"><title>${ad(n[0])}: ${sayi(n[1], 0)} ₺</title></rect>`).join('')}</svg>
    <div class="yek"><span>${sayi(ust, 0)}</span><span>${sayi((ust + en) / 2, 0)}</span><span>${sayi(en, 0)}</span></div></div>
    <div class="uclar"><span class="sub">${ad(noktalar[0][0])}</span><span class="sub">${ad(noktalar[6][0])}</span><span class="sub">Bugün</span></div>`;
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
const SEKME = { birikim: 'Birikimim', karsi: 'Karşılaştır', gecmis: 'Geçmişte alsaydım', oneri: 'Öneriler' };
let sekme = 'birikim';
// Altın her listede ilk sırada
const altinOnce = ids => ['gramaltin', 'usdtry', 'eurtry', ...ids.filter(i => !['gramaltin', 'usdtry', 'eurtry'].includes(i))].filter(i => veri.items[i]);
const birim = id => id.startsWith('gram') ? 'gram' : 'adet';

// Kripto yalnız eklenmişse görünür
const BOLUM = { altin: 'Altın', doviz: 'Döviz', hisse: 'Hisse senedi', fon: 'Fon', kripto: 'Kripto' };
let ekleAcik = false;
function varlikSatiri(o, s, i) {
  const kz = s.x.odenen > 0 ? (s.deger / s.x.odenen - 1) * 100 : null;
  return `<div class="varlik"><i style="background:${RENK[s.k.grup]}"></i><div class="ad"><b>${esc(s.k.ad)}</b><span class="sub">${BOLUM[s.k.grup]} · ${sayi(s.x.adet, 6)} ${birim(s.x.id)}</span></div>
    <span class="pay">%${sayi(s.deger / o.top * 100, 1)}</span>
    <div class="tutar"><b>${sayi(s.deger, 0)} ₺</b>${kz == null ? '' : `<span class="${kz >= 0 ? 'up' : 'down'}">${yuzde(kz)}</span>`}</div>
    <button data-psil="${i}" aria-label="Sil">✕</button></div>`;
}
// Ekle kutusundaki seçenekler de aynı başlıklarla
const gruplu = ids => Object.entries(BOLUM).map(([g, ad]) => `<optgroup label="${ad}">${secenek(ids.filter(i => kalem(i).grup === g))}</optgroup>`).join('');
function birikimKart() {
  const o = ozelHesap(), ids = altinOnce(alinabilir());
  const kz = o.mal ? o.karli - o.mal : null;
  const fx = 1 + (kalem('usdtry')?.ch || 0) / 100;
  const fark = o.satir.reduce((t, s) => t + s.deger - s.deger / ((1 + (s.k.ch || 0) / 100) * (usdMu(s) ? fx : 1)), 0);
  const rozet = (ad, v, yuzdesi) => `<span class="rz ${v >= 0 ? 'up' : 'down'}">${ad} ${v >= 0 ? '+' : '−'}${sayi(Math.abs(v), 0)} ₺ (${yuzde(yuzdesi)})</span>`;
  const karsi = (id, ad, birimi, h) => kalem(id) ? `<div><span class="sub">${ad} karşılığı</span><b>${sayi(o.top / kalem(id).p, h)} ${birimi}</b></div>` : '';
  const gruplar = Object.keys(BOLUM).filter(g => o.grup[g]);
  const bos = Object.keys(BOLUM).filter(g => g !== 'kripto' && !o.grup[g]);
  const acikForm = ekleAcik || !o.satir.length;
  const sirali = o.satir.map((s, i) => [s, i]).sort((a, b) => b[0].deger - a[0].deger);
  return `<div class="card block ozet-kart"><span class="sub">Toplam birikimim</span><div class="buyuk">${sayi(o.top, 0)} ₺</div>
    ${o.top ? `<div class="rozetler">${rozet('Bugün', fark, fark / (o.top - fark) * 100)}${kz == null ? '' : rozet(kz >= 0 ? 'Toplam kâr' : 'Toplam zarar', kz, kz / o.mal * 100)}</div>
    <div class="karsiliklar">${karsi('usdtry', 'Dolar', '$', 0)}${karsi('eurtry', 'Euro', '€', 0)}${karsi('gramaltin', 'Altın', 'gr', 1)}</div>
    <div id="pano-yil"></div>` : ''}</div>
  <div class="card block"><div class="kart-bas"><h2>Varlıklarım</h2><button data-ekleac class="${acikForm ? '' : 'ana'}">${acikForm ? 'Kapat' : '+ Varlık ekle'}</button></div>
    <form id="ekle" class="form" ${acikForm ? '' : 'hidden'}><select name="id_" aria-label="Ne aldınız">${gruplu(ids)}</select><input name="adet" type="number" step="any" min="0" placeholder="Miktar" required><input name="odenen" type="number" step="any" min="0" placeholder="Ödediğim ₺ (isteğe bağlı)"><button class="ana">Ekle</button></form><p id="anlik" class="tip"></p>
    ${o.top ? `<div class="cubuk">${gruplar.map(g => `<i style="flex:${o.grup[g]};background:${RENK[g]}" title="${BOLUM[g]}"></i>`).join('')}</div>
    <div class="paylar">${gruplar.map(g => `<span><i style="background:${RENK[g]}"></i>${BOLUM[g]} <b>%${sayi(o.grup[g] / o.top * 100, 1)}</b></span>`).join('')}</div>` : ''}
    ${sirali.map(([s, i]) => varlikSatiri(o, s, i)).join('') || '<p class="not">Henüz kayıt yok. Yukarıdan ilk varlığınızı ekleyin.</p>'}
    ${o.satir.length && bos.length ? `<p class="not">Kaydı olmayanlar: ${bos.map(g => BOLUM[g] + ' 0 ₺').join(' · ')}</p>` : ''}</div>`;
}
function ozelSayfa() {
  const ids = altinOnce(alinabilir());
  const govde = sekme === 'birikim' ? birikimKart()
    : sekme === 'karsi' ? `<div class="card"><h2>Geçmiş veriye göre karşılaştırma</h2><div class="secim suzgec">${[1, 3, 5, 10, 20].map(y => `<button data-yil="${y}" class="${y === yil ? 'ana' : ''}">${y} yıl</button>`).join('')}</div><div id="karsi"><p class="not">Hesaplanıyor…</p></div></div>`
    : sekme === 'gecmis' ? `<div class="card"><h2>Geçmişte alsaydım?</h2>
      <form id="als" class="form"><select name="id_" aria-label="Ne alsaydım">${secenek(ids.filter(i => i !== 'egx30'))}</select><input name="tutar" type="number" min="1" value="100000" aria-label="Tutar (₺)"><input name="ay" type="month" min="1970-01" value="${new Date().getFullYear() - 5}-01" aria-label="Ne zaman"><button class="ana">Hesapla</button></form>
      <p id="als-sonuc" class="sonuc"></p></div>`
    : `<div class="secim suzgec">${Object.entries(VADE).map(([v, ad]) => `<button data-ovade="${v}" class="${+v === oneriVade ? 'ana' : ''}">${ad === '1 yıl' ? 'Yıllık' : ad.replace(' ay', ' aylık').replace('1 aylık', 'Aylık')}</button>`).join('')}</div><div id="oneri"><p class="not">Hazırlanıyor…</p></div>`;
  return `<div class="ozel"><div class="sekmeler">${Object.entries(SEKME).map(([k, v]) => `<button data-sekme="${k}" class="${k === sekme ? 'on' : ''}">${v}</button>`).join('')}</div>${govde}
    ${sekme === 'birikim' ? '<div class="card" id="tahmin"></div>' : ''}
    <div class="alt-satir"><p class="not">${ikon('user')} Bilgileriniz yalnız bu cihazda saklanır; bu cihazı kullanan herkes görebilir.</p>
    <p class="not"><button id="indir">Yedeği indir</button> <button id="yukle">Yedekten yükle</button> <button id="kilitle">Çıkış yap</button><input id="dosya" type="file" accept=".json" hidden></p></div></div>`;
}

/* ---------- para çevirici ---------- */
// Kutu #icerik dışında durur; fiyatlar yenilenirken yazdığınız silinmez.
const PARA = { TRY: ['Türk lirası', '₺'], USD: ['Dolar', '$'], EUR: ['Euro', '€'], GBP: ['Sterlin', '£'], EGP: ['Mısır lirası', 'E£'] };
const paraTL = p => p === 'TRY' ? 1 : kalem(p.toLowerCase() + 'try')?.p;
let cevirKutu;
function cevirGoster(acik) {
  if (!cevirKutu) {
    const sec = (ad, etiket, secili) => `<select name="${ad}" aria-label="${etiket}">${Object.entries(PARA).map(([k, v]) => `<option value="${k}" ${k === secili ? 'selected' : ''}>${v[0]}</option>`).join('')}</select>`;
    cevirKutu = Object.assign(document.createElement('div'), { id: 'cevir', className: 'card block', hidden: true });
    cevirKutu.innerHTML = `<h2>Para çevirici</h2><form class="cevir"><input name="tutar" type="number" step="any" min="0" value="100" aria-label="Tutar">${sec('den', 'Hangi paradan', 'USD')}<button type="button" aria-label="Yer değiştir">⇄</button>${sec('e', 'Hangi paraya', 'TRY')}</form><p class="cevir-sonuc" aria-live="polite"></p>`;
    $('#icerik').before(cevirKutu);
    const f = cevirKutu.querySelector('form');
    f.onsubmit = e => e.preventDefault();
    f.oninput = f.onchange = cevirHesapla;
    f.querySelector('button').onclick = () => { [f.den.value, f.e.value] = [f.e.value, f.den.value]; cevirHesapla(); };
  }
  cevirKutu.hidden = !acik;
  if (acik) cevirHesapla();
}
function cevirHesapla() {
  const f = cevirKutu.querySelector('form'), tutar = +f.tutar.value, a = paraTL(f.den.value), b = paraTL(f.e.value);
  cevirKutu.querySelector('.cevir-sonuc').innerHTML = a && b && tutar > 0
    ? `${sayi(tutar, 2)} ${PARA[f.den.value][1]} = <b>${sayi(tutar * a / b, 2)} ${PARA[f.e.value][1]}</b>` : 'Tutar girin.';
}


/* ---------- çizim ---------- */
const IZLE = ['eurtry', 'usdegp', 'ons', 'sp500', 'egx30', 'eth'];
function ciz() {
  const s = sayfa();
  $('#menu').innerHTML = `<a class="logo" href="#ozet" data-bas title="Ana sayfa">${MARKA}</a>` + Object.entries(SAYFA).filter(([k]) => k !== 'ozel' || acik()).map(([k, v]) => `<a href="#${k}" class="${k === s ? 'on' : ''} ${k === 'ozel' ? 'sep' : ''}">${ikon(v[2])}${v[0]}</a>`).join('');
  $('#baslik').textContent = s === 'ozel' && !acik() ? 'Admin Girişi' : SAYFA[s]?.[1] || METIN[s][0];
  $('#admin').innerHTML = `${ikon('user')}${acik() ? 'Çıkış' : 'Admin girişi'}`;
  aramaGoster(s);
  cevirGoster(s === 'ozet');
  if (METIN[s]) { $('#guncel').textContent = ''; $('#icerik').innerHTML = `<div class="card metin">${METIN[s][1]}</div>`; return; }
  // Giriş ekranı fiyat beklemez
  if (s === 'ozel' && !acik()) { $('#guncel').textContent = ''; if (!$('#kilit')) $('#icerik').innerHTML = kilitEkrani(); return; }
  if (!veri.t) return;
  $('#guncel').textContent = `Fiyat dosyası: ${zaman(veri.t)}${Date.now() / 1000 - veri.t > 3600 ? ' — güncel değil!' : ''}`;
  const ic = $('#icerik');
  if (s === 'ozet') {
    secili.ozet ||= 'gramaltin';
    ic.innerHTML = `${filtre()}<section class="cards">${['bist100', 'gramaltin', 'ceyrek', 'yarim', 'ons', 'usdtry', 'eurtry', 'egptry', 'spy', 'btc'].map(i => kart(i)).join('')}</section>
     <section class="grid"><div class="card" id="grafik"></div><div class="card"><h2>Takip listem</h2><table>${IZLE.map(i => { const k = kalem(i); return k ? `<tr><td>${k.ad}</td><td>${fiyat(k.p, k.pb)}</td><td>${degisim(k.ch)}</td></tr>` : ''; }).join('')}</table></div></section>
     ${acik() ? `<section class="grid"><div class="card"><h2>Param nerede?</h2>${dagilim()}</div></section>` : ''}`;
    ic.prepend($('#grafik'));
  } else if (s === 'ozel') {
    ic.innerHTML = ozelSayfa();
    if (sekme === 'birikim') { pano(); tahmin(); }
    if (sekme === 'karsi') karsilastir();
    if (sekme === 'oneri') oneriler();
  } else {
    const bist = s === 'bist';
    const ids = bist ? grupta('hisse').filter(i => bul(i).pb === 'TRY') : grupta(s);
    if (s === 'altin') ids.sort((a, b) => ALTIN_SIRA.indexOf(a) - ALTIN_SIRA.indexOf(b));
    const kartlar = bist ? ['bist100', 'bist30'] : sayfaKartlari(s);
    const kaydir = $('.uzun')?.scrollTop || 0;
    if (!ids.includes(secili[s]) && !kartlar.includes(secili[s])) secili[s] = bist ? kartlar[0] : ids[0];
    ic.innerHTML = `${filtre()}<section class="cards liste">${kartlar.map(i => kart(i, true)).join('')}</section>${donemTablo(ids)}<div class="card" id="grafik"></div>
     ${s === 'fon' ? '<p class="not">Borsada işlem gören fonlardır (Türkiye BYF ve ABD). TEFAS yatırım fonları otomatik veri alımına izin vermediği için eklenemedi.</p>' : ''}`;
    if (s === 'altin') ic.insertAdjacentHTML('beforeend', '<p class="not">Çeyrek, yarım, tam, Cumhuriyet, 22 ve 14 ayar fiyatları has altın değeridir; kuyumcu fiyatı işçilik ve alış-satış farkı yüzünden daha yüksek olur.</p>');
    ic.prepend($('#grafik'));
    suz();
    if ($('.uzun')) $('.uzun').scrollTop = kaydir;
  }
  grafik(secili[s]);
}
// Otomatik yenilemede form dolduran kişinin yazdıkları silinmesin.
function tazele() {
 
  if (sayfa() !== 'ozel' && !METIN[sayfa()]) ciz();
}

function cikis() {
  sessionStorage.removeItem('fin_acik');
 
  if (sayfa() === 'ozel') location.hash = 'ozet';
  ciz();
}
$('#admin').onclick = () => acik() ? cikis() : location.hash = 'ozel';

document.addEventListener('click', e => {
  const t = e.target.closest('#kilitle,[data-vade],[data-ovade],[data-yil],[data-sekme],[data-ekleac],[data-kd],[data-sirala],[data-sec],[data-ar],[data-psil],#indir,#yukle');
  if (!t) return;
  if (t.id === 'kilitle') cikis();
  else if (t.dataset.vade) { vade = +t.dataset.vade; tahmin(); }
  else if (t.dataset.ovade) { oneriVade = +t.dataset.ovade; ciz(); }
  else if (t.dataset.yil) { yil = +t.dataset.yil; ciz(); }
  else if (t.dataset.sekme) { sekme = t.dataset.sekme; ciz(); }
  else if (t.hasAttribute('data-ekleac')) { ekleAcik = !(ekleAcik || !ozelHesap().satir.length); ciz(); }
  else if (t.dataset.kd) { kartDonem = +t.dataset.kd; ciz(); }
  else if (t.dataset.sirala) { const s = +t.dataset.sirala; sira = { s, yon: sira.s === s ? -sira.yon : -1 }; aralik = ['1G', '1H', '1A', '3A', '6A', '1Y'][s]; ciz(); }
  else if (t.dataset.sec) { secili[sayfa()] = t.dataset.sec; ciz(); $('#grafik').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  else if (t.dataset.ar) { aralik = t.dataset.ar; grafik(secili[sayfa()]); }
  else if (t.dataset.psil) { if (!confirm('Bu kayıt silinsin mi?')) return; const l = oku('portfoy', []).filter(x => veri.items[x.id]); l.splice(+t.dataset.psil, 1); yaz('portfoy', l); ciz(); }
  else if (t.id === 'yukle') $('#dosya').click();
  else {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ portfoy: oku('portfoy', []), })], { type: 'application/json' }));
    a.download = 'finans_yedek.json';
    a.click();
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('[data-kd],[data-sec],[data-ar]')) e.target.click(); });
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === 'kilit') return sifreDene(f);
  if (f.id === 'als') return alsaydim();
  if (f.id === 'ekle' && +f.adet.value > 0 && +f.odenen.value >= 0) yaz('portfoy', [...oku('portfoy', []), { id: f.id_.value, adet: +f.adet.value, odenen: +f.odenen.value }]), ekleAcik = false;
  ciz();
});
// Miktar yazılırken bugünkü değeri hemen göster.
function anlik() {
  const f = $('#ekle'), p = $('#anlik');
  if (!f || !p) return;
  const k = kalem(f.id_.value), adet = +f.adet.value;
  p.textContent = k && adet > 0 ? `Bugünkü değeri: ${sayi(adet * k.p * kur(PB_ENDEKS[f.id_.value] || k.pb), 0)} ₺  ·  “Ekle” ile kaydedin` : '';
}
document.addEventListener('input', e => { if (e.target.closest('#ekle')) anlik(); if (e.target.id === 'ara') { ara = e.target.value; aramaYap(); } });
document.addEventListener('change', async e => {
  if (e.target.id !== 'dosya' || !e.target.files[0]) return;
  try {
    const y = JSON.parse(await e.target.files[0].text());
    const p = y.portfoy.filter(x => typeof x.id === 'string' && x.adet > 0 && x.odenen >= 0);
    if (!confirm('Bu cihazdaki kayıtların yerine yedek yüklensin mi?')) return;
    yaz('portfoy', p); ciz();
  } catch (err) { alert('Bu dosya okunamadı.'); }
});
addEventListener('hashchange', () => { ciz(); scrollTo(0, 0); });

async function yukle() {
  try {
    const r = await fetch('veri/son.json', { cache: 'no-store' });
    if (!r.ok) throw 0;
    const yeni = await r.json();
    if (yeni.t !== veri.t || veri.kisa) {
      const b = await fetch('veri/bist.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : {}).catch(() => ({}));
      const yeniEk = {};
      for (const [kod, x] of Object.entries(b)) {
        let id = KOD_ID[kod] || kod.toLowerCase();
        if (yeni.items[id]?.grup === 'hisse') { yeni.items[id].tam = x.tam; continue; }
        if (yeni.items[id]) id = 'h_' + id;
        yeniEk[id] = { ...x, ek: kod, ad: kod, grup: 'hisse', pb: 'TRY', g: [], i: [] };
      }
      gecmis = {}; ekler = yeniEk; veri = yeni; return true;
    }
  } catch (e) { if (!veri.t) $('#guncel').textContent = 'Veriler alınamadı. İnternet bağlantısını kontrol edin.'; }
  return false;
}
// İlk açılışta küçük dosyayla hemen çiz; büyük dosya gelince yerini alır.
async function kisaYukle() {
  try {
    const r = await fetch('veri/kisa.json', { cache: 'no-store' });
    const j = r.ok && await r.json();
    if (j && !veri.t) { veri = { ...j, kisa: true }; ciz(); }
  } catch (e) {}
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
  kisaYukle();
  await Promise.all([yukle(), fetch('veri/tufe.json').then(r => r.json()).then(j => tufe = j).catch(() => {}), kriptoCanli()]);
  ciz();
  // Grafik üzerinde gezinirken sayfa yeniden çizilmesin.
  setInterval(async () => { if (!document.hidden && await kriptoCanli() && ['kripto', 'ozet'].includes(sayfa()) && !document.querySelector('.kutu:hover')) tazele(); }, 15000);
  setInterval(async () => { if (await yukle()) tazele(); }, 60000);
})();

// Sağ altta yukarı çık düğmesi; logolar ana sayfanın en başına götürür
const yukari = Object.assign(document.createElement('button'), { id: 'yukari', hidden: true, textContent: '↑', title: 'Yukarı çık' });
yukari.setAttribute('aria-label', 'Yukarı çık');
yukari.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
document.body.append(yukari);
addEventListener('scroll', () => yukari.hidden = scrollY < 300, { passive: true });
document.addEventListener('click', e => { if (e.target.closest('[data-bas]')) scrollTo(0, 0); });

// Alt bilgideki sayfa linki: aynı sayfadayken de basılınca yazı görünsün diye en üste çıkar.
document.addEventListener('click', e => { if (e.target.closest('footer a[href^="#"]')) scrollTo(0, 0); });
