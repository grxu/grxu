/**
 * PO Custom T-Shirt Bigbang (Unofficial): order form builder.
 *
 * How to use:
 *   1. Go to https://script.google.com, click "New project", paste this whole file
 *      over the sample code, and save.
 *   2. Choose buildOrderForm in the function menu and click Run. Allow the permissions.
 *   3. Open View > Logs (or Execution log) for the links to the new form and its
 *      response sheet.
 *
 * This creates a NEW form and a NEW response sheet. The current form is not touched.
 * Afterwards, add by hand in the Forms editor: the BIGBANG header banner, design pictures
 * above the "Desain & Warna" questions, and size chart images on the size pages.
 */

// ---------- Settings: edit here ----------

const TITLE = 'PO Custom T-Shirt Bigbang (Unofficial)';
const MAX_ITEMS = 5;
const WA_CONTACT = '081519174181 (Philline)';

// One choice per real design + colour combination, so buyers can't pick one that doesn't exist.
const DESIGNS = [
  'Flower Road · Putih',
  'Flower Road · Hitam',
  'BiiiG · Putih',
  'BiiiG · Hitam',
  'Dooly · Putih',
  'Dooly · Hitam',
  'Douner · Putih',
  'Douner · Hitam',
  'GiiiRIP Faces · Putih (hanya tersedia putih)',
  'GiiiRIP 起立 · Hitam (hanya tersedia hitam)',
];

const TSHIRT_SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'];
const CROP_SIZES = ['S', 'M', 'L', 'XL'];

const TSHIRT_PRICES = { S: 155000, M: 155000, L: 155000, XL: 165000, '2XL': 165000, '3XL': 175000, '4XL': 175000 };
const CROP_REGULER_PRICE = 150000;
const CROP_OVERSIZE_PRICE = 155000;

// Short-sleeve T-shirt, in cm: width x length (tolerance ±1–2 cm).
const TSHIRT_CHART = { S: '47 × 68', M: '49 × 70', L: '51 × 73', XL: '53 × 75', '2XL': '57 × 77', '3XL': '61 × 79', '4XL': '65 × 81' };
// Crop top reguler, in cm: chest circumference / length / sleeve.
const CROP_CHART = { S: '84 / 42 / 13', M: '88 / 44 / 15', L: '92 / 46 / 17', XL: '106 / 48 / 19' };

// ---------- Builder ----------

