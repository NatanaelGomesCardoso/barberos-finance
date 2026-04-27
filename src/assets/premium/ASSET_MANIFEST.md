# BarberOS Finance — Pacote de Assets Premium

Este pacote contém os assets gerados para aproximar o MVP visual do BarberOS Finance da referência premium enviada pelo usuário.

## Onde colocar no projeto

Extraia este ZIP na raiz do projeto:

```bash
cd /home/natan/code/barberos-finance
unzip /caminho/para/barberos-finance-premium-assets.zip
```

Depois os arquivos ficarão em:

```txt
/home/natan/code/barberos-finance/src/assets/premium/
```

## Assets principais

| Arquivo | Uso recomendado |
|---|---|
| `barberos-chair-cutout-alpha.png` | Cadeira isolada com transparência aproximada. Usar como overlay decorativo, sem card/quadrado. |
| `barberos-chair-cutout-alpha.webp` | Versão otimizada da cadeira isolada. Preferir no app se ficar visualmente boa. |
| `barberos-chair-cutout-source.png` | Fonte original gerada da cadeira. Preservar para edição/refino. |
| `barberos-sidebar-ambient-scene.png` | Cena vertical de barbearia premium para sidebar/ambientação. Boa para substituir a imagem em card. |
| `barberos-sidebar-ambient-scene.webp` | Versão otimizada da cena vertical. Preferir no app. |
| `barberos-app-background-grid.png` | Fundo amplo com textura preta/grafite e grid dourado sutil. |
| `barberos-app-background-grid.webp` | Versão otimizada do fundo geral. Preferir no app. |
| `barberos-hero-banner-ambient.png` | Banner horizontal ultra-wide para header/hero ou painel executivo. |
| `barberos-hero-banner-ambient.webp` | Versão otimizada do banner. Preferir no app. |
| `barberos-gold-emblem-alpha.png` | Emblema dourado com transparência aproximada. Pode ser usado como símbolo/brand mark. |
| `barberos-gold-emblem-alpha.webp` | Versão otimizada do emblema. |
| `barberos-gold-emblem-source.png` | Fonte original gerada do emblema. Preservar para edição/refino. |
| `barberos-data-overlay-background.png` | Overlay/fundo abstrato com linhas, anéis e barras douradas. Usar com baixa opacidade. |
| `barberos-data-overlay-background.webp` | Versão otimizada do overlay. Preferir no app. |

## Regras de uso

1. Não jogar imagem dentro de card quadrado feio.
2. Usar imagem como ambientação integrada: `position:absolute`, máscara/gradiente, opacity, blend mode, sombra e `pointer-events:none`.
3. Preferir `.webp` no app por performance, mantendo `.png` como fonte.
4. Validar desktop, tablet e mobile.
5. No mobile, reduzir ou ocultar imagem decorativa se atrapalhar a navegação.
6. Não tratar referência como inspiração genérica; tratar como alvo visual.

## Observação técnica

Os assets `*-alpha` foram processados para transparência aproximada a partir do fundo claro/quadriculado gerado. O Codex deve verificar visualmente se a borda ficou boa. Se a transparência não ficar perfeita, usar a cena vertical/ambientada ou pedir novo asset com fundo transparente real.
