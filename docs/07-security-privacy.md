# Segurança e privacidade

## Separação demo × pessoal

| | Demo (padrão) | Pessoal |
|---|---|---|
| Conteúdo | viagem de demonstração + metas/wishlist **fictícias** (“example”) | começa vazio |
| Onde fica | gerado pelo código | só no LocalStorage **deste navegador** |
| Vai para o GitHub Pages? | sim (é público) | **nunca** |

O site público só contém dados fictícios ou conteúdo aprovado (o roteiro e a apresentação). Ao mudar para “Personal workspace”, nada é enviado a servidor algum.

## Regras

- Nenhuma credencial, token, dado bancário ou saldo real no repositório, no build ou no GitHub Pages.
- Sem *analytics*, cookies de rastreamento ou contas.
- Campos como “confirmation code” ficam só no navegador; o aviso em Settings lembra que o backup é JSON legível — **não guarde senhas ou dados bancários** em notas.
- Links externos abrem com `rel="noopener noreferrer"`; URLs digitadas são validadas (somente `http/https`).
- Imagens externas carregam com `referrerPolicy="no-referrer"`.
- O integrador financeiro real deverá autenticar em tempo de execução, com o usuário, e nunca embutir segredos no bundle.

## Antes de publicar (checklist)

- [ ] `git grep -i -E "token|senha|password|api[_-]?key"` sem resultados sensíveis
- [ ] Workspace padrão = demo; nenhum backup `.json` pessoal versionado (o `.gitignore` bloqueia `*backup*.json`)
- [ ] Revisar textos da apresentação (informação pessoal que você aprova expor)
- [ ] Deploy manual via *Actions → Deploy → Run workflow*
