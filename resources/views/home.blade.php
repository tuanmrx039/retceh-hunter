@extends('layouts.app')

@section('content')
<main id="beranda" class="wrap">
  <!-- HERO -->
  <div class="hero-band">
    <img class="hero-art" src="{{ asset('images/logo.jpg') }}" alt="">
    <div class="hero-veil"></div>
    <div class="hero">
      <div>
        <div class="hero-brand">Retceh Hunter</div>
        <span class="pill"><span class="dot"></span> <span data-i18n="heroPill">Toko buka • Support Senin–Sabtu 09.00–21.00 WIB</span></span>
        <h1 data-i18n="heroH1">Source code website &amp; aplikasi <em>siap pakai</em>, tanpa mulai dari nol.</h1>
        <p class="lead" data-i18n="heroLead">Retceh Hunter menjual source code website dan aplikasi original buatan tim kami — lengkap dengan database, dokumentasi instalasi, dan lisensi penggunaan yang jelas. Cocok untuk UMKM, freelancer, agency, dan tugas project.</p>
        <div class="hero-cta">
          <a class="btn btn-teal" href="#katalog" data-i18n="heroCta1">🛒 Jelajahi Katalog</a>
          <a class="btn btn-teal" href="#katalog" data-i18n="heroCta2">Beli Sekarang</a>
          <a class="btn btn-outline" href="#cara-beli" data-i18n="heroCta3">Cara Membeli</a>
        </div>
        <div class="trust">
          <span data-i18n="trust1">✓ <b>Full source code</b> — bukan versi nulled / bajakan</span>
          <span data-i18n="trust2">✓ <b>Download instan</b> setelah pembayaran</span>
          <span data-i18n="trust3">✓ <b>Garansi file</b> sesuai deskripsi</span>
        </div>
        <div class="stats">
          <div class="stat"><b>{{ $productCount }}</b><span data-i18n="stat1">Produk siap pakai</span></div>
          <div class="stat"><b>{{ $categoriesCount }}</b><span data-i18n="stat2">Kategori produk</span></div>
          <div class="stat"><b>2</b><span data-i18n="stat3">Pilihan lisensi</span></div>
          <div class="stat"><b>100%</b><span data-i18n="stat4">Source code original</span></div>
        </div>
      </div>
      <div class="codewin" aria-label="Contoh struktur source code yang didapat">
        <div class="codewin-head"><span class="cd" style="background:#F87171"></span><span class="cd" style="background:#FBBF24"></span><span class="cd" style="background:#34D399"></span></div>
        <pre data-i18n="codePre"><span class="c-c">// Setiap pembelian sudah termasuk:</span>
<span class="c-k">✓</span> Full source code <span class="c-s">(tanpa enkripsi)</span>
<span class="c-k">✓</span> File database <span class="c-s">.sql</span> + seeder contoh
<span class="c-k">✓</span> Panduan instalasi <span class="c-f">step-by-step</span>
<span class="c-k">✓</span> Akun demo admin untuk dicoba
<span class="c-k">✓</span> Update minor gratis
<span class="c-k">✓</span> Support instalasi via chat

