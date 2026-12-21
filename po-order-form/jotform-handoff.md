# Handoff: PO order form in Jotform

**Form:** PO Custom T-Shirt Bigbang (Unofficial)
**Status:** ready to build. Nothing has been created in Jotform yet.
**Who builds it:** Grady, by hand, following this guide (about 60–90 minutes).
**Related:** `build-order-form.gs` + `README.md` in this folder are the Google Forms version of the same form. They're kept as a backup, and they're the source for the copy text below.

---

## 1. Goal and problem

Buyers should place a **complete, correct pre-order in one go**: design + colour, model, a size that exists for that model, quantity, contact and address. The order should show the **total**, so Grady or Philline only need to add ongkir and send the payment details on WhatsApp before production starts.

The old Google Form had one flat list and one size list (S–4XL for every model), and extra items went into a free-text box. Buyers could pick combinations that don't exist, prices were far from the choices, and multi-item orders needed decoding by hand. Jotform fixes this with a **product cart**: design pictures in the choices, each size with its own price and quantity, and an automatic total.

## 2. Decisions (all Grady's, in this session)

| Decision | Choice |
|---|---|
| Tool | Jotform, **Free (Starter) plan**, under 100 orders a month |
| Multi-item | **Product cart** (no "Item 1–5" pages, no item limit) |
| Payment | **No gateway.** The cart shows the total; payment + ongkir are confirmed on WhatsApp |
| Cart layout | **10 products, one per design + colour, each with its picture.** Inside each: a "Model & Ukuran" list with its own price and quantity per row |
| Models | Kaos Lengan Pendek (Cotton Combed, S–4XL), Crop-top Reguler (S–XL), Crop-top Oversize (all size). **No Bamboo.** |
| Colours | Flower Road, BiiiG, Dooly, Douner: Putih + Hitam. GiiiRIP Faces: Putih only. GiiiRIP 起立: Hitam only |
| Buyer details | Name, WhatsApp, IG/Threads (optional), full address |
| Language | Bahasa Indonesia |
| Verifying the risky feature | A test step in this guide (Step 4a), not a test form built by Claude |

## 3. What's confirmed (checked on jotform.com, 21 Dec 2026)

- **Free plan:** 5 forms, 100 submissions/month, 10 payment submissions/month, 100 fields per form, 100 MB space, 10,000 form views/month. Source: jotform.com/pricing
- **The Purchase Order field doesn't use up payment submissions.** Quote: "Submissions made on your forms with the Purchase Order payment field won't count toward your account's Payment Submissions Limit." It supports any currency (so IDR), and has the settings *Users Can Select Multiple Products*, *Show Total Price on the Form* and *Show Decimals on the Form*. Source: jotform.com/help/460-how-to-create-payment-form-with-purchase-order/
- **Per-option prices** ("Special Pricing Per Option") exist: each size/model row can have its own price. Special pricing can only be on **one** option (or the quantity) per product, and it replaces the product's base price. Source: jotform.com/help/265-how-to-set-up-the-special-pricing-option-in-payment-form/
- **Sub-products** ("Create Sub Products From Options") give each option row its own quantity. This needs a Quantity Selector on the product, and only one option per product can be turned into sub-products. Source: jotform.com/help/264-create-sub-products-based-on-a-product-option/
- **Deleting test submissions doesn't give back monthly usage.** Source: jotform.com/help/408-understanding-your-account-usage-and-limits/

**Not confirmed:** whether *Special Pricing Per Option* and *Create Sub Products From Options* work **on the same option**. The plan needs both. Step 4a tests it before you build all 10 products.

## 4. Before you start: gather these

- [ ] 10 product photos, one per design + colour (the Dooly mockups from the old form are a good model). Recommendation: square, about 1080×1080, JPG.
- [ ] BIGBANG banner (from the old form header)
- [ ] Size charts: the T-shirt "Lengan Pendek" chart, the pink crop-top chart, and the oversize card (the images you sent)
- [ ] Logged in to Jotform (Free plan is fine)

---

## 5. Build steps

### Step 1: Create the form
1. **Create** → **Form** → **Start from scratch** → **Classic Form** (everything on one page works best for a cart).
2. Click the form heading. Set the **Heading** to `PO Custom T-Shirt Bigbang (Unofficial)` and paste the intro (copy block A) as the **Subheading**.
3. Add an **Image** element above the heading and upload the BIGBANG banner.

### Step 2: Buyer details
Add these in order:

