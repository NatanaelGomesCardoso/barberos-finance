# BarberOS Finance

MVP visual de gestão financeira e operacional para barbearias. A demo transforma custos, cadeiras, comissões, escala e caixa em um dashboard executivo com dados fictícios e persistência local para apresentação.

URL pública: https://barberos-finance.vercel.app

![Dashboard BarberOS Finance](docs/screenshots/dashboard-desktop-1440.png)

## Objetivo

Demonstrar como uma barbearia pode enxergar lucro, ocupação, cadeira, barbeiro, comissão, escala e fluxo de caixa em uma experiência SaaS premium, sem depender de arquivos dispersos.

Este repositório não implementa produto financeiro real. Ele é uma demo frontend para apresentação comercial e validação de interface.

## Módulos

- Dashboard executivo com KPIs, gráfico de receita/caixa, composição de custos, ranking e alertas.
- Central de gestão para editar dados fictícios e recalcular a demo no navegador.
- Cenários funcionais por unidade e período, recalculando a simulação local.
- Pulso executivo com atalhos de decisão para margem, ocupação e caixa.
- Custo fixo e variável.
- Custo por cadeira.
- Comissionamento.
- Bonificação e escala.
- Fluxo de caixa.

## Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- Recharts
- Framer Motion
- Lucide React

## Como rodar localmente

```bash
npm install
npm run dev
```

Depois abra a URL local exibida pelo Vite.

## Comandos úteis

```bash
npm run lint
npm run typecheck
npm run build
npm run security:audit
```

Com o harness disponível:

```bash
harness doctor --source-root /home/natan/code/barberos-finance --strict
harness security-doctor --source-root /home/natan/code/barberos-finance --strict
```

## Assets premium

Os assets oficiais ficam em `src/assets/premium/`. O app usa WebP no runtime e mantém PNGs como fonte de edição.

A cadeira/cena da sidebar é uma imagem premium integrada como ambientação com máscara, gradiente e opacidade. Ela não deve voltar a ser card, banner solto ou quadrado com borda.

Detalhes em `docs/ASSET_GUIDE.md` e `docs/VISUAL_REFERENCE_AUDIT.md`.

## Funcionalidade dos controles

Todos os botões e opções visíveis foram tratados como superfície funcional da demo. Filtros, atalhos, modos de gráfico, sidebar compacta, módulos, ajustes rápidos, inputs, ranges e botões de restauração têm efeito real no estado local.

Auditoria: `docs/FUNCTIONALITY_AUDIT.md`.

## Segurança e limites do MVP

- Dados são simulados em `src/data/demoData.ts`.
- Persistência é local via `localStorage`.
- Sem backend, banco, autenticação, pagamento, API externa, token ou dado real.
- Regras financeiras reais devem ir para backend futuro.

Fronteira técnica: `docs/FUTURE_BACKEND_BOUNDARY.md`.

## Deploy

Preparado para Vercel Hobby via `vercel.json`.

```bash
npx vercel --prod --yes
```

Guia: `docs/DEPLOY.md`.

## Próximos passos

- Criar avatares fictícios e ícones dedicados para elevar fidelidade visual.
- Evoluir os gráficos customizados se o alvo for pixel-perfect.
- Antes de produto real, criar backend com autenticação, autorização, banco, auditoria e testes de abuso.