<span class="c-c">// Tidak termasuk: hosting, domain,</span>
<span class="c-c">// dan jasa custom di luar fitur produk.</span></pre>
        <div class="codewin-foot"><span class="chip">Laravel</span><span class="chip">Flutter</span><span class="chip">React</span><span class="chip">Next.js</span><span class="chip">MySQL</span><span class="chip">Tailwind CSS</span></div>
      </div>
    </div>
  </div>

  <div class="ticker" aria-hidden="true"><div class="ticker-track">
    <span>Laravel 11 <b>✦</b></span><span>Vue 3 <b>✦</b></span><span>Flutter <b>✦</b></span><span>React <b>✦</b></span><span>Next.js <b>✦</b></span><span>Node.js <b>✦</b></span><span>TypeScript <b>✦</b></span><span>MySQL <b>✦</b></span><span>Tailwind CSS <b>✦</b></span><span>Firebase <b>✦</b></span>
    <span>Laravel 11 <b>✦</b></span><span>Vue 3 <b>✦</b></span><span>Flutter <b>✦</b></span><span>React <b>✦</b></span><span>Next.js <b>✦</b></span><span>Node.js <b>✦</b></span><span>TypeScript <b>✦</b></span><span>MySQL <b>✦</b></span><span>Tailwind CSS <b>✦</b></span><span>Firebase <b>✦</b></span>
  </div></div>

  <!-- KEUNGGULAN -->
  <section style="padding-top:10px">
    <div class="feat">
      <div class="feat-card">
        <div class="iconbox" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 19h14"/></svg>
        </div>
        <h3 data-i18n="feat1H">Pengiriman Instan</h3>
        <p data-i18n="feat1P">Setelah pembayaran terkonfirmasi, link download langsung muncul di dashboard dan dikirim ke email kamu.</p>
      </div>
      <div class="feat-card">
        <div class="iconbox" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg>
        </div>
        <h3 data-i18n="feat2H">Lisensi Tertulis Jelas</h3>
        <p data-i18n="feat2P">Setiap produk punya aturan pakai yang transparan: boleh untuk berapa project, dan apa yang tidak diperbolehkan.</p>
      </div>
      <div class="feat-card">
        <div class="iconbox" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
        </div>
        <h3 data-i18n="feat3H">Produk Original</h3>
        <p data-i18n="feat3P">Semua source code adalah karya original tim Retceh Hunter. Kami tidak menjual produk bajakan, nulled, atau milik orang lain.</p>
      </div>
      <div class="feat-card">
        <div class="iconbox" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="m10 8-2 2 2 2"/><path d="m14 8 2 2-2 2"/></svg>
        </div>
        <h3 data-i18n="feat4H">Support Instalasi</h3>
        <p data-i18n="feat4P">Dibantu sampai berhasil install di hosting / localhost sesuai panduan. Support aktif di jam operasional toko.</p>
      </div>
    </div>
  </section>

  <div class="orn" aria-hidden="true"><s></s><i></i><s></s></div>

  <!-- KATALOG -->
  <section id="katalog">
    <div class="sec-head"><div><div class="label" data-i18n="catLabel">Katalog Produk</div><h2 data-i18n="catH2">Pilih source code sesuai kebutuhanmu</h2><p data-i18n="catP">Harga yang tertera adalah harga final — tidak ada biaya tersembunyi. Detail fitur, tech stack, dan isi paket bisa dilihat di setiap produk sebelum membeli.</p></div></div>
    <div class="toolbar">
      <input id="search" type="search" placeholder="Cari produk… contoh: kasir, flutter, toko online" aria-label="Cari produk" data-i18n-ph="searchPh">
      <button class="filter-btn active" data-filter="semua" data-i18n="filtSemua">Semua</button>
      <button class="filter-btn" data-filter="website">Website</button>
      <button class="filter-btn" data-filter="mobile" data-i18n="filtMobile">Aplikasi Mobile</button>
      <button class="filter-btn" data-filter="sistem" data-i18n="filtSistem">Sistem / Admin</button>
    </div>
    <div class="grid" id="grid"></div>
    <div class="empty" id="empty" data-i18n="catEmpty">Produk tidak ditemukan. Coba kata kunci atau kategori lain.</div>
    <p style="color:var(--muted);font-size:13.5px;margin-top:14px" data-i18n="catNote">Tombol <b>Beli Sekarang</b> akan mengarahkan ke halaman checkout resmi untuk menyelesaikan pembayaran dengan aman. Pastikan kamu membaca deskripsi dan lisensi produk sebelum checkout.</p>
  </section>

  <!-- CARA BELI -->
  <section id="cara-beli">
    <div class="sec-head"><div><div class="label" data-i18n="buyLabel">Cara Membeli</div><h2 data-i18n="buyH2">Beli aman dalam 4 langkah mudah</h2><p data-i18n="buyP">Seluruh transaksi diproses melalui halaman checkout resmi kami. Kami tidak pernah meminta password akun, kode OTP, atau transfer ke rekening pribadi di luar checkout resmi.</p></div></div>
    <div class="steps">
      <div class="step"><div class="step-num">1</div><h3 data-i18n="step1H">Pilih Produk</h3><p data-i18n="step1P">Buka detail produk, cek fitur, tech stack, demo, dan jenis lisensi yang kamu butuhkan.</p></div>
      <div class="step"><div class="step-num">2</div><h3 data-i18n="step2H">Klik Beli Sekarang</h3><p data-i18n="step2P">Kamu diarahkan ke halaman checkout resmi. Masukkan email aktif untuk pengiriman file.</p></div>
      <div class="step"><div class="step-num">3</div><h3 data-i18n="step3H">Selesaikan Pembayaran</h3><p data-i18n="step3P">Bayar dengan metode yang tersedia di halaman checkout. Simpan bukti / invoice pembayaranmu.</p></div>
      <div class="step"><div class="step-num">4</div><h3 data-i18n="step4H">Download &amp; Install</h3><p data-i18n="step4P">File langsung tersedia untuk di-download dan dikirim ke email. Ikuti panduan instalasi, atau hubungi support jika kendala.</p></div>
    </div>
    <div style="text-align:center;margin-top:22px"><a class="btn btn-teal" href="#katalog" data-i18n="buyCta">🛒 Buka Toko Retceh Hunter</a><p style="color:var(--muted);font-size:13.5px;margin:10px 0 0" data-i18n="buyNote">Semua produk bisa dibeli langsung lewat tombol di tiap kartu produk — checkout resmi &amp; aman</p></div>
  </section>

  <!-- LISENSI -->
  <section id="lisensi">
    <div class="sec-head"><div><div class="label" data-i18n="licLabel">Lisensi Penggunaan</div><h2 data-i18n="licH2">Satu harga, aturan main yang jelas</h2><p data-i18n="licP">Lisensi dipilih saat checkout. Harga di katalog adalah harga Lisensi Regular. Untuk kebutuhan klien / komersial, pilih Lisensi Extended.</p></div></div>
    <div class="lic">
      <div class="lic-card">
        <h3 data-i18n="licRegH">Lisensi Regular</h3><div class="lp" data-i18n="licRegPrice">Sesuai harga katalog</div><p style="color:var(--muted);margin:0" data-i18n="licRegP">Untuk 1 project pribadi / bisnis milik sendiri.</p>
        <ul>
          <li data-i18n="licReg1">Dipakai untuk 1 domain / 1 aplikasi rilis</li>
          <li data-i18n="licReg2">Boleh dimodifikasi sesuai kebutuhan project tersebut</li>
          <li data-i18n="licReg3">Full source code + database + dokumentasi</li>
          <li data-i18n="licReg4">Update minor gratis untuk versi yang dibeli</li>
          <li class="no" data-i18n="licReg5">Tidak boleh dijual ulang / dibagikan ke orang lain</li>
          <li class="no" data-i18n="licReg6">Tidak boleh dipakai untuk project klien berbayar</li>
        </ul>
      </div>
      <div class="lic-card featured">
        <span class="pill" style="background:var(--amber-bg);border:0" data-i18n="licExtPill">Paling cocok untuk freelancer &amp; agency</span>
        <h3 style="margin-top:10px" data-i18n="licExtH">Lisensi Extended</h3><div class="lp" data-i18n="licExtPrice">2× harga katalog</div><p style="color:var(--muted);margin:0" data-i18n="licExtP">Untuk project klien dan penggunaan komersial.</p>
        <ul>
          <li data-i18n="licExt1">Semua benefit Lisensi Regular</li>
          <li data-i18n="licExt2">Boleh dipakai untuk 1 project klien berbayar</li>
          <li data-i18n="licExt3">Boleh dipasang di domain klien atas nama klien tersebut</li>
          <li data-i18n="licExt4">Prioritas support instalasi</li>
          <li class="no" data-i18n="licExt5">Tetap tidak boleh dijual ulang sebagai source code mentah</li>
          <li class="no" data-i18n="licExt6">Tidak boleh di-upload ke marketplace / forum gratis</li>
        </ul>
      </div>
    </div>
    <p style="color:var(--muted);font-size:14px;margin-top:14px" data-i18n="licNote">Pelanggaran lisensi — seperti menjual ulang, membagikan file, atau mengklaim karya sebagai milik sendiri untuk dijual kembali — dapat berakibat pencabutan lisensi dan penutupan akses download tanpa pengembalian dana, sesuai Syarat &amp; Ketentuan di bawah.</p>
  </section>

  <div class="orn" aria-hidden="true"><s></s><i></i><s></s></div>

  <!-- STORE TRANSPARENCY -->
  <section>
    <div class="whop">
      <h2 data-i18n="whopH2">Transparan, terpercaya &amp; jelas</h2>
      <p data-i18n="whopP">Halaman ini dibuat agar calon pembeli bisa menilai toko ini dengan jelas: siapa penjualnya, apa yang dijual, berapa harganya, dan bagaimana aturan refund serta support-nya.</p>
      <div class="checkgrid">
        <div data-i18n="whop1"><span>✓</span> Identitas &amp; deskripsi bisnis tertulis jelas</div>
        <div data-i18n="whop2"><span>✓</span> Deskripsi, fitur &amp; harga produk transparan</div>
        <div data-i18n="whop3"><span>✓</span> Kebijakan refund produk digital tertulis</div>
        <div data-i18n="whop4"><span>✓</span> Syarat &amp; Ketentuan + Kebijakan Privasi tersedia</div>
        <div data-i18n="whop5"><span>✓</span> Kontak support aktif &amp; jam operasional jelas</div>
        <div data-i18n="whop6"><span>✓</span> Aturan lisensi penggunaan di setiap produk</div>
        <div data-i18n="whop7"><span>✓</span> Tidak menjual produk bajakan / nulled / ilegal</div>
        <div data-i18n="whop8"><span>✓</span> Pembayaran aman melalui checkout resmi</div>
      </div>
      <div style="margin-top:22px"><a class="btn btn-teal" href="#katalog" data-i18n="whopCta">Jelajahi Katalog Kami →</a></div>
    </div>
  </section>

  <!-- FAQ -->
  <section id="faq">
    <div class="sec-head"><div><div class="label" data-i18n="faqLabel">Sering Ditanyakan</div><h2>FAQ</h2></div></div>
    <details><summary data-i18n="faqQ1">Apakah source code-nya full, bisa diedit semua?</summary><p data-i18n="faqA1">Ya. Kamu menerima full source code tanpa enkripsi, file database, dan dokumentasi. Kamu bisa mengedit tampilan, fitur, dan database sesuai lisensi yang dibeli.</p></details>
    <details><summary data-i18n="faqQ2">Bagaimana cara saya menerima produk setelah membayar?</summary><p data-i18n="faqA2">Pengiriman bersifat digital dan instan. Setelah pembayaran terkonfirmasi, file tersedia untuk di-download di dashboard dan tautan juga dikirim ke email yang kamu gunakan saat checkout.</p></details>
    <details><summary data-i18n="faqQ3">Apakah ada demo sebelum membeli?</summary><p data-i18n="faqA3">Setiap halaman produk mencantumkan daftar fitur dan tech stack secara detail. Untuk produk tertentu kami menyediakan akun demo — keterangannya tertulis di detail produk. Jika ragu, tanya support dulu sebelum checkout.</p></details>
    <details><summary data-i18n="faqQ4">Apakah saya boleh menjual ulang source code ini?</summary><p data-i18n="faqA4">Tidak. Kedua jenis lisensi melarang penjualan ulang, pembagian file, dan pengunggahan ulang source code mentah dalam bentuk apa pun. Lisensi Extended hanya mengizinkan pemakaian untuk satu project klien, bukan menjual file-nya.</p></details>
    <details><summary data-i18n="faqQ5">Bagaimana jika file tidak bisa di-install atau tidak sesuai deskripsi?</summary><p data-i18n="faqA5">Hubungi support maksimal 7 hari setelah pembelian dengan menyertakan nomor invoice dan screenshot error. Jika terbukti file rusak / tidak sesuai deskripsi dan tidak bisa kami perbaiki, kamu berhak atas pengembalian dana sesuai Kebijakan Refund di bawah.</p></details>
    <details><summary data-i18n="faqQ6">Apakah harga sudah termasuk hosting dan domain?</summary><p data-i18n="faqA6">Belum. Harga hanya untuk source code, database, dan dokumentasi. Hosting, domain, lisensi pihak ketiga, dan jasa custom di luar fitur bawaan produk tidak termasuk.</p></details>
  </section>

  <!-- KEBIJAKAN -->
  <section id="kebijakan">
    <div class="sec-head"><div><div class="label" data-i18n="polLabel">Kebijakan Toko</div><h2 data-i18n="polH2">Syarat, Privasi &amp; Refund</h2><p data-i18n="polP">Terakhir diperbarui: 26 Oktober 2026. Dengan membeli di Retceh Hunter, kamu menyetujui kebijakan berikut.</p></div></div>
    <div class="policy-tabs" role="tablist">
      <button class="ptab active" data-policy="terms" data-i18n="tabTerms">Syarat &amp; Ketentuan</button>
      <button class="ptab" data-policy="refund" data-i18n="tabRefund">Kebijakan Refund</button>
      <button class="ptab" data-policy="privacy" data-i18n="tabPrivacy">Kebijakan Privasi</button>
      <button class="ptab" data-policy="delivery" data-i18n="tabDelivery">Pengiriman Digital</button>
    </div>
    <div class="policy-box" id="policyBox"></div>
  </section>

  <!-- KONTAK -->
  <section id="kontak">
    <div class="sec-head"><div><div class="label" data-i18n="ctLabel">Hubungi Kami</div><h2 data-i18n="ctH2">Butuh bantuan sebelum membeli?</h2></div></div>
    <div class="contact">
      <div class="contact-card">
        <h3 style="margin:0 0 8px">Support Retceh Hunter</h3>
        <p style="color:var(--muted);margin:0 0 16px" data-i18n="ctCardP">Tanya kecocokan produk, lisensi, atau kendala instalasi. Sertakan nama produk dan nomor invoice (jika sudah membeli) agar dibantu lebih cepat. Jangan pernah membagikan password atau kode OTP kepada siapa pun, termasuk yang mengatasnamakan Retceh Hunter.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <a class="btn btn-teal" href="https://wa.me/6283821290471?text=Halo%20Retceh%20Hunter%2C%20saya%20mau%20tanya%20tentang%20produk%20source%20code." target="_blank" rel="noopener">💬 Chat WhatsApp</a>
          <button class="btn btn-outline" id="copyEmail" data-i18n="ctCopy">Salin Email Support</button>
        </div>
        <p class="mono" style="font-size:14px;margin:14px 0 0">tuanmrx039@gmail.com</p>
      </div>
      <div class="contact-card">
        <h3 style="margin:0 0 10px" data-i18n="ctInfoH">Informasi Toko</h3>
        <ul style="margin:0;padding-left:18px;color:var(--muted);font-size:14.5px;display:grid;gap:6px" data-i18n="ctInfo">
          <li><b style="color:var(--ink)">Nama toko:</b> Retceh Hunter</li>
          <li><b style="color:var(--ink)">Produk:</b> Source code website &amp; aplikasi digital</li>
          <li><b style="color:var(--ink)">Pembayaran:</b> Checkout online resmi &amp; aman</li>
          <li><b style="color:var(--ink)">Katalog:</b> Tersedia langsung di halaman ini</li>
          <li><b style="color:var(--ink)">Jam support:</b> Senin–Sabtu, 09.00–21.00 WIB</li>
          <li><b style="color:var(--ink)">Pengiriman:</b> Digital, instan setelah bayar</li>
        </ul>
      </div>
    </div>
  </section>
</main>
@endsection

@push('scripts')
<script>
  window.RETCEH_CONFIG = {
    products: @json($products),
    user: @json(auth()->check() ? ['id' => auth()->user()->id, 'name' => auth()->user()->name, 'email' => auth()->user()->email] : null),
    routes: {
      login: @json(route('auth.login')),
      register: @json(route('auth.register')),
      logout: @json(route('auth.logout'))
    }
  };
</script>
@endpush
