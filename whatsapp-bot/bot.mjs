// WhatsApp Web üzerinden (Baileys) çalışan bot. Kendi numaranla QR okutarak bağlanır.
//   npm run gruplar  -> üyesi olduğun grupları ve kimliklerini listeler
//   npm run gonder   -> haftanın menüsünü (siteden alınan kart görüntüsü) hemen GROUP_ID grubuna gönderir
//   npm run baslat   -> sürekli açık kalır, CRON zamanında (varsayılan pazar 21:00, gelecek haftanın menüsü) otomatik gönderir
import makeWASocket, { areJidsSameUser, DisconnectReason, fetchLatestBaileysVersion, fetchLatestWaWebVersion, useMultiFileAuthState } from 'baileys';
import cron from 'node-cron';
import pino from 'pino';
import qrcode from 'qrcode-terminal';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { readFile, writeFile } from 'node:fs/promises';
import { targetMonday, weeklyMenu } from './weekly.mjs';

const AUTH_DIR = fileURLToPath(new URL('./auth', import.meta.url));
// Hangi gruba hangi haftanın menüsünün gönderildiğini tutar; aynı hafta iki kez gönderilmez.
const SENT_FILE = new URL('./son-gonderim.json', import.meta.url);
const { GROUP_ID, CRON = '0 21 * * 0' } = process.env;
const command = process.argv[2] || 'baslat';

// Bağlantıyı kurar; koparsa (çıkış yapılmadıysa) 5 sn sonra yeniden bağlanır.
// "sock" her zaman en son açık bağlantıyı tutar.
let sock = null;
let waiters = [];
const waitOpen = () => (sock ? Promise.resolve(sock) : new Promise((res, rej) => waiters.push({ res, rej })));

// WhatsApp eski sürüm numarasıyla bağlananları reddediyor (hata 405). Güncel sürümü her bağlantıda
// doğrudan WhatsApp Web'den alır; alınamazsa Baileys'in yayımladığı numaraya düşer.
async function currentWaVersion() {
  // Gerekirse .env içinde elle verilebilir, ör. WA_VERSION=2.3000.1012345678
  const manual = process.env.WA_VERSION?.split('.').map(Number);
  if (manual?.length === 3 && manual.every(Number.isInteger)) return manual;
  const web = await fetchLatestWaWebVersion().catch(() => ({ isLatest: false }));
  if (web.isLatest) return web.version;
  const { version } = await fetchLatestBaileysVersion();
  return version;
}

async function connect() {
  const { state, saveCreds } = await useMultiFileAuthState(AUTH_DIR);
  const version = await currentWaVersion();
  const s = makeWASocket({ auth: state, version, logger: pino({ level: 'silent' }) });
  s.ev.on('creds.update', saveCreds);

  // QR kodu her zaman güncel eşleştirme anahtarıyla çizer (QR: ref,noise,kimlik,anahtar,platform).
  let lastQr = null;
  const printQr = () => {
    const parts = lastQr.split(',');
    parts[3] = state.creds.advSecretKey;
    console.log('\nWhatsApp > Ayarlar > Bağlı cihazlar > Cihaz bağla ile bu QR kodu okut:\n');
    qrcode.generate(parts.join(','), { small: true });
  };

  // Temmuz 2026'dan beri WhatsApp, eşleştirme sırasında "companion_reg_refresh" bildirimi gönderip
  // eski eşleştirme anahtarını geçersiz kılıyor. Baileys 7.0.0-rc14 bunu işlemediği için telefon
  // "Cihaz bağlanamadı / bağlantını kontrol et" diyor. Burada resmi düzeltmenin (Baileys PR #2765)
  // yaptığını yapıyoruz: bildirimi onayla, anahtarı yenile, QR'ı yeni anahtarla tekrar çiz.
  s.ws.on('CB:notification,type:companion_reg_refresh', async (node) => {
    if (state.creds.me) return; // zaten eşleşmiş oturumda anahtara dokunma
    const attrs = { id: node.attrs.id, to: node.attrs.from, class: 'notification' };
    if (node.attrs.type) attrs.type = node.attrs.type;
    await s.sendNode({ tag: 'ack', attrs }).catch(() => {});
    const children = Array.isArray(node.content) ? node.content.map((c) => c.tag) : [];
    if (!children.includes('companion_reg_refresh') && !children.includes('pair-device-rotate-qr')) return;
    state.creds.advSecretKey = randomBytes(32).toString('base64');
    await saveCreds();
    if (lastQr) {
      console.log('\n(WhatsApp eşleştirme anahtarını yeniledi, QR güncellendi. Okutmadıysan bu yeni kodu okut.)');
      printQr();
    }
  });

  s.ev.on('connection.update', ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      lastQr = qr;
      printQr();
    }
    if (connection === 'open') {
      console.log('✅ WhatsApp bağlantısı kuruldu');
      sock = s;
      waiters.forEach((w) => w.res(s));
      waiters = [];
    }
    if (connection === 'close') {
      sock = null;
      const code = lastDisconnect?.error?.output?.statusCode;
      if (code === DisconnectReason.loggedOut) {
        const err = new Error('Oturum kapatıldı. whatsapp-bot/auth klasörünü silip tekrar QR okut.');
        waiters.forEach((w) => w.rej(err));
        console.error(err.message);
        process.exit(1);
      }
      console.log(`Bağlantı koptu (${code ?? 'bilinmiyor'}), 5 sn sonra yeniden bağlanılıyor…`);
      setTimeout(() => connect().catch((e) => console.error(e)), 5000);
    }
  });
}

