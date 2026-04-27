# AGENTS

Escopo: `/home/natan/code/barberos-finance`.

## Operação

- Projeto pessoal em modo `auto-drive-full-global`.
- Antes de mudar código, conferir `git status --short --branch`, `git diff --stat` e `git diff --check`.
- Ler `README.md`, `.specs/project/STATE.md` e `.harness/memory/DECISIONS.md` ao retomar.
- Rodar `npm run lint`, `npm run typecheck` e `npm run build` antes de concluir.

## Segurança

- MVP apenas frontend com dados fictícios.
- Não adicionar backend, banco, autenticação, pagamento ou API externa sem pedido explícito.
- Não colocar segredo, token, credencial ou dado real no código, bundle, logs, docs ou vault.
- Regras financeiras reais devem ficar no backend futuro, conforme `docs/FUTURE_BACKEND_BOUNDARY.md`.

## Produto

- A interface deve parecer software de gestão para barbearia, não venda de planilhas.
- Manter linguagem de negócio: lucro, ocupação, cadeira, barbeiro, comissão, escala e fluxo.
- Evitar placeholder, Lorem ipsum, debug visual e metalinguagem de implementação.
