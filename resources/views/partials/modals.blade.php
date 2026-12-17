<!-- PRODUCT DETAIL MODAL -->
<div class="overlay" id="overlay" role="dialog" aria-modal="true">
  <div class="modal"><div class="modal-wrap">
    <button class="x" id="closeModal" aria-label="Tutup">×</button>
    <div id="modalContent"></div>
  </div></div>
</div>

<!-- AUTH MODAL -->
<div class="overlay" id="authOverlay" role="dialog" aria-modal="true">
  <div class="modal auth-modal" style="max-width:440px"><div class="modal-wrap">
    <button class="x" id="closeAuth" aria-label="Tutup">×</button>
    <div class="auth-brand">
      <span class="brand-logo"><img src="{{ asset('images/logo.jpg') }}" alt="Logo Retceh Hunter"></span>
      <span class="bname">Retceh Hunter</span>
    </div>
    <div id="authFormView">
      <div class="auth-tabs" role="tablist">
        <button type="button" class="auth-tab active" data-authtab="login" data-i18n="authTabLogin">Masuk</button>
        <button type="button" class="auth-tab" data-authtab="register" data-i18n="authTabRegister">Daftar</button>
      </div>
      <h3 id="authTitle">Masuk ke akun kamu</h3>
      <p class="auth-sub" data-i18n="authSub">Masuk atau buat akun untuk menyimpan sesi belanjamu di Retceh Hunter.</p>
      <button type="button" class="btn-google" id="googleBtn">
        <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>
        <span id="googleBtnText" data-i18n="authGoogle">Lanjutkan dengan Google</span>
      </button>
      <div class="auth-or"><span data-i18n="authOr">atau pakai email</span></div>
      <div class="auth-error" id="authError" role="alert"></div>
      <form id="authForm">
        <label class="auth-field" id="nameField" style="display:none"><span data-i18n="authNameLabel">Nama lengkap</span><input type="text" id="authName" autocomplete="name"></label>
        <label class="auth-field"><span data-i18n="authEmailLabel">Email</span><input type="email" id="authEmail" required autocomplete="email"></label>
        <label class="auth-field"><span data-i18n="authPassLabel">Password</span><input type="password" id="authPass" required minlength="6" autocomplete="current-password"></label>
        <button class="btn btn-teal" type="submit" id="authSubmit" style="width:100%">Masuk</button>
      </form>
      <p class="auth-note" data-i18n="authNote">Akun email &amp; password tersimpan aman di database Laravel. Login Google OAuth dapat diaktifkan melalui Laravel Socialite.</p>
    </div>
    <div id="authSuccess" class="auth-success" style="display:none">
      <div class="okmark">✓</div>
      <h3 id="authWelcome">Selamat datang!</h3>
      <p class="auth-sub" id="authSuccessSub" style="margin-bottom:18px">Kamu sudah masuk. Selamat berbelanja di Retceh Hunter.</p>
      <button type="button" class="btn btn-teal" id="authShopBtn" style="width:100%" data-i18n="authShop">Mulai Belanja</button>
    </div>
  </div></div>
</div>
