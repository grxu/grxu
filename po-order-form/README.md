# PO Custom T-Shirt Bigbang (Unofficial): new order form

`build-order-form.gs` builds the new form in one run. It creates a **new** form and response sheet; the current form is not touched.

## Run it (about 3 minutes)

1. Go to https://script.google.com and click **New project**.
2. Delete the sample code, paste in all of `build-order-form.gs`, and save.
3. Choose `buildOrderForm` in the function menu and click **Run**. Allow the permissions it asks for (Forms and Sheets).
4. Open **Execution log**. It shows three links: edit form, share link, response sheet.

## Finish by hand in the Forms editor

Scripts can't do these three things:

- **Header banner:** Customize theme > Header > upload the BIGBANG banner.
- **Design pictures:** above each "Item N · Desain & Warna" question, add an image (the 6 designs, black and white). The easiest way is to make it once in Item 1, then copy it into Items 2–5.
- **Size charts (optional):** each size page already lists the measurements as text. To add images, put the T-shirt chart on the "Ukuran Kaos" pages, and the pink crop-top chart on the "Ukuran Crop-top Reguler" pages.

Then preview the form once from start to end before sharing the link.

## What the buyer sees

1. **Intro + Data Pemesan:** how to order, designs, pricelist; then name, WhatsApp, IG/Threads (optional), full address.
2. **Item 1:** Desain & Warna (10 real combinations), Model Kaos, Jumlah (1–10).
   - Kaos Lengan Pendek → size page S–4XL, price on each size.
   - Crop-top Reguler → size page S–XL, Rp150.000.
   - Crop-top Oversize → all size, no size page.
3. **"Mau tambah kaos lain?"** Yes → Item 2 … up to Item 5. No → confirmation.
4. **Konfirmasi Pesanan:** what happens next, optional note, "OKE ❤️".

Prices, sizes, designs and the WhatsApp contact are settings at the top of the script. Change them there and run again to get an updated form.

## Reading responses

Each item has its own columns in the sheet: design & colour, model, quantity, and a size column per cut (only the cut the buyer chose is filled). Size answers include the price, e.g. `XL · Rp165.000`.
