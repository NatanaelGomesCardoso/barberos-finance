# Deploy

Este documento registra como publicar o BarberOS Finance sem backend, banco, autenticação ou segredo no bundle.

## Opção principal: Vercel Hobby

Pré-requisitos:

- Node.js e npm disponíveis.
- Conta Vercel autenticada no CLI.
- Projeto validado com `npm run build`.

Comandos:

```bash
npx vercel whoami
npx vercel --prod --yes
```

Configuração usada:

- Framework: Vite.
- Build: `npm run build`.
- Saída: `dist`.
- SPA fallback: `vercel.json` reescreve rotas para `index.html`.

## Cloudflare Pages

Fallback gratuito se Vercel não estiver autenticado.

- Build command: `npm run build`.
- Build output directory: `dist`.
- Não há variáveis de ambiente obrigatórias.

## GitHub Pages

Fallback mais limitado para apresentação estática.

- Rodar `npm run build`.
- Publicar `dist`.
- Ajustar `base` no Vite apenas se o app for servido em subcaminho.

## Segurança

- Não há secrets, tokens ou dados reais no frontend.
- A persistência é local no navegador via `localStorage`.
- Regras financeiras oficiais devem ficar em backend futuro, conforme `docs/FUTURE_BACKEND_BOUNDARY.md`.