| Element | Label | Settings |
|---|---|---|
| Full Name | `Nama Lengkap` | Required |
| Phone | `No HP / WhatsApp` | Required. Sublabel: `Pastikan nomor aktif. Konfirmasi order dikirim ke nomor ini.` |
| Short Text | `Username IG / Threads` | Optional |
| Address | `Alamat Lengkap` | Required. Rename sublabels: Street Address → `Jalan & No. Rumah`, Street Address Line 2 → `Kelurahan & Kecamatan`, City → `Kota / Kabupaten`, State/Province → `Provinsi`, Postal/Zip → `Kode Pos`. Hide **Country**. |

### Step 3: Add the cart (Purchase Order field)
1. **Add Element** → **Payments** tab → **Purchase Order**.
2. **Currency:** IDR. **Payment Type:** Sell Products. Click **Continue**.
3. Open **Additional Settings**:
   - Users Can Select Multiple Products: **On**
   - Show Total Price on the Form: **On**
   - Show Decimals on the Form: **Off** (so prices read Rp155.000, not Rp155.000,00)
4. Label the field `Pilih Kaos`.

### Step 4: Products

#### 4a. Build ONE product and test it first (about 10 minutes)

Create the first product, **Flower Road · Putih**:

1. **Basic** tab: Name `Flower Road · Putih`, description from copy block B, upload its image. Leave the price for now; special pricing will replace it.
2. **Options** tab → **Add a Quantity Selector** → show as **Text Box** (or Dropdown 0–10) → label `Jumlah` → **Save Quantity**.
3. **Options** tab → **Add a Product Option** → label `Model & Ukuran` → enter these 12 rows (names must all differ):

   | Row | Price |
   |---|---|
   | `Kaos · S` | 155000 |
   | `Kaos · M` | 155000 |
   | `Kaos · L` | 155000 |
   | `Kaos · XL` | 165000 |
   | `Kaos · 2XL` | 165000 |
   | `Kaos · 3XL` | 175000 |
   | `Kaos · 4XL` | 175000 |
   | `Crop Reguler · S` | 150000 |
   | `Crop Reguler · M` | 150000 |
   | `Crop Reguler · L` | 150000 |
   | `Crop Reguler · XL` | 150000 |
   | `Crop Oversize · All size` | 155000 |

4. Turn on **Special Pricing Per Option** and enter the prices above.
5. Turn on **Create Sub Products From Options**.
6. **Preview** the form (use the phone view as well) and check:
   - [ ] Each of the 12 rows has **its own quantity box**.
   - [ ] Each row shows **its own price** (Kaos · XL = Rp165.000).
   - [ ] 2 × `Kaos · XL` + 1 × `Crop Oversize · All size` shows a **total of Rp485.000**.

**All three pass:** carry on to 4b.

**Any of them fails** (special pricing switches off when sub-products are on, or the other way round): use the **fallback**:
- Keep **Special Pricing Per Option** on, and turn **Create Sub Products From Options** off.
- Set the quantity as a **Dropdown 1–10**.
- Result: each design picture allows **one model & size line**, which still covers most orders. A buyer who wants the *same design in two different sizes* writes the second size in `Catatan untuk admin` (Step 6). Add this line to the product description: `Mau desain ini dalam 2 ukuran berbeda? Tulis ukuran kedua di "Catatan untuk admin".`
- Tell Claude next session that the fallback was needed. A cleaner workaround can be designed then (e.g. "second size" products shown with conditions).

#### 4b. Build the other 9 products
Repeat 4a for each (use **Duplicate** on the product if your editor offers it, then change the name, description and image):

| # | Product name | Model & Ukuran rows |
|---|---|---|
| 1 | `Flower Road · Putih` | all 12 (done in 4a) |
| 2 | `Flower Road · Hitam` | all 12 |
| 3 | `BiiiG · Putih` | all 12 |
| 4 | `BiiiG · Hitam` | all 12 |
| 5 | `Dooly · Putih` | all 12 |
| 6 | `Dooly · Hitam` | all 12 |
| 7 | `Douner · Putih` | all 12 |
| 8 | `Douner · Hitam` | all 12 |
| 9 | `GiiiRIP Faces · Putih` | all 12 |
| 10 | `GiiiRIP 起立 · Hitam` | all 12 |

GiiiRIP only appears in its one colour because no other product exists. Nothing extra is needed.

