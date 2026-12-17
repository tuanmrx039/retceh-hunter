<div class="topbar">
  <span class="tb-main" data-i18n="topbar1">Pembayaran aman &amp; terverifikasi</span>
  <span data-i18n="topbar2">• Pengiriman file instan setelah pembayaran terkonfirmasi • Lisensi jelas di setiap produk •</span>
  <a href="#katalog" style="text-decoration:underline;font-weight:700" data-i18n="topbarLink">Kunjungi Toko Kami →</a>
</div>

<header class="nav"><div class="wrap nav-in">
  <a class="brand" href="#beranda">
    <span class="brand-logo"><img src="{{ asset('images/logo.jpg') }}" alt="Logo Retceh Hunter"></span>
    <span><span class="bname">Retceh Hunter</span><small data-i18n="brandTag">Toko Source Code</small></span>
  </a>
  <nav class="links">
    <a href="#katalog" data-i18n="navKatalog">Katalog</a>
    <a href="#lisensi" data-i18n="navLisensi">Lisensi</a>
    <a href="#cara-beli" data-i18n="navCara">Cara Beli</a>
    <a href="#faq">FAQ</a>
    <a href="#kebijakan" data-i18n="navKebijakan">Kebijakan</a>
    <a href="#kontak" data-i18n="navKontak">Kontak</a>
  </nav>
  <div class="nav-actions">
    <div class="lang-switch" role="group" aria-label="Bahasa / Language">
      <button type="button" class="lang-btn active" data-lang="id" aria-label="Bahasa Indonesia">ID</button>
      <button type="button" class="lang-btn" data-lang="en" aria-label="English">EN</button>
    </div>
    <button type="button" class="btn btn-sm auth-nav-btn btn-keep" id="navLogin" data-i18n="navLogin" @auth style="display:none" @endauth>Masuk</button>
    <button type="button" class="btn btn-outline btn-sm" id="navRegister" data-i18n="navRegister" @auth style="display:none" @endauth>Daftar</button>
    <div class="account-wrap" id="accountWrap" @guest style="display:none" @endguest>
      <button type="button" class="account-chip" id="accountChip" aria-haspopup="true">
        <span class="avatar" id="accountAvatar">{{ auth()->check() ? strtoupper(mb_substr(auth()->user()->name, 0, 1)) : 'A' }}</span>
        <span class="aname" id="accountName">{{ auth()->check() ? auth()->user()->name : 'Akun' }}</span>
      </button>
      <div class="account-menu" id="accountMenu">
        <button type="button" id="signOutBtn" data-i18n="signOut">Keluar</button>
      </div>
    </div>
    <a class="btn btn-teal btn-sm" href="#katalog" data-i18n="navCreem">🛒 Katalog Toko</a>
  </div>
</div></header>
