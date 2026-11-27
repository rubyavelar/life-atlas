# Login de verdade com Cloudflare Access

O GitHub Pages é estático: não tem login, e qualquer senha colocada no código fica visível no bundle público. Para proteger o Life Atlas de verdade, o app completo vai para o **Cloudflare Pages** com **Cloudflare Access** na frente (login por código enviado ao seu e-mail, grátis até 50 usuários). A apresentação continua pública no GitHub Pages, numa versão que só tem os slides.

## Por que dois sites
As rotas do app usam `#` (por exemplo `#/present`). Tudo depois do `#` não chega ao servidor, então o Cloudflare Access não consegue liberar só a apresentação: ele protege o site inteiro. Por isso:

| Site | Conteúdo | Quem acessa |
|---|---|---|
| `life-atlas.pages.dev` (Cloudflare) | app completo | só você (login por e-mail) |
| `rubyavelar.github.io/life-atlas` (GitHub Pages) | só a apresentação e o study kit (sem a aba "Só pra mim") | qualquer pessoa com o link (professora) |

## Passo a passo (feito por você, na sua conta)
1. Crie uma conta grátis em **dash.cloudflare.com**.
2. **Workers & Pages → Create → Pages → Direct Upload**, nome do projeto: `life-atlas`. (Pode subir qualquer arquivo só para criar o projeto, o deploy de verdade vem pelo GitHub Actions.)
3. **Zero Trust** (menu lateral) → escolha o plano Free → **Access → Applications → Add an application → Self-hosted**:
   - Application domain: `life-atlas.pages.dev` (adicione também `*.life-atlas.pages.dev` para proteger os links de preview).
   - Policy: **Allow**, regra **Emails** = o seu e-mail.
   - Login method: **One-time PIN** (código por e-mail).
4. Crie um **API Token** em *My Profile → API Tokens → Create Token → Custom*, permissão **Account → Cloudflare Pages → Edit**. Copie também o **Account ID** (aparece na página inicial da conta).
5. No GitHub: *Settings → Secrets and variables → Actions → New repository secret*:
   - `CLOUDFLARE_API_TOKEN` = o token
   - `CLOUDFLARE_ACCOUNT_ID` = o Account ID
   Nunca cole esses valores no chat, em arquivos ou em commits.
6. GitHub → *Actions → Deploy to Cloudflare Pages (private app) → Run workflow*.
7. Abra `life-atlas.pages.dev`: deve pedir o seu e-mail e um código antes de mostrar o app.
8. Depois de confirmar que o login funciona: *Actions → Deploy to GitHub Pages → Run workflow* com **presentation_only = true**. O link público passa a mostrar só a apresentação.

## Observações
- Os dados do app continuam salvos só no seu navegador (LocalStorage). O login protege o acesso ao site, não sincroniza dados entre aparelhos.
- O código do repositório continua público. Ele só tem dados de exemplo; se quiser esconder o código também, deixe o repositório privado (o GitHub Pages grátis exige repositório público, então a apresentação teria que ir para outro lugar, por exemplo um segundo projeto Cloudflare Pages sem Access).