### Step 5: Size charts
Below the cart, add a **Heading** `Size Chart`, then three **Image** elements: the T-shirt "Lengan Pendek" chart, the pink crop-top chart and the oversize card. **Leave out the long-sleeve chart** (long sleeves aren't sold). If you'd rather not use images, paste copy block C into a **Paragraph** element.

### Step 6: Notes and confirmation
| Element | Label | Settings |
|---|---|---|
| Long Text | `Catatan untuk admin` | Optional |
| Single Choice or Checkbox | `Terima kasih untuk pesanannya! Konfirmasi order, total + ongkir, dan pembayaran akan dihubungi lewat WA.` | Required. One option: `OKE ❤️` |

### Step 7: Settings
1. **Settings → Thank You Page:** paste copy block D.
2. **Settings → Emails:** make sure the **Notification** email goes to you, so you get every order by email.
3. **Settings → Form Settings:** title `PO Custom T-Shirt Bigbang (Unofficial)`.

### Step 8: Test, then publish
1. Preview on your phone. Place one test order with **2 designs, 2 sizes and a crop oversize**, and check that the total matches.
2. Submit it once, then open **Inbox** (or **Tables**) and check the order shows design, model & size, quantity and total in a readable way.
3. Delete the test submission. It still counts toward your 100/month, but one test is fine.
4. **Publish → Copy link**. Share that link in the PO post instead of the Google Form link.

---

## 6. After launch: confirming orders on WhatsApp

Open each order in Jotform **Inbox**, then send this (fill in the brackets):

```
Halo kak [Nama], terima kasih sudah ikut PO Kaos Bigbang (Unofficial)! 🙌
Pesanan kakak:
[daftar item dari Jotform]
Subtotal: Rp[total dari form]
Ongkir ke [Kota]: Rp[ongkir]
Total transfer: Rp[subtotal + ongkir]
Transfer ke: [bank, no rekening, a.n.]
Mohon kirim bukti transfer di chat ini ya. Proses produksi 4–5 hari setelah close PO. Thank you, VIPs ❤️
```

Watch the usage page (avatar → **Account Usage**) during the PO. At **100 orders in a month**, the form stops accepting orders until the month resets or you upgrade.

---

## 7. Copy blocks (paste as-is)

**A. Intro (form subheading)**
```
Hello VIPs!
Thank you sudah tertarik untuk PO custom t-shirt Bigbang (unofficial, inspired t-shirt). Desain fanmade (disclaimer: tidak sama persis dengan yang official, namun dimodifikasi dan mirip dengan official).

CARA PESAN (±2 menit)
1. Isi data pemesan.
2. Ketuk desain yang kamu suka, lalu isi jumlah di model & ukuran yang kamu mau. Bisa pilih beberapa desain dan ukuran sekaligus.
3. Total harga muncul otomatis di bawah.
4. Admin akan WA kamu untuk konfirmasi total + ongkir dan pembayaran.

PRICELIST
Kaos Lengan Pendek · Cotton Combed 100%: S–L Rp155.000 · XL–2XL Rp165.000 · 3XL–4XL Rp175.000
Crop-top Reguler (S–XL): Rp150.000
Crop-top Oversize (all size, lingkar dada 110–114 cm): Rp155.000

Proses pengerjaan 4–5 hari setelah close PO. Ongkir diinfokan lewat WA dan sudah termasuk packing.
Pertanyaan: WA 081519174181 (Philline).
```

**B. Product description (change the design name and colour)**
```
Desain Flower Road, warna Putih. Kaos: cotton combed 100%. Pilih model & ukuran, lalu isi jumlahnya.
```
For GiiiRIP Faces add `(hanya tersedia putih)`, and for GiiiRIP 起立 add `(hanya tersedia hitam)`.

**C. Size chart as text (if not using images)**
```
Kaos Lengan Pendek (cm, lebar × panjang, toleransi ±1–2 cm): S 47×68 · M 49×70 · L 51×73 · XL 53×75 · 2XL 57×77 · 3XL 61×79 · 4XL 65×81
Crop-top Reguler (cm, lingkar dada / panjang / lengan): S 84/42/13 · M 88/44/15 · L 92/46/17 · XL 106/48/19
Crop-top Oversize (all size): lingkar dada 110–114 · panjang 50 · lengan 23 (toleransi ±2 cm)
```

**D. Thank-you page**
```
Terima kasih, pesananmu sudah kami terima! ❤️
Admin akan menghubungi kamu lewat WhatsApp untuk konfirmasi order, total harga + ongkir, dan pembayaran.
Pertanyaan: WA 081519174181 (Philline). See you at Bigbang Concert, VIPs!
```

---

## 8. Open items

- [ ] **Step 4a result:** sub-products + special pricing together, or the fallback? Note it here once tested.
- [ ] Bank details for the WhatsApp template (deliberately not in the form).
- [ ] Optional later: a WhatsApp notification on each order (Jotform has a WhatsApp Business integration; not checked for the Free plan).
