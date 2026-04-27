# Auditoria de fidelidade visual

Referência usada: `docs/ref/refencia final.png`.

Estado anterior local: `docs/ref/como esta ficando.png` e captura pública enviada pelo usuário em 2026-04-26.

## Auditoria antes da rodada

Nota subjetiva de fidelidade antes: **6,4 / 10**.

O que a referência tinha e o app ainda não entregava bem:

- sidebar mais compacta, escura e premium, com ambientação integrada no rodapé;
- logo dourado mais forte e menos dependente de ícone genérico;
- header com aparência de painel executivo, menos formulário;
- KPIs mais densos, com ícones e deltas menores;
- painéis inferiores com menos cara de card de template;
- paleta mais controlada em preto, grafite e dourado, usando verde/azul/vermelho só para status;
- cadeira como parte do ambiente, não imagem presa em card.

O que estava amador:

- a cadeira aparecia como imagem dentro de um retângulo, com borda e enquadramento soltos;
- o fundo era muito dependente de grid CSS e não de textura premium;
- cards tinham espaçamento alto e pouca densidade visual;
- alguns tons de status deixavam a composição menos luxuosa;
- módulos inferiores pareciam blocos genéricos em vez de painel executivo.

Plano aplicado:

1. Copiar o pacote premium para `src/assets/premium/` e usar WebP no runtime.
2. Trocar a cadeira em card por `barberos-sidebar-ambient-scene.webp` absoluto, mascarado e decorativo.
3. Usar `barberos-app-background-grid.webp` como fundo geral com overlay escuro.
4. Usar `barberos-hero-banner-ambient.webp` no header com gradiente para leitura.
5. Densificar KPIs, módulos e painéis inferiores.
6. Recolorir composição de custos para dourado/grafite em vez de excesso de status colorido.
7. Validar desktop, notebook, tablet e mobile com screenshots e checagem de overflow.

## Auditoria depois da rodada

Nota subjetiva de fidelidade depois: **8,2 / 10**.

Melhorias feitas:

- sidebar passou a usar cena premium integrada, sem card ou borda seca;
- marca recebeu emblema dourado gerado;
- header ficou mais próximo de executive dashboard com banner premium discreto;
- KPIs ficaram mais compactos e próximos da densidade da referência;
- gráfico principal e composição de custos receberam acabamento mais escuro e maduro;
- blocos de ranking, alertas e módulos financeiros usam painéis executivos com textura sutil;
- screenshots foram salvos em `docs/screenshots/`.

Assets aplicados:

- `barberos-sidebar-ambient-scene.webp`: sidebar desktop;
- `barberos-app-background-grid.webp`: fundo geral;
- `barberos-hero-banner-ambient.webp`: header;
- `barberos-gold-emblem-alpha.webp`: marca;
- `barberos-data-overlay-background.webp`: painéis.

Assets em reserva:

- `barberos-chair-cutout-alpha.webp`: não usado no layout principal porque a cena ambientada encaixa melhor e evita borda de recorte;
- fontes `.png`: preservadas para edição ou reprocessamento.

## Divergências restantes

- A referência tem avatares/fotos de equipe; o MVP usa iniciais para não inventar pessoas reais.
- A referência usa uma navegação mais curta e genérica; o BarberOS mantém módulos de negócio em PT-BR.
- O gráfico ainda usa Recharts padrão refinado, não um chart custom pixel-perfect.
- Não há screenshot comparativo automatizado com métrica visual; a nota é avaliação subjetiva baseada em inspeção.

## Próximo ajuste objetivo

Se a meta for fidelidade acima de 9/10, criar um segundo pacote de assets com avatares fictícios, ícones dourados dedicados para módulos e uma versão de gráfico customizado mais próxima da referência.
