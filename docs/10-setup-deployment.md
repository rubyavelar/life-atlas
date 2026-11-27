# Setup e deploy

## Rodar localmente

Pré-requisito: Node.js 20+.

```bash
npm install          # instala React, Vite, TypeScript… (gera package-lock.json — commite este arquivo)
npm run dev          # http://localhost:5173/life-atlas/
npm test             # testes unitários
npm run typecheck    # checagem de tipos
npm run build        # gera dist/ para produção
npm run preview      # serve dist/ localmente
```

Sem internet/npm? `npm run build:offline` (precisa de `esbuild`, `react`, `react-dom`, `react-icons` e `d3-geo` em `node_modules`) e `npm run serve:offline`.

## Criar o repositório no GitHub (passo a passo)

> Nada disso foi feito automaticamente — é a sua aprovação final.

1. Crie o repositório **`life-atlas`** (público, para o GitHub Pages gratuito).
2. Na pasta do projeto:
   ```bash
   git remote add origin https://github.com/<seu-usuario>/life-atlas.git
   git push -u origin main
   ```
3. GitHub → **Settings → Pages → Source: GitHub Actions**.
4. A cada push, o workflow **CI** roda testes, typecheck e build.
5. Para publicar: **Actions → “Deploy to GitHub Pages” → Run workflow**. (Deploy manual de propósito.)
6. Endereços:
   - App: `https://<seu-usuario>.github.io/life-atlas/`
   - Apresentação direta: `https://<seu-usuario>.github.io/life-atlas/#/present`

Se o repositório tiver outro nome, ajuste `VITE_BASE` no workflow (ex.: `/meu-repo/`).

## Limitações do GitHub Pages

- **Só arquivos estáticos:** não roda servidor, banco de dados nem código no back-end.
- **Sem autenticação real:** qualquer pessoa com o link vê o site; não dá para “esconder” páginas. Por isso o site público tem só dados fictícios.
- **Sem segredos:** tudo que vai para o build é público — tokens no front-end seriam expostos.
- **Rotas:** servidores estáticos não reescrevem URLs; usamos rotas com `#` para o *refresh* funcionar.
- **Limites de uso:** sites de até 1 GB e banda “suave” de ~100 GB/mês (políticas do GitHub podem mudar — confira a documentação oficial).
- Para login, sincronização e integração financeira segura será preciso um back-end (ex.: Supabase, Firebase, ou API própria) — fora do GitHub Pages.
