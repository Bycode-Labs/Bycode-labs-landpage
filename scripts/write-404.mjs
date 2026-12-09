import { writeFileSync } from 'node:fs'

const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#1e3a8a" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Página não encontrada | Page not found | Bycode Labs</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 2rem 1.25rem;
      background: #f8fafc;
      color: #374151;
      font-family: ui-sans-serif, system-ui, sans-serif;
      line-height: 1.5;
    }
    main { width: min(100%, 36rem); }
    .brand { display: flex; align-items: center; gap: 0.75rem; color: #1e3a8a; font-weight: 600; }
    .brand img { width: 2.25rem; height: 2.25rem; }
    .code { margin: 1.5rem 0 0.5rem; color: #1d4ed8; font: 600 0.75rem/1 ui-monospace, monospace; letter-spacing: 0.08em; text-transform: uppercase; }
    h1 { margin: 0; color: #1e3a8a; font-size: clamp(2rem, 5vw, 2.5rem); line-height: 1.1; }
    p { margin: 0.75rem 0 0; }
    .actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.5rem; }
    a { display: inline-flex; align-items: center; min-height: 3rem; padding: 0 1.25rem; border-radius: 999px; font-weight: 600; text-decoration: none; }
    a:focus-visible { outline: 3px solid #2563eb; outline-offset: 3px; }
    .primary { background: #1e3a8a; color: #fff; }
    .secondary { border: 1px solid rgba(30, 58, 138, 0.2); background: #fff; color: #1e3a8a; }
  </style>
</head>
<body>
  <main>
    <p class="brand">
      <img src="/images/logo-128.png" alt="" width="36" height="36" />
      <span>Bycode Labs</span>
    </p>
    <p class="code">404</p>
    <h1>Página não encontrada</h1>
    <p lang="en-US">Page not found.</p>
    <p>Esse endereço não faz parte do site da Bycode Labs.</p>
    <p lang="en-US">This address is not part of the Bycode Labs site.</p>
    <div class="actions">
      <a class="primary" href="/prefer/pt-br" hreflang="pt-BR" lang="pt-BR">Ir para o início</a>
      <a class="secondary" href="/prefer/en-us" hreflang="en-US" lang="en-US">Go to the homepage</a>
    </div>
  </main>
</body>
</html>
`

writeFileSync(new URL('../out/404.html', import.meta.url), html)
console.log('Wrote out/404.html')