let started = false;
async function getSock() {
  if (!started) {
    started = true;
    await connect();
  }
  return waitOpen();
}

async function sendWeekly({ force = false } = {}) {
  if (!GROUP_ID) throw new Error('GROUP_ID boş. Önce "npm run gruplar" ile grup kimliğini bulup .env dosyasına yaz.');
  const week = targetMonday().toISOString().slice(0, 10);
  const sent = JSON.parse(await readFile(SENT_FILE, 'utf8').catch(() => '{}'));
  if (sent[GROUP_ID] === week && !force) {
    console.log(`${week} haftasının menüsü bu gruba zaten gönderilmiş, tekrar gönderilmedi.`);
    console.log('Yine de göndermek için: npm run gonder -- zorla');
    return;
  }
  // Site anlık açılmazsa (internet henüz gelmemiş, sunucu aksaması) bekleyip tekrar dener.
  const waits = [30, 60, 120, 180, 300]; // saniye; toplam ~11 dakika
  let menu;
  for (let attempt = 0; ; attempt++) {
    try {
      menu = await weeklyMenu();
      break;
    } catch (e) {
      if (attempt >= waits.length) throw e;
      console.log(`Site açılamadı (${e.message.split('\n')[0]}). ${waits[attempt]} sn sonra tekrar denenecek…`);
      await new Promise((r) => setTimeout(r, waits[attempt] * 1000));
    }
  }
  if (!menu) {
    console.log('Bu hafta için sitede menü yok, mesaj gönderilmedi.');
    return;
  }
  const s = await getSock();
  await s.sendMessage(GROUP_ID, { image: menu.image, caption: menu.caption });
  sent[GROUP_ID] = week;
  await writeFile(SENT_FILE, JSON.stringify(sent, null, 2));
  console.log(`Haftalık menü gruba gönderildi (${menu.days.join(', ')}).`);
}

if (command === 'gruplar') {
  const s = await getSock();
  const me = [s.user?.id, s.user?.lid].filter(Boolean);
  const isMe = (p) => [p.id, p.lid, p.phoneNumber].some((j) => j && me.some((m) => areJidsSameUser(j, m)));
  const groups = Object.values(await s.groupFetchAllParticipating())
    .filter((g) => !g.isCommunity) // topluluğun kendisine mesaj atılamaz, gruplarına atılır
    .sort((a, b) => (a.subject || '').localeCompare(b.subject || '', 'tr'));

  console.log('\nGruplar (GROUP_ID olarak soldaki kimliği kullan):');
  console.log('  [DUYURU] = topluluk duyuru grubu   [YÖNETİCİ] = bu grupta yöneticisin');
  console.log('  [SADECE YÖNETİCİ YAZAR] = yönetici değilsen bu gruba mesaj gönderilemez\n');
  for (const g of groups) {
    const admin = g.participants?.some((p) => p.admin && isMe(p));
    const tags = [
      g.isCommunityAnnounce && '[DUYURU]',
      admin && '[YÖNETİCİ]',
      g.announce && !admin && '[SADECE YÖNETİCİ YAZAR]',
    ].filter(Boolean).join(' ');
    console.log(`  ${g.id}  →  ${g.subject || '(isimsiz)'}${tags ? '  ' + tags : ''}`);
  }
  setTimeout(() => process.exit(0), 1000);
} else if (command === 'gonder') {
  // Zamanlanmış görevde internet geç gelirse bekler; 20 dakikada bitmezse vazgeçer.
  setTimeout(() => {
    console.error('20 dakikada gönderilemedi (internet/WhatsApp bağlantısı yok), vazgeçildi.');
    process.exit(1);
  }, 20 * 60 * 1000).unref();
  console.log(`--- ${new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' })} ---`);
  await sendWeekly({ force: process.argv[3] === 'zorla' });
  setTimeout(() => process.exit(0), 5000); // mesajın iletilmesi için kısa bekleme
} else if (command === 'baslat') {
  if (!cron.validate(CRON)) throw new Error(`Geçersiz CRON: ${CRON}`);
  await getSock();
  cron.schedule(CRON, () => sendWeekly().catch((e) => console.error('Gönderim hatası:', e.message)), {
    timezone: 'Europe/Istanbul',
  });
  console.log(`⏰ Zamanlandı: "${CRON}" (Türkiye saati). Bu pencereyi açık bırak.`);
} else {
  console.log('Kullanım: node bot.mjs [gruplar|gonder|baslat]');
  process.exit(1);
}
