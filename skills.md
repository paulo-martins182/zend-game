# DS Forge AI Skills

Este arquivo define o padrao de implementacao para o app React Native. A referencia e uma arquitetura de times grandes: rotas finas, design tokens, composicao de componentes e features isoladas por dominio.

## Objetivo

- Escalar a base com baixo acoplamento.
- Facilitar evolucao de produto sem duplicar layout, tema ou regras de negocio.
- Guiar geracao de codigo e code review com um padrao consistente.

## Principios obrigatorios

- Composition over inheritance: telas sao compostas por blocos reutilizaveis e pequenos.
- Feature-first architecture: cada dominio organiza seus proprios componentes, hooks, tipos e servicos.
- Thin routes: arquivos em `app/` so conectam navegacao e composicao da feature.
- Token-first UI: cores, radius, spacing e typography devem sair de `src/theme`.
- Native-first ergonomics: pensar em touch targets, safe area, performance e legibilidade desde o inicio.

## Estrutura de referencia

```text
app/
  index.tsx                  # rota enxuta, apenas exporta/compoe a feature

src/
  theme/
    tokens.ts                # fonte unica de tokens visuais

  shared/
    ui/                      # primitives cross-feature
    hooks/                   # hooks reutilizaveis
    utils/                   # helpers puros

  features/
    welcome/
      components/
        feature-card.tsx
        metric-pill.tsx
      content.ts
      welcome-screen.tsx
      index.ts
```

## Pattern Composition

Use este fluxo ao montar qualquer nova tela:

1. A rota importa somente a API publica da feature.
2. A feature screen compoe secoes sem conhecer detalhes de navegacao global.
3. Cada secao usa componentes pequenos, sem ramificacoes excessivas.
4. A logica de efeito, estado e integracao externa fica em hooks ou services da propria feature.

Exemplo esperado:

```tsx
export function WelcomeScreen() {
  return (
    <ScreenShell>
      <HeroSection />
      <FeatureList />
      <ActionRail />
    </ScreenShell>
  );
}
```

Evite:

- telas com 300+ linhas misturando layout, fetch, estado e navegacao.
- cores hardcoded espalhadas em multiplos componentes.
- componentes genericos demais que tentam resolver todos os cenarios por `variant`.

## Convencoes de codigo

- Preferir exports explicitos por feature via `index.ts`.
- Um componente deve ter uma responsabilidade visual clara.
- Hooks devem encapsular side effects, transformacao de dados e coordenacao assincrona.
- Services devem ser puros na interface e faceis de mockar.
- Props devem ser pequenas e estaveis; prefira composicao por `children` ou blocos especializados.
- `StyleSheet.create` e o padrao para estilos React Native.
- Toda nova UI deve validar contraste, overflow e comportamento em telas compactas.

## Regras para UI

- Nao usar hex direto em telas quando ja existir token equivalente.
- Reutilizar padroes de card, badge, action rail e section title antes de criar novas variacoes.
- Estados de loading, disabled e pressed devem ser definidos no componente.
- Acessibilidade minima:
  - `accessibilityRole` para botoes e controles.
  - toque confortavel, idealmente acima de 44x44.
  - texto relevante sem depender apenas de cor.

## Regras para dominio e dados

- Cada feature cresce localmente antes de virar shared.
- So mover algo para `shared/` quando houver reuso real entre features.
- DTO, mapper e model ficam proximos da feature que consome.
- Nao acoplar tela diretamente a resposta bruta de API.

## Checklist de PR

- A rota esta fina e sem regra de negocio?
- A feature expoe uma API publica clara?
- O layout usa tokens e segue o tema do produto?
- O codigo ficou legivel para outro time continuar sem reescrever?
- Ha composicao suficiente para reuso sem abstracao prematura?

## Aplicacao atual

- A welcome screen de `DS Forge AI` ja foi reorganizada nesse padrao.
- `app/index.tsx` virou uma rota fina.
- `src/features/welcome` concentra conteudo, componentes e screen.
- `src/theme/tokens.ts` passou a representar os tokens derivados do `theme.md`.
