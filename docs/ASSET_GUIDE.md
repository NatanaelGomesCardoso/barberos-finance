# Guia de assets premium

Este guia define como usar assets visuais no BarberOS Finance sem degradar a fidelidade da referência aprovada.

## Pasta oficial

Os assets premium ficam em `src/assets/premium/`.

No app, preferir as versões `.webp` por performance. As versões `.png` ficam como fonte para edição, inspeção de transparência ou geração futura.

## Assets usados nesta rodada

| Asset | Uso no produto |
|---|---|
| `barberos-sidebar-ambient-scene.webp` | Ambientação da sidebar no desktop, integrada com `position:absolute`, máscara vertical, gradientes e `pointer-events:none`. |
| `barberos-app-background-grid.webp` | Fundo geral do app com overlay escuro para textura premium sem competir com o conteúdo. |
| `barberos-hero-banner-ambient.webp` | Banner discreto do header executivo, com conteúdo por cima e gradiente escuro. |
| `barberos-gold-emblem-alpha.webp` | Marca visual pequena na sidebar. Não substitui texto quando isso prejudicar leitura. |
| `barberos-data-overlay-background.webp` | Textura sutil em painéis de gráficos e blocos executivos. |

## Assets de reserva

| Asset | Quando usar |
|---|---|
| `barberos-chair-cutout-alpha.webp` | Overlay de cadeira isolada se a borda/transparência ficar limpa no contexto final. |
| `barberos-chair-cutout-source.png` | Fonte para recorte manual ou nova exportação com transparência real. |
| `barberos-gold-emblem-source.png` | Fonte para refino de marca. |
| Versões `.png` dos fundos | Fonte de maior fidelidade para reprocessamento, compressão ou edição. |

## SVG vs imagem premium

Use SVG para ícones, marcas simples, linhas, pictogramas e detalhes que precisam escalar sem textura realista.

Use imagem premium quando o resultado depende de material, iluminação, cena, fotografia, render ou textura. A cadeira da sidebar é esse caso: tentar resolver como SVG ou card comum deixa a UI mais amadora que a referência.

## Integração correta da cadeira

A cadeira ou cena de barbearia deve parecer parte do ambiente.

Regras:

- não usar dentro de card, borda seca ou quadrado solto;
- posicionar como camada decorativa da sidebar;
- aplicar máscara, gradiente, opacidade e overlay escuro;
- usar `pointer-events:none` e `aria-hidden="true"` quando decorativa;
- esconder ou reduzir no mobile;
- validar por screenshot em desktop, notebook, tablet e mobile.

## Quando pedir novo asset ao GPT Image

Pedir novo asset quando:

- a transparência tiver halo branco ou serrilhado;
- a cena não encaixar no enquadramento da sidebar;
- a referência exigir objeto realista que SVG não resolve bem;
- o mobile ficar pesado ou poluído;
- a UI ainda estiver distante da referência mesmo com CSS refinado.

Prompt mínimo recomendado: informe proporção, fundo, transparência desejada, estilo, iluminação, uso exato na UI e limite de peso. Se o Codex não tiver acesso real ao gerador de imagem, ele deve documentar o asset necessário e não afirmar que gerou a imagem.
