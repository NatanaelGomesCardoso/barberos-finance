# Estado do projeto

Este arquivo registra o estado de retomada do BarberOS Finance para reduzir dependência do chat.

## Estado atual

- MVP visual criado com React, Vite, TypeScript, Tailwind CSS, Recharts, Framer Motion e Lucide React.
- Escopo fechado em frontend com dados simulados.
- Sem backend, banco, autenticação, pagamento, APIs externas ou dados reais.
- Projeto conectado ao harness por `harness onboard` em 2026-04-26.
- Demo evoluída com separação entre Dashboard executivo e Central de gestão editável.
- Dados de custos, cadeiras, comissões, metas e caixa podem ser ajustados localmente com persistência em `localStorage`.
- Visual refinado para estética semi-dark premium com asset realista de cadeira/barbearia na sidebar.
- Pacote premium integrado em `src/assets/premium/` com fundo, banner, emblema, cena de sidebar e overlay de dados.
- Auditoria visual registrada em `docs/VISUAL_REFERENCE_AUDIT.md`: fidelidade subjetiva saiu de 6,4/10 para 8,2/10.
- Rodada 10/10 funcional adicionou cenários por unidade/período, `Pulso BarberOS`, sidebar compacta, recarregar/limpar cenário e auditoria em `docs/FUNCTIONALITY_AUDIT.md`.
- Deploy público Vercel concluído em `https://barberos-finance.vercel.app`.

## Próxima retomada

1. Rodar `harness resume-audit --source-root /home/natan/code/barberos-finance --mode where-left-off`.
2. Ler `README.md`, `docs/PRODUCT_BRIEF.md`, `docs/DEPLOY.md` e `docs/FUTURE_BACKEND_BOUNDARY.md`.
3. Rodar `npm run lint`, `npm run typecheck` e `npm run build`.
4. Se houver nova referência visual, repetir auditoria antes/depois e usar assets premium quando forem melhores que SVG.
5. Se evoluir para produto real, mover regras financeiras e dados sensíveis para backend.
