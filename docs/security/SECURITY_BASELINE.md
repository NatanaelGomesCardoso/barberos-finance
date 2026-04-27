# Segurança do MVP

Este documento registra o baseline de segurança do BarberOS Finance nesta rodada visual.

## Escopo atual

- Frontend estático/dinâmico com dados fictícios.
- Sem backend, banco, autenticação, pagamento, API externa ou dado real.
- Sem mutação sensível: os módulos apenas alternam telas e exibem cenários simulados.

## Gate local

Use o gate local antes de concluir alterações:

```bash
npm run security:audit
```

Esse comando roda lint, typecheck e build sem usar API paga e sem imprimir segredos.

## Segredos

- `.env` e `.env.*` ficam fora do Git.
- Nenhum segredo deve entrar em frontend, log, documentação, vault ou artefato compartilhado.
- Se o projeto virar produto real, autenticação, autorização, regra financeira e dados sensíveis devem ficar no servidor.

## Headers web

O MVP roda em Vite local e ainda não tem servidor de produção. Antes de publicar, configurar headers no host ou servidor:

- `Content-Security-Policy`
- `X-Frame-Options`
- `X-Content-Type-Options`
- `Referrer-Policy`
- `Permissions-Policy`
- `Strict-Transport-Security` quando houver HTTPS em produção

## Mini threat model

- Ameaça: alguém tratar dados fictícios como cálculo real.
- Controle: documentação e comentários informam que cálculos são demonstrativos.
- Ameaça: segredo cair no bundle.
- Controle: `.gitignore` cobre `.env` e não há leitura de variáveis públicas sensíveis.
- Ameaça: regra financeira ficar presa no cliente.
- Controle: `docs/FUTURE_BACKEND_BOUNDARY.md` define que regras críticas pertencem ao servidor.

## Teste de abuso

Nesta versão, o teste de abuso é documental porque não há fluxo mutável, auth, API ou dado real. Antes de adicionar backend, criar testes para:

- usuário sem permissão tentando alterar comissão;
- alteração indevida de fechamento de caixa;
- payload inválido em custos, metas e repasses;
- repetição de chamadas sensíveis sem idempotência.

## CodeQL e dependências

- CodeQL fica preparado em `.github/workflows/codeql.yml`.
- Dependabot fica preparado em `.github/dependabot.yml`.
- Enquanto o projeto permanecer apenas local, o scanner principal é o gate local `npm run security:audit`.
