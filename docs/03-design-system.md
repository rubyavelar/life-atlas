# Design System

A página viva está em **`#/design-system`** (paleta com contraste calculado, tipografia, espaçamento, grid, tokens, botões, inputs, cards, tabelas, modais, badges, tooltips, navegação, estados e acessibilidade). Este documento registra as decisões.

## Princípios

1. **Calma e clareza** — azul-bebê, branco e lavanda; muito espaço em branco.
2. **Vidro com propósito** — superfícies translúcidas (`backdrop-filter`) só sobre fundos suaves, nunca sobre texto denso.
3. **Honestidade visual** — estimativa e confirmado têm sempre um *badge* com texto.
4. **Acessível por padrão** — contraste AA testado, foco visível, movimento reduzido respeitado.

## Paleta

| Token | Hex | Uso |
|---|---|---|
| `--la-baby-blue` | #B8DFFF | destaques, início das barras de progresso |
| `--la-ice-blue` | #EFF7FF | fundos e superfícies informativas |
| `--la-white` | #FFFFFF | cards sólidos |
| `--la-primary` | #629BE5 | marca, ícones, bordas, texto grande |
| `--la-primary-strong` | #2F6DB8 | **links e texto** (o #629BE5 tem só 2,9:1 sobre branco) |
| `--la-lavender` | #DCE9FF | gradientes |
| `--la-slate` | #243B53 | texto principal, superfícies escuras |
| `--la-slate-3` | #5C7590 | texto secundário (AA) |
| `--la-success` / `--la-warning` / `--la-danger` | #17784D / #9A6200 / #B02E3F | estados (ajustados para AA sobre seus fundos) |

## Tipografia
Inter (SIL OFL 1.1), servida localmente em `public/fonts` (subset Latin, WOFF — sem CDN externo). Escala: 12 · 14 · 16 · 18 · 22 · 28 · 36 px e *display* fluido com `clamp()`.

## Espaçamento, raio, sombra, movimento
- Espaço: múltiplos de 4px (`--la-space-1` … `--la-space-16`).
- Raio: 8 · 12 · 18 · 26px. Sombras suaves tingidas de slate.
- Movimento: `--la-ease` (easeOutQuint), 140/240/520ms; **zerados** com `prefers-reduced-motion`.

## Componentes (API inspirada no BlueprintJS)
`Button` (intent, minimal, outlined, small, large, iconOnly) · `Card` (interactive, flat) · `Badge` · `EstimateBadge` · `TextField` / `SelectField` / `TextAreaField` (label, hint, error, `aria-invalid`) · `ProgressBar` (`role=progressbar`) · `Modal` (foco preso, Esc, retorno de foco) · `Tabs` (setas ←/→) · `Tooltip` (hover **e** foco) · `Callout` · `EmptyState` · `Spinner` · `Skeleton` · `Stat`.

### Por que não o BlueprintJS instalado?
O ambiente de desenvolvimento estava **sem acesso ao registro npm**, então não foi possível instalar `@blueprintjs/core`. Em vez de bloquear a entrega, os componentes foram escritos seguindo os mesmos conceitos e nomes de props do Blueprint (intent, minimal, outlined…). Plano de migração em `04-technical-architecture.md`.

## Dark mode
`data-theme="dark"` no `<html>` troca apenas tokens semânticos (superfícies, texto, bordas). Os componentes não mudam.
