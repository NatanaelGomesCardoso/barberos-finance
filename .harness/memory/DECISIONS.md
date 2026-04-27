# Decisões do projeto

Este arquivo guarda decisões operacionais curtas para retomar o BarberOS Finance sem depender do chat original.

## MVP visual sem backend

- O projeto é uma demonstração frontend com dados fictícios.
- Não há autenticação, banco, pagamento ou API externa.
- Cálculos em `src/utils/demoCalculations.ts` são apenas demonstrativos.
- Regras financeiras reais devem ir para backend, conforme `docs/FUTURE_BACKEND_BOUNDARY.md`.

## Direção visual

- Dashboard executivo semi-dark para dono de barbearia.
- Linguagem de negócio: lucro, ocupação, cadeira, barbeiro, comissão, escala e fluxo.
- Evitar qualquer linguagem de venda de planilha.
- Separar leitura e operação: `Dashboard` mostra a visão executiva; `Gestão` reúne ajustes locais e módulos editáveis.
- Sidebar pode usar asset visual realista de barbearia premium, mas deve continuar leve e sem depender de API em runtime.
- Referência visual aprovada é alvo de fidelidade. Rodadas visuais devem registrar nota antes/depois e divergências restantes.
- Assets premium podem superar SVG quando houver material realista, iluminação, textura ou cena. Preferir WebP no runtime.
- A cadeira/cena da sidebar deve ficar integrada como ambientação absoluta com máscara e gradiente, não como imagem dentro de card.
- Controles visíveis devem ter efeito real na demo ou ser removidos. No MVP atual, filtros de unidade/período carregam cenários locais, a sidebar compacta alterna layout, `Recarregar` reaplica cenário e `Pulso BarberOS` navega para módulos.

## Deploy de apresentação

- Deploy gratuito principal: Vercel Hobby.
- URL pública atual: `https://barberos-finance.vercel.app`.
- `.vercel` fica ignorado para não versionar metadados locais do projeto.
