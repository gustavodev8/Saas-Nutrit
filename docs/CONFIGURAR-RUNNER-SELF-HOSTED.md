# Runner self-hosted do GitHub Actions (Ubuntu Server)

Motivo: os minutos gratuitos do GitHub Actions acabaram (voltam em 1/1). O CI
(`.github/workflows/ci.yml`) passa a rodar num runner no servidor Dell R420.

Labels do runner: `self-hosted`, `linux`, `x64` (automáticas) e `nutrit-ci` (própria).
O workflow usa `runs-on: [self-hosted, linux, x64, nutrit-ci]`.

> O token de registro é gerado por você no GitHub e usado direto no servidor.
> Não o cole no chat, em arquivo do repositório ou em commit.

## Segurança (leia antes)

- Mantenha o repositório **privado**. Num repositório público, um PR de fork
  executaria código no seu servidor.
- Rode o runner com um usuário **sem sudo** (`github-runner`), nunca como root.
- O servidor não deve guardar nada sensível que esse usuário possa ler.
- Os secrets do e2e (`VITE_SUPABASE_*`) ficam no GitHub e chegam só durante o job.
- Os jobs rodam direto na máquina (não isolados em contêiner). Se quiser
  isolamento depois, dá para usar runner efêmero em Docker.

## 1. Preparar o servidor (uma vez, como administrador)

```bash
sudo apt update && sudo apt install -y curl git jq ca-certificates unzip build-essential
sudo adduser --disabled-password --gecos "" github-runner
```

Node e pnpm **não precisam** ser instalados: o workflow instala as versões
fixas (`actions/setup-node` e `pnpm/action-setup`). O que o job precisa do
sistema é o abaixo.

### Bibliotecas do Chromium (Playwright e2e)

O workflow não usa `--with-deps` (exigiria sudo no runner). Instale as
dependências do sistema uma vez, como administrador:

```bash
sudo apt install -y libnss3 libnspr4 libatk1.0-0t64 libatk-bridge2.0-0t64 libcups2t64 \
  libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 libgbm1 \
  libasound2t64 libpango-1.0-0 libcairo2 libx11-6 libxcb1 libxext6 fonts-liberation \
  fonts-noto-color-emoji xvfb
```

(No Ubuntu 22.04 os nomes com `t64` não têm o sufixo: `libatk1.0-0`, `libcups2`,
`libasound2` etc. Se algum nome falhar, use a alternativa abaixo.)

Alternativa que resolve a lista sozinha: com o repositório baixado e
`pnpm install` feito, rode `sudo pnpm exec playwright install-deps chromium`.

### Docker (opcional)

O CI atual não usa Docker. Se o usuário do runner precisar dele no futuro:
`sudo usermod -aG docker github-runner` (isso equivale a dar acesso de root).

## 2. Instalar e registrar o runner

1. No GitHub: repositório `gustavodev8/Saas-Nutrit` → **Settings → Actions →
   Runners → New self-hosted runner → Linux x64**. A página mostra os comandos
   de download com a versão atual e o **token de registro** (vale ~1 hora).
2. No servidor, como `github-runner`:

```bash
sudo -iu github-runner
mkdir -p ~/actions-runner && cd ~/actions-runner
# Cole aqui os comandos de download/extração que a página do GitHub mostra
# (curl ... e tar xzf ...). Eles trazem a versão e o hash corretos.

./config.sh --url https://github.com/gustavodev8/Saas-Nutrit \
  --labels nutrit-ci --name r420-nutrit --work _work
# Quando pedir o token, cole o token da página (só no terminal do servidor).
```

3. Instalar como serviço (volte ao usuário administrador, na mesma pasta):

```bash
cd /home/github-runner/actions-runner
sudo ./svc.sh install github-runner
sudo ./svc.sh start
sudo ./svc.sh status
```

O serviço sobe sozinho com o servidor. Em Settings → Actions → Runners ele deve
aparecer **Idle** com os labels `self-hosted, Linux, X64, nutrit-ci`.

## 3. Pontos de atenção

- **Um runner = um job por vez.** `quality`, `build` e `e2e` rodam em fila. Para
  paralelizar, registre mais runners em pastas separadas (`actions-runner-2`,
  nome e serviço diferentes) com o mesmo label.
- **Porta 8080:** o e2e sobe o app em `127.0.0.1:8080` com `--strictPort`. Não
  deixe outro serviço usando essa porta no servidor.
- **Disco:** `_work` e o cache do pnpm/Playwright crescem. Confira de vez em
  quando (`du -sh ~/actions-runner/_work ~/.cache`).
- **Atualização:** o runner se atualiza sozinho. Para parar/remover:
  `sudo ./svc.sh stop && sudo ./svc.sh uninstall`, depois `./config.sh remove`
  (novo token de remoção, gerado no GitHub).
- **Voltar ao GitHub-hosted em 1/1:** basta trocar o `runs-on` de volta para
  `ubuntu-latest` em `.github/workflows/ci.yml`.
- Se o servidor estiver desligado, o CI fica na fila "Waiting for a runner".

## 4. Testar

1. Abra o PR deste guia (ou rode **Actions → CI → Run workflow**).
2. Os jobs devem sair da fila e aparecer em `r420-nutrit`.
3. Se o e2e falhar com erro de biblioteca do Chromium, rode a alternativa
   `install-deps` da seção 1.
