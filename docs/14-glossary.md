# Glossário técnico (para aprender junto)

| Termo | O que é, em linguagem simples | Onde aparece no projeto |
|---|---|---|
| **React** | Biblioteca para montar telas a partir de “peças” reutilizáveis (componentes). | `src/components`, `src/modules` |
| **Componente** | Uma função que recebe dados (*props*) e devolve um pedaço de tela. | `Button`, `Card`, `SlideView` |
| **Hook** | Função especial do React para guardar estado ou reagir a eventos (`useState`, `useEffect`). | `useStore`, `useFinance`, `usePath` |
| **Estado** | Dados que, quando mudam, fazem a tela se atualizar. | `AppStore.tsx` |
| **TypeScript** | JavaScript com tipos: o editor avisa erros antes de rodar. | `src/types.ts` |
| **Tipo / interface** | “Formato” de um dado (ex.: uma `Trip` tem `name`, `days`…). | `types.ts` |
| **Vite** | Ferramenta que roda o projeto em desenvolvimento e gera os arquivos finais. | `vite.config.ts` |
| **Build** | Transformar o código em arquivos otimizados (HTML/CSS/JS) para publicar. | pasta `dist/` |
| **Bundle** | O arquivo JavaScript final, com todo o código junto e compactado. | `dist/assets` |
| **Design tokens** | Variáveis com as decisões de design (cores, espaços, fontes) usadas em todo lugar. | `styles/tokens.css` |
| **Glassmorphism** | Estilo visual de “vidro fosco”: fundo translúcido + desfoque. | cards e sidebar |
| **Responsivo** | Layout que se adapta a celular, tablet e desktop. | `@media` nos CSS |
| **Acessibilidade (a11y)** | Fazer o app funcionar para todos: teclado, leitor de tela, contraste. | `aria-*`, foco visível |
| **WCAG AA** | Norma internacional de acessibilidade; “AA” exige contraste mínimo de 4,5:1 para texto. | `tests/contrast.test.ts` |
| **LocalStorage** | Pequeno “armário” do navegador onde o site guarda dados no seu computador. | `lib/storage.ts` |
| **IndexedDB** | Banco de dados maior do navegador (futuro). | backlog |
| **JSON** | Formato de texto para guardar dados estruturados. | backup em Settings |
| **Rota (hash)** | O endereço da tela depois do `#` (ex.: `#/travel`). | `lib/router.ts` |
| **Adapter (adaptador)** | Peça que “traduz” um sistema externo para o formato que o app entende. | `MockFinanceAdapter` |
| **Mock** | Versão de mentira, claramente identificada, usada para testar antes do real. | finanças |
| **Contrato (interface)** | Acordo de quais dados e funções uma integração oferece. | `FinanceProvider` |
| **Teste unitário** | Código que verifica automaticamente se uma função dá o resultado certo. | `tests/*.test.ts` |
| **Teste e2e (ponta a ponta)** | Robô que abre o navegador e usa o app como uma pessoa. | `e2e/smoke.mjs` |
| **Git** | Sistema que guarda o histórico de alterações do código. | `git log` |
| **Commit** | Um “ponto salvo” no histórico, com mensagem explicando a mudança. | histórico do repo |
| **Repositório** | A pasta do projeto com todo o histórico Git, hospedada no GitHub. | GitHub |
| **GitHub Actions** | Robôs do GitHub que rodam tarefas automáticas (testes, build, deploy). | `.github/workflows` |
| **CI/CD** | Integração contínua (testar a cada mudança) / entrega contínua (publicar). | workflows |
| **Deploy** | Publicar a versão nova do site na internet. | GitHub Pages |
| **GitHub Pages** | Hospedagem gratuita de sites estáticos do GitHub. | link público |
| **Base path** | Subpasta onde o site fica no servidor (ex.: `/life-atlas/`). | `vite.config.ts` |
| **Site estático** | Site feito só de arquivos prontos, sem servidor processando pedidos. | limitações |
| **Back-end** | Parte que roda num servidor (banco de dados, login). Não existe ainda. | roadmap |
| **Projeção Mercator** | Forma matemática de desenhar a Terra (esfera) num plano. | `RouteMap.tsx` |
| **Lat / lng** | Coordenadas geográficas (latitude e longitude). | cidades |
| **Licença CC BY-SA** | Licença livre: pode usar citando o autor e compartilhando nos mesmos termos. | fotos |
| **IA assistida** | Uso de inteligência artificial como assistente para pesquisar e escrever código, com revisão humana. | todo o projeto |
