# Fronteira futura de backend

Este documento define quais responsabilidades devem sair do frontend em uma versão real do BarberOS Finance.

## Princípio

O frontend deve apresentar dados e capturar intenções do usuário. Regras críticas, segurança, validação definitiva e persistência devem ficar no servidor.

## Regras que devem ir para o servidor

- Cálculo oficial de margem, lucro, comissão, bônus e ponto de equilíbrio.
- Validação de permissões por usuário, unidade, cargo e barbearia.
- Persistência de custos, receitas, barbeiros, turnos, metas e lançamentos de caixa.
- Conciliação de entradas, saídas, taxas, repasses e fechamento mensal.
- Histórico de alterações e auditoria.
- Bloqueio de ações sensíveis, como fechamento de caixa, pagamento de comissão e alteração de meta.
- Integrações futuras com agenda, sistema financeiro, emissão fiscal ou pagamento.

## Dados sensíveis

Uma versão real pode lidar com faturamento, salários, comissão, dados pessoais e informações comerciais. Esses dados não devem ficar hardcoded no bundle, em logs públicos, no vault ou em documentação compartilhada.

## Estado atual do MVP

Hoje todos os dados são fictícios e estão em `src/data/demoData.ts`. Os helpers de `src/utils/demoCalculations.ts` existem apenas para demonstração visual.

## Próxima etapa segura

Antes de transformar este MVP em produto real, criar uma API com autenticação, autorização, validação de entrada, banco de dados e testes de abuso para regras financeiras.
