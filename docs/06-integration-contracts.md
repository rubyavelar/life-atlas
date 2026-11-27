# Contrato de integração — Finanças

## Situação atual (honesta)

- O aplicativo de finanças existente **não estava disponível** no ambiente de desenvolvimento (nenhuma pasta, repositório ou API foi fornecido).
- Por isso **nenhuma API foi inventada** e o outro projeto **não foi alterado**.
- O Life Atlas usa um **mock adapter** com números fictícios, sinalizado na interface com o badge *“Mock adapter — fictional numbers”*.

## Princípios

1. **Fonte única da verdade:** saldos, receitas, despesas e metas financeiras vivem no app de finanças. O Life Atlas só lê.
2. **Sem duplicação:** uma meta do Life Atlas pode apontar para a meta do app financeiro via `externalGoalId`, em vez de copiar valores.
3. **Sem segredos no front-end público:** nada de tokens/credenciais no repositório ou no GitHub Pages.

## Interface (v0 — rascunho)

```ts
interface FinanceProvider {
  id: string;
  label: string;
  isMock: boolean;                         // UI mostra badge quando true
  getSnapshot(): Promise<FinanceSnapshot>;
  listGoals(): Promise<ExternalGoal[]>;
}

interface FinanceSnapshot {
  asOf: string;                            // ISO
  currency: 'BRL';
  availableBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlyBudget: number;
  reserved: number;
  monthlySavingCapacity: number;           // informado pela fonte
}

interface ExternalGoal { id: string; name: string; target: number; saved: number; }
```

Código: [`src/integrations/finance/`](../src/integrations/finance/). O hook `useFinance()` já trata estados **loading / ready / error** e “tentar novamente”.

## Próximos passos (precisam da sua autorização)

1. Você indica onde está o app de finanças (pasta/repositório) e eu **apenas leio** a arquitetura e os modelos.
2. Mapeamos campos reais → `FinanceSnapshot` (ex.: qual tabela/endpoint dá “reservado”).
3. Escolhemos o transporte, conforme o que o app já oferece:
   - **API HTTP existente** → `HttpFinanceAdapter` com autenticação do próprio usuário em tempo de execução (nunca embutida no build).
   - **Arquivo exportado** (CSV/JSON) → `FileFinanceAdapter` que lê um arquivo escolhido pelo usuário, 100% local.
   - **Mesmo navegador/LocalStorage** → adapter que lê a chave do outro app (se estiverem na mesma origem).
4. Testes de contrato: o mesmo conjunto de testes roda contra o mock e contra o adapter real.

> Escrita (ex.: “reservar R$ 500 para a viagem”) fica fora do escopo até existir um contrato de escrita aprovado.
