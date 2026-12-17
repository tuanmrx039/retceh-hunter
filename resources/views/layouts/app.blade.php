<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="dark" />
<meta name="csrf-token" content="{{ csrf_token() }}" />
<meta name="description" content="Retceh Hunter — Toko source code website dan aplikasi siap pakai. Full source code, dokumentasi instalasi, lisensi jelas, pembayaran aman dan pengiriman instan." />
<link rel="icon" href="{{ asset('images/logo.jpg') }}" />
<title>@yield('title', 'Retceh Hunter — Source Code Website & Aplikasi Siap Pakai')</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{{ asset('css/retceh.css') }}">
</head>
<body>
@include('partials.navbar')

@yield('content')

@include('partials.footer')
@include('partials.modals')

<div class="toast" id="toast">Email support disalin ✓</div>

@stack('scripts')
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js"></script>
<script src="{{ asset('js/retceh.js') }}"></script>
<script type="module" src="{{ asset('js/animations.js') }}"></script>
</body>
</html>
