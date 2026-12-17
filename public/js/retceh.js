(function () {
  var CONFIG = window.RETCEH_CONFIG || {};
  var PRODUCTS = CONFIG.products || [];
  var ROUTES = CONFIG.routes || {};
  var CSRF_TOKEN = (document.querySelector('meta[name="csrf-token"]') || {}).content || "";

  var LANG = "id";
  function L(obj, base) {
    return LANG === "en" ? (obj[base + "En"] !== undefined ? obj[base + "En"] : obj[base]) : obj[base];
  }

  var POLICIES = {
    id: {
      terms: "<h3>Syarat & Ketentuan</h3><p>Ketentuan ini mengatur pembelian dan penggunaan source code yang dijual oleh Retceh Hunter.</p><h4>1. Produk</h4><ul><li>Produk adalah barang digital berupa source code website / aplikasi, file database, dan dokumentasi.</li><li>Deskripsi, fitur, dan tech stack yang tertulis di halaman produk adalah acuan isi paket yang diterima pembeli.</li></ul><h4>2. Lisensi</h4><ul><li>Setiap pembelian hanya berlaku untuk lisensi yang dipilih (Regular atau Extended) dan tidak memindahkan hak cipta source code kepada pembeli.</li><li>Pembeli dilarang menjual ulang, membagikan, menyewakan, atau mengunggah ulang source code, baik gratis maupun berbayar.</li></ul><h4>3. Pembayaran</h4><ul><li>Seluruh pembayaran diproses melalui halaman checkout resmi kami. Retceh Hunter tidak menerima pembayaran di luar checkout resmi untuk produk di website ini.</li><li>Harga dapat berubah sewaktu-waktu; harga yang berlaku adalah harga saat checkout selesai.</li></ul><h4>4. Batasan Tanggung Jawab</h4><ul><li>Produk disediakan sebagaimana adanya sesuai deskripsi. Kerugian akibat modifikasi yang dilakukan pembeli di luar panduan resmi bukan tanggung jawab penjual.</li><li>*Fitur yang bergantung pada layanan pihak ketiga (mis. WhatsApp, payment gateway) mengikuti kebijakan dan ketersediaan layanan tersebut.</li></ul>",
      refund: "<h3>Kebijakan Refund — Produk Digital</h3><p>Karena produk bersifat digital dan file langsung dapat di-download setelah pembayaran, refund diberikan secara terbatas pada kondisi berikut:</p><h4>Refund DAPAT diajukan jika:</h4><ul><li>File rusak / tidak lengkap dan penjual tidak dapat menyediakan file pengganti yang berfungsi dalam 7 hari kerja.</li><li>Produk terbukti tidak sesuai deskripsi material di halaman produk (fitur utama yang dijanjikan tidak ada).</li><li>Terjadi pembelian ganda (double charge) untuk produk dan lisensi yang sama.</li></ul><h4>Refund TIDAK dapat diajukan jika:</h4><ul><li>Pembeli berubah pikiran, salah memilih produk, atau tidak membaca deskripsi dan kebutuhan server terlebih dahulu.</li><li>Kendala berasal dari hosting / perangkat pembeli yang tidak memenuhi requirement yang tertulis.</li><li>Pembeli telah melanggar lisensi (mis. membagikan atau menjual ulang file).</li><li>Pengajuan dilakukan lebih dari 7 hari kalender setelah pembelian tanpa kendala yang dilaporkan sebelumnya.</li></ul><h4>Cara mengajukan</h4><p>Hubungi support melalui WhatsApp / email dengan menyertakan nomor invoice, nama produk, dan bukti kendala (screenshot / video). Proses verifikasi maksimal 3 hari kerja. Refund yang disetujui diproses kembali ke metode pembayaran asal.</p>",
      privacy: "<h3>Kebijakan Privasi</h3><p>Retceh Hunter menghormati privasi pembeli dan hanya memproses data seperlunya untuk transaksi dan support.</p><h4>Data yang diproses</h4><ul><li>Data transaksi (nama produk, lisensi, invoice) diproses melalui sistem pembayaran resmi — kami menerima ringkasannya untuk keperluan pengiriman produk dan support.</li><li>Pesan yang kamu kirim ke support (WhatsApp / email) hanya dipakai untuk menjawab pertanyaan dan membantu instalasi.</li></ul><h4>Yang tidak kami lakukan</h4><ul><li>Kami tidak menjual atau membagikan data pembeli ke pihak ketiga untuk pemasaran.</li><li>Kami tidak pernah meminta password akun, kode OTP, PIN, atau data kartu pembayaran. Pembayaran hanya terjadi di halaman checkout resmi.</li></ul><h4>Keamanan & kontak</h4><p>Jika kamu ingin menanyakan atau meminta penghapusan riwayat percakapan support, hubungi tuanmrx039@gmail.com.</p>",
      delivery: "<h3>Pengiriman Digital</h3><p>Semua produk Retceh Hunter dikirim secara digital — tidak ada pengiriman fisik.</p><ul><li><b>Waktu:</b> Instan, segera setelah pembayaran terkonfirmasi.</li><li><b>Cara:</b> File tersedia di halaman download pembeli dan tautan unduhan dikirim ke email yang digunakan saat checkout.</li><li><b>Format:</b> File .ZIP berisi source code, database (.sql), dan dokumentasi instalasi (PDF / README).</li><li><b>Jika file belum muncul:</b> Tunggu maksimal 15 menit, cek folder spam email, lalu hubungi support dengan nomor invoice kamu.</li><li><b>Akses download:</b> Simpan dan backup file yang sudah di-download. Akses dapat ditutup jika terdeteksi pelanggaran lisensi.</li></ul>"
    },
    en: {
      terms: "<h3>Terms & Conditions</h3><p>These terms govern the purchase and use of source code sold by Retceh Hunter.</p><h4>1. Products</h4><ul><li>Products are digital goods consisting of website / application source code, database files, and documentation.</li><li>The description, features, and tech stack stated on the product page define the contents of the package the buyer receives.</li></ul><h4>2. License</h4><ul><li>Each purchase applies only to the selected license (Regular or Extended) and does not transfer copyright of the source code to the buyer.</li><li>Buyers may not resell, share, rent out, or re-upload the source code, whether free or paid.</li></ul><h4>3. Payment</h4><ul><li>All payments are processed through our official checkout. Retceh Hunter does not accept payments outside the official checkout for products on this website.</li><li>Prices may change at any time; the price that applies is the price when checkout is completed.</li></ul><h4>4. Limitation of Liability</h4><ul><li>Products are provided as described. Losses caused by modifications made by the buyer outside the official guide are not the seller's responsibility.</li><li>*Features that depend on third-party services (e.g. WhatsApp, payment gateways) follow those services' policies and availability.</li></ul>",
      refund: "<h3>Refund Policy — Digital Products</h3><p>Because the products are digital and files can be downloaded immediately after payment, refunds are granted only under the following conditions:</p><h4>Refunds MAY be requested if:</h4><ul><li>The file is damaged / incomplete and the seller cannot provide a working replacement within 7 business days.</li><li>The product is proven to materially differ from the product page description (a promised main feature is missing).</li><li>A duplicate purchase (double charge) occurred for the same product and license.</li></ul><h4>Refunds may NOT be requested if:</h4><ul><li>The buyer changed their mind, chose the wrong product, or did not read the description and server requirements beforehand.</li><li>The issue comes from the buyer's hosting / device not meeting the stated requirements.</li><li>The buyer has violated the license (e.g. sharing or reselling the files).</li><li>The request is made more than 7 calendar days after purchase without a previously reported issue.</li></ul><h4>How to request</h4><p>Contact support via WhatsApp / email with your invoice number, product name, and proof of the issue (screenshot / video). Verification takes up to 3 business days. Approved refunds are processed back to the original payment method.</p>",
      privacy: "<h3>Privacy Policy</h3><p>Retceh Hunter respects buyer privacy and only processes data as needed for transactions and support.</p><h4>Data processed</h4><ul><li>Transaction data (product name, license, invoice) is processed through our official payment system — we receive a summary of it for product delivery and support purposes.</li><li>Messages you send to support (WhatsApp / email) are only used to answer your questions and help with installation.</li></ul><h4>What we never do</h4><ul><li>We do not sell or share buyer data with third parties for marketing.</li><li>We never ask for account passwords, OTP codes, PINs, or payment card details. Payments only happen on official checkout pages.</li></ul><h4>Security & contact</h4><p>If you would like to ask about or request deletion of your support conversation history, contact tuanmrx039@gmail.com.</p>",
      delivery: "<h3>Digital Delivery</h3><p>All Retceh Hunter products are delivered digitally — there is no physical shipping.</p><ul><li><b>Timing:</b> Instant, as soon as payment is confirmed.</li><li><b>How:</b> Files are available on the buyer's download page and a download link is sent to the checkout email.</li><li><b>Format:</b> A .ZIP file containing the source code, database (.sql), and installation documentation (PDF / README).</li><li><b>If the files don't appear:</b> Wait up to 15 minutes, check your email spam folder, then contact support with your invoice number.</li><li><b>Download access:</b> Save and back up the files you download. Access may be closed if a license violation is detected.</li></ul>"
    }
  };

  var T = {
    id: { lic: "Lisensi Regular • Sekali bayar", detail: "Detail", buy: "Beli Sekarang", featTitle: "Fitur utama", incTitle: "Yang kamu dapatkan", incBody: "Full source code (tanpa enkripsi), file database .sql, dokumentasi instalasi, update minor gratis, dan support instalasi sesuai jam operasional. Tidak termasuk hosting, domain, dan jasa custom.", buyNow: "Beli Sekarang — Checkout Aman", instant: "Pengiriman instan setelah pembayaran terkonfirmasi.", toast: "Email support disalin ✓" },
    en: { lic: "Regular License • One-time payment", detail: "Details", buy: "Buy Now", featTitle: "Key features", incTitle: "What you get", incBody: "Full source code (unencrypted), .sql database file, installation documentation, free minor updates, and installation support during store hours. Hosting, domain, and custom work are not included.", buyNow: "Buy Now — Secure Checkout", instant: "Instant delivery after your payment is confirmed.", toast: "Support email copied ✓" }
  };

  var I18N_EN = {
    topbar1: "Secure & verified payments",
    topbar2: "• Instant file delivery after confirmed payment • Clear license on every product •",
    topbarLink: "Visit Our Store →",
    brandTag: "Source Code Store",
    navKatalog: "Catalog", navLisensi: "License", navCara: "How to Buy", navKebijakan: "Policies", navKontak: "Contact",
    navCreem: "🛒 Store Catalog",
    navLogin: "Sign In", navRegister: "Register", signOut: "Sign Out",
    authTabLogin: "Sign In", authTabRegister: "Register",
    authSub: "Sign in or create an account to save your session at Retceh Hunter.",
    authGoogle: "Continue with Google", authOr: "or use email",
    authNameLabel: "Full name", authEmailLabel: "Email", authPassLabel: "Password",
    authNote: "Email & password accounts are stored securely in the Laravel database. Google OAuth can be enabled later via Laravel Socialite.",
    authShop: "Start Shopping",
    heroPill: "Store open • Support Mon–Sat 09:00–21:00 WIB (GMT+7)",
    heroH1: "Website &amp; app source code, <em>ready to use</em> — no starting from zero.",
    heroLead: "Retceh Hunter sells original website and application source code built by our team — complete with database, installation documentation, and clear usage licenses. Perfect for SMEs, freelancers, agencies, and project work.",
    heroCta1: "🛒 Browse the Catalog", heroCta2: "Buy Now", heroCta3: "How to Buy",
    trust1: "✓ <b>Full source code</b> — never nulled / pirated versions",
    trust2: "✓ <b>Instant download</b> after payment",
    trust3: "✓ <b>File guarantee</b> as described",
    codePre: "<span class=\"c-c\">// Every purchase includes:</span>\n<span class=\"c-k\">✓</span> Full source code <span class=\"c-s\">(unencrypted)</span>\n<span class=\"c-k\">✓</span> Database file <span class=\"c-s\">.sql</span> + sample seeder\n<span class=\"c-k\">✓</span> Installation guide <span class=\"c-f\">step-by-step</span>\n<span class=\"c-k\">✓</span> Admin demo account to try\n<span class=\"c-k\">✓</span> Free minor updates\n<span class=\"c-k\">✓</span> Installation support via chat\n\n<span class=\"c-c\">// Not included: hosting, domain,</span>\n<span class=\"c-c\">// and custom work beyond product features.</span>",
    feat1H: "Instant Delivery", feat1P: "Once your payment is confirmed, the download link appears in your dashboard and is sent to your email.",
    feat2H: "Clear Written License", feat2P: "Every product has transparent usage rules: how many projects it covers, and what is not allowed.",
    feat3H: "Original Products", feat3P: "All source code is original work by the Retceh Hunter team. We never sell pirated, nulled, or other people's products.",
    feat4H: "Installation Support", feat4P: "We help until your install works on your hosting / localhost following the guide. Support is active during store hours.",
    catLabel: "Product Catalog", catH2: "Pick the source code that fits your needs", catP: "The listed price is the final price — no hidden fees. Features, tech stack, and package contents are shown on every product before you buy.",
    filtSemua: "All", filtMobile: "Mobile Apps", filtSistem: "Systems / Admin",
    catEmpty: "No products found. Try another keyword or category.",
    catNote: "The <b>Buy Now</b> button takes you to the official checkout page to complete your payment securely. Please read the product description and license before checking out.",
    buyLabel: "How to Buy", buyH2: "Buy safely in 4 easy steps", buyP: "All transactions are processed through our official checkout. We never ask for account passwords, OTP codes, or transfers to personal accounts outside official checkout.",
    step1H: "Choose a Product", step1P: "Open the product details and check the features, tech stack, demo, and license type you need.",
    step2H: "Click Buy Now", step2P: "You are taken to the official checkout page. Enter your active email for file delivery.",
    step3H: "Complete Payment", step3P: "Pay using the methods available at checkout. Keep your payment proof / invoice.",
    step4H: "Download &amp; Install", step4P: "Files are instantly available for download and sent to your email. Follow the installation guide, or contact support if you get stuck.",
    buyCta: "🛒 Open the Retceh Hunter Store",
    buyNote: "Every product can be purchased directly from its product card — official &amp; secure checkout",
    licLabel: "Usage License", licH2: "One price, clear rules", licP: "The license is chosen at checkout. Catalog prices are Regular License prices. For client / commercial work, choose the Extended License.",
    licRegH: "Regular License", licRegPrice: "Catalog price", licRegP: "For 1 personal project / your own business.",
    licReg1: "Use on 1 domain / 1 released app", licReg2: "May be modified to fit that project", licReg3: "Full source code + database + documentation", licReg4: "Free minor updates for the purchased version", licReg5: "May not be resold / shared with others", licReg6: "May not be used for paid client projects",
    licExtPill: "Best for freelancers &amp; agencies", licExtH: "Extended License", licExtPrice: "2× the catalog price", licExtP: "For client projects and commercial use.",
    licExt1: "All Regular License benefits", licExt2: "Use for 1 paid client project", licExt3: "May be installed on the client's domain under their name", licExt4: "Priority installation support", licExt5: "Still may not be resold as raw source code", licExt6: "May not be uploaded to marketplaces / free forums",
    licNote: "License violations — such as reselling, sharing files, or claiming the work as your own to resell — may result in license revocation and loss of download access without a refund, in accordance with the Terms &amp; Conditions below.",
    whopH2: "Transparent, trusted &amp; clear",
    whopP: "This page exists so prospective buyers can clearly judge this store: who the seller is, what is sold, how much it costs, and what the refund and support rules are.",
    whop1: "<span>✓</span> Business identity &amp; description clearly stated",
    whop2: "<span>✓</span> Transparent product descriptions, features &amp; prices",
    whop3: "<span>✓</span> Written refund policy for digital products",
    whop4: "<span>✓</span> Terms &amp; Conditions + Privacy Policy available",
    whop5: "<span>✓</span> Active support contact &amp; clear operating hours",
    whop6: "<span>✓</span> Usage license rules on every product",
    whop7: "<span>✓</span> No pirated / nulled / illegal products sold",
    whop8: "<span>✓</span> Secure payments through official checkout",
    whopCta: "Explore Our Catalog →",
    faqLabel: "Frequently Asked",
    faqQ1: "Is the source code complete and fully editable?", faqA1: "Yes. You receive the full unencrypted source code, database files, and documentation. You can edit the design, features, and database according to the license you purchased.",
    faqQ2: "How do I receive the product after paying?", faqA2: "Delivery is digital and instant. Once your payment is confirmed, the files are available for download in your dashboard and a link is also sent to the email you used at checkout.",
    faqQ3: "Is there a demo before buying?", faqA3: "Every product page lists its features and tech stack in detail. Selected products include a demo account — this is stated in the product details. If you're unsure, ask support before checking out.",
    faqQ4: "Can I resell this source code?", faqA4: "No. Both license types prohibit reselling, sharing files, and re-uploading the raw source code in any form. The Extended License only permits use for one client project, not selling the files.",
    faqQ5: "What if the files can't be installed or don't match the description?", faqA5: "Contact support within 7 days of purchase with your invoice number and a screenshot of the error. If the files are proven damaged / not as described and we cannot fix them, you are entitled to a refund under the Refund Policy below.",
    faqQ6: "Does the price include hosting and a domain?", faqA6: "No. The price covers the source code, database, and documentation only. Hosting, domains, third-party licenses, and custom work beyond the product's built-in features are not included.",
    polLabel: "Store Policies", polH2: "Terms, Privacy &amp; Refunds", polP: "Last updated: October 26, 2026. By purchasing from Retceh Hunter, you agree to the following policies.",
    tabTerms: "Terms &amp; Conditions", tabRefund: "Refund Policy", tabPrivacy: "Privacy Policy", tabDelivery: "Digital Delivery",
    ctLabel: "Contact Us", ctH2: "Need help before buying?",
    ctCardP: "Ask about product fit, licensing, or installation issues. Include the product name and your invoice number (if you've already bought) so we can help faster. Never share your password or OTP code with anyone, including people claiming to be Retceh Hunter.",
    ctCopy: "Copy Support Email",
    ctInfoH: "Store Information",
    ctInfo: "<li><b style=\"color:var(--ink)\">Store name:</b> Retceh Hunter</li><li><b style=\"color:var(--ink)\">Products:</b> Website &amp; application source code (digital)</li><li><b style=\"color:var(--ink)\">Payment:</b> Official &amp; secure online checkout</li><li><b style=\"color:var(--ink)\">Catalog:</b> Available directly on this page</li><li><b style=\"color:var(--ink)\">Support hours:</b> Monday–Saturday, 09:00–21:00 WIB</li><li><b style=\"color:var(--ink)\">Delivery:</b> Digital, instant after payment</li>",
    ftDesc: "An original website and application source code store for SMEs, freelancers, and agencies in Indonesia. Payments are processed securely online.",
    ftNavH: "Navigation", ftNav1: "Product Catalog", ftNav2: "License", ftNav3: "How to Buy",
    ftPolH: "Policies", ftPol1: "Terms &amp; Conditions", ftPol2: "Refund Policy", ftPol3: "Privacy Policy", ftPol4: "Digital Delivery",
    ftHelpH: "Help", ftHelp1: "Support Contact", ftHelp3: "Retceh Hunter Store",
    ftCopy: "© 2026 Retceh Hunter. All source code sold is original work protected by copyright. Reselling or distributing without written permission is prohibited. This page is the store's official website for product information and payment platform verification purposes.",
    stat1: "Ready-to-use products", stat2: "Product categories", stat3: "License options", stat4: "Original source code"
  };

  var I18N_PH_EN = { searchPh: "Search products… e.g. cashier, flutter, online store" };
  var TITLES = { id: "Retceh Hunter — Source Code Website & Aplikasi Siap Pakai", en: "Retceh Hunter — Ready-to-Use Website & App Source Code" };
  var DESCS = {
    id: "Retceh Hunter — Toko source code website dan aplikasi siap pakai. Full source code, dokumentasi instalasi, lisensi jelas, pembayaran aman dan pengiriman instan.",
    en: "Retceh Hunter — Ready-to-use website and app source code store. Full source code, installation documentation, clear licenses, secure payments, and instant delivery."
  };

  var ORIG = {}, ORIGPH = {};
  document.querySelectorAll("[data-i18n]").forEach(function (el) { ORIG[el.getAttribute("data-i18n")] = el.innerHTML; });
  document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { ORIGPH[el.getAttribute("data-i18n-ph")] = el.getAttribute("placeholder") || ""; });

  function rp(n) { return "$" + Number(n).toLocaleString("en-US"); }
  function showToast(msg) {
    var toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(function () { toast.classList.remove("show"); }, 2400);
  }

  var grid = document.getElementById("grid");
  var activeFilter = "semua";
  var currentPolicy = "terms";

  function render() {
    var q = (document.getElementById("search").value || "").toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      var okF = activeFilter === "semua" || p.cat === activeFilter;
      var okQ = !q || (p.name + " " + p.desc + " " + p.stack.join(" ") + " " + (p.nameEn || "") + " " + (p.descEn || "")).toLowerCase().indexOf(q) > -1;
      return okF && okQ;
    });
    document.getElementById("empty").style.display = list.length ? "none" : "block";
    grid.innerHTML = list.map(function (p) {
      var badge = L(p, "badge");
      var disc = Math.round((1 - p.price / p.old) * 100);
      return '<article class="card">'
        + '<div class="thumb" style="background:' + p.color + '">' + (badge ? '<span class="badge">' + badge + '</span>' : '') + '<span class="disc">-' + disc + '%</span>'
        + '<span class="t-cat">' + L(p, "catLabel") + ' • ' + p.version + '</span>'
        + '<span class="t-title">$ download ' + L(p, "name").toLowerCase().replace(/[^a-z0-9]+/g, "-") + '.zip<br>✓ source &nbsp; ✓ database &nbsp; ✓ docs</span></div>'
        + '<div class="card-body"><h3>' + L(p, "name") + '</h3><p>' + L(p, "desc") + '</p>'
        + '<div class="stack">' + p.stack.map(function (s) { return "<span>" + s + "</span>"; }).join("") + '</div>'
        + '<div class="price-row"><div><span class="old">' + rp(p.old) + '</span><div class="price">' + rp(p.price) + '<small>' + T[LANG].lic + '</small></div></div></div>'
        + '<div style="display:flex;gap:8px"><button class="btn btn-outline btn-sm" style="flex:1" data-detail-id="' + p.id + '">' + T[LANG].detail + '</button>'
        + '<a class="btn btn-teal btn-sm" style="flex:1" href="' + p.buyUrl + '" target="_blank" rel="noopener">' + T[LANG].buy + '</a></div>'
        + '</div></article>';
    }).join("");
    if (window.RETCEH_ANIM && typeof window.RETCEH_ANIM.animateCatalog === "function") {
      window.RETCEH_ANIM.animateCatalog();
    }
  }

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-detail-id]");
    if (btn) openDetail(Number(btn.getAttribute("data-detail-id")));
  });

  document.getElementById("search").addEventListener("input", render);
  document.querySelectorAll(".filter-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".filter-btn").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      activeFilter = b.getAttribute("data-filter");
      render();
    });
  });

  function openDetail(id) {
    var p = PRODUCTS.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    document.getElementById("modalContent").innerHTML =
      '<span class="pill">' + L(p, "catLabel") + ' • ' + p.version + ' • ' + L(p, "demo") + '</span>'
      + '<h3 style="margin-top:12px">' + L(p, "name") + '</h3>'
      + '<p style="color:var(--muted)">' + L(p, "desc") + '</p>'
      + '<div class="stack" style="margin:12px 0">' + p.stack.map(function (s) { return "<span>" + s + "</span>"; }).join("") + '</div>'
      + '<h4 style="margin:16px 0 8px">' + T[LANG].featTitle + '</h4><ul style="margin:0;padding-left:18px;color:var(--muted);display:grid;gap:6px">'
      + L(p, "features").map(function (f) { return "<li>" + f + "</li>"; }).join("") + '</ul>'
      + '<h4 style="margin:16px 0 8px">' + T[LANG].incTitle + '</h4><p style="color:var(--muted);margin:0">' + T[LANG].incBody + '</p>'
      + '<div class="price-row" style="margin-top:18px"><div><span class="old">' + rp(p.old) + '</span><div class="price">' + rp(p.price) + '</div></div><span style="font-size:13px;color:var(--muted)">Extended: ' + rp(p.price * 2) + '</span></div>'
      + '<a class="btn btn-teal" style="width:100%;margin-top:14px" href="' + p.buyUrl + '" target="_blank" rel="noopener">' + T[LANG].buyNow + '</a>'
      + '<p style="font-size:12.5px;color:var(--muted);text-align:center;margin:10px 0 0">' + T[LANG].instant + '</p>';
    document.getElementById("overlay").classList.add("open");
  }
  window.openDetail = openDetail;

  document.getElementById("closeModal").addEventListener("click", function () { document.getElementById("overlay").classList.remove("open"); });
  document.getElementById("overlay").addEventListener("click", function (e) { if (e.target === this) this.classList.remove("open"); });

  function showPolicy(key) {
    currentPolicy = key;
    document.querySelectorAll(".ptab").forEach(function (t) { t.classList.toggle("active", t.getAttribute("data-policy") === key); });
    document.getElementById("policyBox").innerHTML = POLICIES[LANG][key];
  }
  document.querySelectorAll(".ptab").forEach(function (t) {
    t.addEventListener("click", function () { showPolicy(t.getAttribute("data-policy")); });
  });

  document.getElementById("copyEmail").addEventListener("click", function () {
    var email = "tuanmrx039@gmail.com";
    if (navigator.clipboard) { navigator.clipboard.writeText(email); }
    showToast(T[LANG].toast);
  });

  function setLang(l) {
    LANG = l;
    document.documentElement.lang = l;
    document.title = TITLES[l];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", DESCS[l]);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      el.innerHTML = l === "en" ? (I18N_EN[k] !== undefined ? I18N_EN[k] : ORIG[k]) : ORIG[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      el.setAttribute("placeholder", l === "en" ? (I18N_PH_EN[k] || ORIGPH[k]) : ORIGPH[k]);
    });
    document.querySelectorAll(".lang-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-lang") === l); });
    render();
    showPolicy(currentPolicy);
    applyAuthTexts();
    if (window.RETCEH_ANIM && typeof window.RETCEH_ANIM.refreshHeadings === "function") {
      window.RETCEH_ANIM.refreshHeadings();
    }
  }
  document.querySelectorAll(".lang-btn").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  /* ===== Laravel Session Auth ===== */
  var AUTH_T = {
    id: {
      loginTitle: "Masuk ke akun kamu", registerTitle: "Buat akun Retceh Hunter",
      loginBtn: "Masuk", registerBtn: "Daftar Sekarang", loading: "Memproses…",
      googleInfo: "Google OAuth belum dikonfigurasi. Silakan masuk atau daftar menggunakan email.",
      welcome: "Selamat datang, ", successSub: "Kamu sudah masuk. Selamat berbelanja di Retceh Hunter.",
      signedOut: "Kamu sudah keluar. Sampai jumpa!",
      namePh: "Nama kamu", emailPh: "nama@email.com", passPh: "Minimal 6 karakter",
      errGeneric: "Terjadi kesalahan. Periksa kembali data kamu."
    },
    en: {
      loginTitle: "Sign in to your account", registerTitle: "Create your Retceh Hunter account",
      loginBtn: "Sign In", registerBtn: "Create Account", loading: "Processing…",
      googleInfo: "Google OAuth is not configured yet. Please sign in or register with email.",
      welcome: "Welcome, ", successSub: "You're signed in. Happy shopping at Retceh Hunter.",
      signedOut: "You have signed out. See you soon!",
      namePh: "Your name", emailPh: "name@email.com", passPh: "At least 6 characters",
      errGeneric: "Something went wrong. Please check your input."
    }
  };

  var authMode = "login";
  var signedInName = (CONFIG.user && CONFIG.user.name) ? CONFIG.user.name : "";

  function setAuthError(msg) {
    var el = document.getElementById("authError");
    if (!el) return;
    if (msg) {
      el.textContent = msg;
      el.style.display = "block";
    } else {
      el.textContent = "";
      el.style.display = "none";
    }
  }

  function applyAuthTexts() {
    var t = AUTH_T[LANG];
    document.getElementById("authTitle").textContent = authMode === "login" ? t.loginTitle : t.registerTitle;
    document.getElementById("authSubmit").textContent = authMode === "login" ? t.loginBtn : t.registerBtn;
    document.getElementById("authName").setAttribute("placeholder", t.namePh);
    document.getElementById("authEmail").setAttribute("placeholder", t.emailPh);
    document.getElementById("authPass").setAttribute("placeholder", t.passPh);
    if (signedInName) {
      document.getElementById("authWelcome").textContent = t.welcome + signedInName + "!";
      document.getElementById("authSuccessSub").textContent = t.successSub;
    }
  }

  function syncAuthTabs() {
    document.querySelectorAll(".auth-tab").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-authtab") === authMode); });
    document.getElementById("nameField").style.display = authMode === "register" ? "block" : "none";
    document.getElementById("authName").required = authMode === "register";
    document.getElementById("authPass").setAttribute("autocomplete", authMode === "register" ? "new-password" : "current-password");
    setAuthError("");
    applyAuthTexts();
  }

  function openAuth(mode) {
    authMode = mode || "login";
    document.getElementById("authFormView").style.display = "block";
    document.getElementById("authSuccess").style.display = "none";
    syncAuthTabs();
    document.getElementById("authOverlay").classList.add("open");
  }

  function closeAuth() { document.getElementById("authOverlay").classList.remove("open"); }

  function setSignedInUI(name, showSuccess) {
    signedInName = name;
    document.getElementById("accountAvatar").textContent = (name.charAt(0) || "A").toUpperCase();
    document.getElementById("accountName").textContent = name;
    document.getElementById("navLogin").style.display = "none";
    document.getElementById("navRegister").style.display = "none";
    document.getElementById("accountWrap").style.display = "block";
    if (showSuccess) {
      document.getElementById("authFormView").style.display = "none";
      document.getElementById("authSuccess").style.display = "block";
    }
    applyAuthTexts();
  }

  if (signedInName) {
    setSignedInUI(signedInName, false);
  }

  document.getElementById("navLogin").addEventListener("click", function () { openAuth("login"); });
  document.getElementById("navRegister").addEventListener("click", function () { openAuth("register"); });
  document.querySelectorAll(".auth-tab").forEach(function (b) {
    b.addEventListener("click", function () { authMode = b.getAttribute("data-authtab"); syncAuthTabs(); });
  });
  document.getElementById("closeAuth").addEventListener("click", closeAuth);
  document.getElementById("authOverlay").addEventListener("click", function (e) { if (e.target === this) closeAuth(); });
  document.getElementById("authShopBtn").addEventListener("click", function () {
    closeAuth();
    if (window.RETCEH_LENIS) {
      window.RETCEH_LENIS.scrollTo("#katalog", { offset: -74 });
    } else {
      document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
    }
  });

  document.getElementById("googleBtn").addEventListener("click", function () {
    setAuthError(AUTH_T[LANG].googleInfo);
  });

  document.getElementById("authForm").addEventListener("submit", function (e) {
    e.preventDefault();
    setAuthError("");
    var submitBtn = document.getElementById("authSubmit");
    var email = document.getElementById("authEmail").value.trim();
    var password = document.getElementById("authPass").value;
    var name = document.getElementById("authName").value.trim();
    var url = authMode === "register" ? ROUTES.register : ROUTES.login;
    var payload = authMode === "register" ? { name: name, email: email, password: password } : { email: email, password: password };

    submitBtn.disabled = true;
    submitBtn.textContent = AUTH_T[LANG].loading;

    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "X-CSRF-TOKEN": CSRF_TOKEN
      },
      body: JSON.stringify(payload)
    })
      .then(function (res) { return res.json().then(function (data) { return { ok: res.ok, data: data }; }); })
      .then(function (result) {
        submitBtn.disabled = false;
        applyAuthTexts();
        if (!result.ok) {
          var firstErr = result.data && result.data.errors
            ? Object.values(result.data.errors)[0][0]
            : (result.data && result.data.message ? result.data.message : AUTH_T[LANG].errGeneric);
          setAuthError(firstErr);
          return;
        }
        if (result.data.csrf_token) {
          CSRF_TOKEN = result.data.csrf_token;
          var meta = document.querySelector('meta[name="csrf-token"]');
          if (meta) meta.setAttribute("content", CSRF_TOKEN);
        }
        document.getElementById("authForm").reset();
        setSignedInUI(result.data.user.name, true);
      })
      .catch(function () {
        submitBtn.disabled = false;
        applyAuthTexts();
        setAuthError(AUTH_T[LANG].errGeneric);
      });
  });

  document.getElementById("accountChip").addEventListener("click", function (e) {
    e.stopPropagation();
    document.getElementById("accountMenu").classList.toggle("open");
  });
  document.addEventListener("click", function () { document.getElementById("accountMenu").classList.remove("open"); });

  document.getElementById("signOutBtn").addEventListener("click", function () {
    fetch(ROUTES.logout, {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "X-CSRF-TOKEN": CSRF_TOKEN
      }
    })
      .then(function (res) { return res.json().catch(function () { return {}; }); })
      .then(function (data) {
        if (data && data.csrf_token) {
          CSRF_TOKEN = data.csrf_token;
          var meta = document.querySelector('meta[name="csrf-token"]');
          if (meta) meta.setAttribute("content", CSRF_TOKEN);
        }
        signedInName = "";
        document.getElementById("accountWrap").style.display = "none";
        document.getElementById("accountMenu").classList.remove("open");
        document.getElementById("navLogin").style.display = "";
        document.getElementById("navRegister").style.display = "";
        showToast(AUTH_T[LANG].signedOut);
      });
  });

  /* ===== Scroll reveal animations ===== */
  (function () {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    var els = document.querySelectorAll(".whop,details,.toolbar,.codewin,.stats,.stat");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    els.forEach(function (el, i) {
      el.classList.add("rv");
      el.style.transitionDelay = ((i % 4) * 60) + "ms";
      io.observe(el);
    });
    setTimeout(function () { els.forEach(function (el) { el.classList.add("in"); }); }, 2500);
  })();

  var startLang = ((navigator.language || "id").toLowerCase().indexOf("en") === 0) ? "en" : "id";
  setLang(startLang);
})();