function buildOrderForm() {
  const form = FormApp.create(TITLE);
  form.setDescription(introText_());
  form.setConfirmationMessage(
    'Terima kasih, pesananmu sudah kami terima! ❤️\n' +
    'Admin akan menghubungi kamu lewat WhatsApp untuk konfirmasi order, total harga + ongkir, dan pembayaran.\n' +
    'Pertanyaan: WA ' + WA_CONTACT + '. See you at Bigbang Concert, VIPs!'
  );

  // Page 1: buyer details
  form.addSectionHeaderItem().setTitle('Data Pemesan');
  form.addTextItem().setTitle('Nama Lengkap').setRequired(true);
  form.addTextItem()
    .setTitle('No HP / WhatsApp')
    .setHelpText('Pastikan nomor aktif dan bisa dihubungi. Konfirmasi order dikirim ke nomor ini.')
    .setRequired(true)
    .setValidation(FormApp.createTextValidation()
      .setHelpText('Isi nomor HP yang valid, contoh: 081234567890')
      .requireTextMatchesPattern('^\\+?[0-9][0-9 \\-]{8,17}$')
      .build());
  form.addTextItem().setTitle('Username IG / Threads').setHelpText('Opsional');
  form.addParagraphTextItem()
    .setTitle('Alamat Lengkap')
    .setHelpText('Tulis lengkap: nama jalan & nomor rumah, Kelurahan, Kecamatan, Kota/Kabupaten, Provinsi, dan Kode Pos.')
    .setRequired(true);

  // Item blocks
  const blocks = [];
  for (let n = 1; n <= MAX_ITEMS; n++) blocks.push(addItemBlock_(form, n));

  // Final page
  const review = form.addPageBreakItem()
    .setTitle('Konfirmasi Pesanan')
    .setHelpText(
      'Hampir selesai! Cek lagi pilihanmu dengan tombol "Back" kalau perlu.\n\n' +
      '• Proses pengerjaan 4–5 hari setelah close PO.\n' +
      '• Ongkir diinfokan lewat WA (sudah termasuk packing).\n' +
      '• Pembayaran dikonfirmasi lewat WA setelah order dicek admin.'
    );
  form.addParagraphTextItem().setTitle('Catatan untuk admin').setHelpText('Opsional');
  form.addCheckboxItem()
    .setTitle('Terima kasih untuk pesanannya! Konfirmasi order dan pembayaran akan dihubungi lewat WA.')
    .setChoiceValues(['OKE ❤️'])
    .setRequired(true);

  // Branching: wired after all pages exist
  blocks.forEach(function (b, i) {
    const isLast = i === blocks.length - 1;
    const afterSize = isLast ? review : b.morePage;

    b.cutQ.setChoices([
      b.cutQ.createChoice('Kaos Lengan Pendek · Cotton Combed (S–4XL)', b.tshirtPage),
      b.cutQ.createChoice('Crop-top Reguler (S–XL) · ' + rp_(CROP_REGULER_PRICE), b.cropPage),
      b.cutQ.createChoice('Crop-top Oversize (all size) · ' + rp_(CROP_OVERSIZE_PRICE), afterSize),
    ]);
    // The two size pages sit one after another: after the T-shirt page, skip past the crop page.
    b.cropPage.setGoToPage(afterSize);
    // After the crop page, the next page in order is already afterSize.

    if (!isLast) {
      b.moreQ.setChoices([
        b.moreQ.createChoice('Ya, tambah kaos lain', blocks[i + 1].itemPage),
        b.moreQ.createChoice('Tidak, lanjut ke konfirmasi', review),
      ]);
    }
  });

  const ss = SpreadsheetApp.create(TITLE + ' (Responses)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log('Edit form:     ' + form.getEditUrl());
  Logger.log('Share link:    ' + form.getPublishedUrl());
  Logger.log('Response sheet: ' + ss.getUrl());
}

function addItemBlock_(form, n) {
  const tag = 'Item ' + n;

  const itemPage = form.addPageBreakItem()
    .setTitle(tag)
    .setHelpText(n === 1
      ? 'Pilih desain, model, dan jumlah kaos pertamamu.'
      : 'Pilih desain, model, dan jumlah kaos berikutnya.');
  form.addMultipleChoiceItem()
    .setTitle(tag + ' · Desain & Warna')
    .setChoiceValues(DESIGNS)
    .setRequired(true);
  const cutQ = form.addMultipleChoiceItem()
    .setTitle(tag + ' · Model Kaos')
    .setHelpText('Ukuran dipilih di halaman berikutnya (Crop-top Oversize: all size).')
    .setChoiceValues(['(placeholder)']) // replaced with branching choices in buildOrderForm
    .setRequired(true);
  form.addListItem()
    .setTitle(tag + ' · Jumlah (pcs)')
    .setHelpText('Jumlah untuk desain, model, dan ukuran yang sama. Beda ukuran atau desain? Tambahkan sebagai item baru.')
    .setChoiceValues(range_(1, 10))
    .setRequired(true);

  const tshirtPage = form.addPageBreakItem()
    .setTitle(tag + ' · Ukuran Kaos')
    .setHelpText(tshirtChartText_());
  form.addMultipleChoiceItem()
    .setTitle(tag + ' · Ukuran (Kaos)')
    .setChoiceValues(TSHIRT_SIZES.map(function (s) { return s + ' · ' + rp_(TSHIRT_PRICES[s]); }))
    .setRequired(true);

  const cropPage = form.addPageBreakItem()
    .setTitle(tag + ' · Ukuran Crop-top Reguler')
    .setHelpText(cropChartText_());
  form.addMultipleChoiceItem()
    .setTitle(tag + ' · Ukuran (Crop-top Reguler)')
    .setChoiceValues(CROP_SIZES.map(function (s) { return s + ' · ' + rp_(CROP_REGULER_PRICE); }))
    .setRequired(true);

  let morePage = null;
  let moreQ = null;
  if (n < MAX_ITEMS) {
    morePage = form.addPageBreakItem().setTitle(tag + ' tersimpan ✓');
    moreQ = form.addMultipleChoiceItem()
      .setTitle('Mau tambah kaos lain? (setelah ' + tag + ')')
      .setHelpText(n === MAX_ITEMS - 1
        ? 'Kamu bisa menambah 1 item lagi. Lebih dari ' + MAX_ITEMS + ' item? Isi form ini sekali lagi.'
        : 'Maksimal ' + MAX_ITEMS + ' item per form.')
      .setChoiceValues(['(placeholder)'])
      .setRequired(true);
  }

  return { itemPage: itemPage, cutQ: cutQ, tshirtPage: tshirtPage, cropPage: cropPage,
           morePage: morePage, moreQ: moreQ };
}

// ---------- Text ----------

function introText_() {
  return [
    'Hello VIPs!',
    '',
    'Thank you sudah tertarik untuk PO custom t-shirt Bigbang (unofficial, inspired t-shirt). Desain fanmade (disclaimer: tidak sama persis dengan yang official, namun dimodifikasi dan mirip dengan official).',
    '',
    'CARA PESAN (±2 menit)',
    '1. Isi data pemesan.',
    '2. Pilih desain & warna, model kaos, ukuran, dan jumlah.',
    '3. Mau lebih dari 1 kaos? Pilih "Ya, tambah kaos lain" (maks. ' + MAX_ITEMS + ' item per form).',
    '4. Admin akan WA kamu untuk konfirmasi total + ongkir dan pembayaran.',
    '',
    'DESAIN',
    'Flower Road, BiiiG, Dooly, Douner: Putih atau Hitam',
    'GiiiRIP Faces: hanya Putih · GiiiRIP 起立: hanya Hitam',
    '',
    'PRICELIST',
    'Kaos Lengan Pendek · Cotton Combed 100% (S–4XL)',
    '  S–L ' + rp_(TSHIRT_PRICES.S) + ' · XL–2XL ' + rp_(TSHIRT_PRICES.XL) + ' · 3XL–4XL ' + rp_(TSHIRT_PRICES['3XL']),
    'Crop-top Reguler (S–XL): ' + rp_(CROP_REGULER_PRICE),
    'Crop-top Oversize (all size, lingkar dada 110–114 cm): ' + rp_(CROP_OVERSIZE_PRICE),
    '',
    'Proses pengerjaan 4–5 hari setelah close PO. Ongkir diinfokan lewat WA dan sudah termasuk packing.',
    'Pertanyaan lebih lanjut: WA ' + WA_CONTACT + '.',
    '',
    'Thank you for shopping and see you at Bigbang Concert, VIPs ❤️',
  ].join('\n');
}

function tshirtChartText_() {
  return 'Size chart kaos lengan pendek (cm, lebar × panjang, toleransi ±1–2 cm):\n' +
    TSHIRT_SIZES.map(function (s) { return s + ': ' + TSHIRT_CHART[s]; }).join(' · ');
}

function cropChartText_() {
  return 'Size chart crop-top reguler (cm, lingkar dada / panjang baju / panjang lengan):\n' +
    CROP_SIZES.map(function (s) { return s + ': ' + CROP_CHART[s]; }).join(' · ');
}

// ---------- Helpers ----------

function rp_(n) {
  return 'Rp' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function range_(from, to) {
  const out = [];
  for (let i = from; i <= to; i++) out.push(String(i));
  return out;
}
