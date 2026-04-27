# Auditoria de funcionalidade

Este documento registra a rodada em que os controles visíveis deixaram de ser decorativos e passaram a ter efeito real no MVP frontend.

## Resultado

Status: **funcional dentro do escopo frontend/localStorage**.

Não foram adicionados backend, banco, autenticação, pagamento, API externa, token ou dado real.

## Controles validados

| Controle | Comportamento |
|---|---|
| Logo BarberOS | Volta ao Dashboard. |
| Operação simulada | Abre a Central de gestão. |
| Dashboard | Abre a visualização executiva. |
| Gestão | Abre os controles editáveis. |
| Sidebar de módulos | Abre Custos, Cadeiras, Comissões, Escala e Caixa. |
| Botão inferior da sidebar | Alterna sidebar compacta/expandida no desktop. |
| Unidade | Carrega cenário de unidade e recalcula dados. |
| Período | Carrega cenário de período e recalcula dados. |
| Recarregar | Reaplica o cenário ativo e atualiza o horário local. |
| X do header | Limpa cenário e foco para o padrão. |
| Pulso BarberOS | Botões levam para Margem/Custos, Ocupação/Cadeiras e Caixa. |
| Diário/Semanal/Mensal | Trocam a granularidade do gráfico principal. |
| Ver tudo / ranking de cadeiras | Abre o módulo de Cadeiras. |
| Alertas | Levam ao módulo operacional correspondente. |
| Módulos financeiros | Abrem os módulos editáveis. |
| Inputs e ranges dos módulos | Persistem alterações via `localStorage` e recalculam KPIs. |
| Restaurar | Reaplica o cenário ativo nos módulos. |

## Validação Playwright

Fluxos testados:

- seleção de `BarberOS Prime`;
- seleção de `Maio 2026`;
- limpeza para `Classic Cut Centro` + `Abril 2026`;
- compactar e expandir sidebar;
- abrir Gestão;
- abrir Custos e confirmar inputs editáveis;
- trocar gráfico para Semanal e Mensal;
- usar o botão `Margem` do Pulso BarberOS para abrir Custos;
- verificar ausência de overflow horizontal em desktop, notebook, tablet e mobile;
- verificar console sem erros ou warnings relevantes.

## Limite

As ações são reais para a demo local, mas continuam simuladas. Em produto real, filtros, auditoria, permissões, fechamento financeiro e persistência oficial devem ir para backend.
