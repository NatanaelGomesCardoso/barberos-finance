# Próximos passos

## Demo

- Criar cenários salvos: conservador, mês forte e mês de atenção.
- Adicionar exportação visual em PDF para apresentação comercial.
- Melhorar os gráficos com comparação de período anterior.

## Produto real

- Criar backend para regras financeiras oficiais.
- Implementar autenticação, autorização por unidade e auditoria.
- Persistir custos, cadeiras, equipe, metas e lançamentos em banco.
- Adicionar testes de abuso antes de qualquer dado real.

## Operação

- Manter `npm run lint`, `npm run typecheck` e `npm run build` como gate local.
- Usar `harness security-doctor --source-root /home/natan/code/barberos-finance --strict` em mudanças com superfície pública.
