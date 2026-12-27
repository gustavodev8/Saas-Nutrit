# Envio de e-mails do login (Nutrit) com o Resend

Objetivo: fazer o servidor de autenticação (GoTrue) de `https://api.nutrit.online`
enviar o e-mail de confirmação de cadastro, a recuperação de senha e os convites.

Hoje o cadastro mostra "Verifique seu e-mail" mas nada chega. Num Supabase
auto-hospedado isso costuma indicar SMTP não configurado ou apontando para o
servidor de teste que vem no exemplo (que aceita a mensagem e não entrega).

> Este guia assume Supabase auto-hospedado com Docker Compose (serviço `auth`).
> Confirme antes com `docker compose ps` na VM. Se o setup for outro, as
> variáveis são as mesmas (`GOTRUE_*`), só muda onde ficam.

Nada aqui contém chave. A chave do Resend é criada e colada por você, na VM.

## Parte 1 — O que você faz no Resend

1. Crie a conta em https://resend.com (use o e-mail do Nutrit).
2. Em **Domains → Add Domain**, informe `nutrit.online`. Região: a mais
   próxima (São Paulo, se disponível).
3. O Resend mostra os registros DNS exatos. Os valores são gerados por ele:
   copie da tela, não de aqui. Em geral são:

   | Tipo | Nome | Para que serve |
   |------|------|----------------|
   | TXT  | `resend._domainkey` | assinatura DKIM |
   | MX   | `send` | retorno/bounces (prioridade 10) |
   | TXT  | `send` | SPF |
   | TXT (opcional) | `_dmarc` | política DMARC, ex.: `v=DMARC1; p=none;` |

4. Adicione os registros na zona `nutrit.online` **na Cloudflare** (a zona está
   lá). Deixe cada registro como **somente DNS** (nuvem cinza), nunca com proxy.
   Não mexa no registro `api` (é o túnel da API).
5. Volte ao Resend e clique em **Verify DNS Records**. Aguarde o status
   **Verified** (de minutos a algumas horas).
6. Em **API Keys → Create API Key**, permissão **Sending access**, restrita ao
   domínio `nutrit.online`. Copie a chave (`re_...`) na hora: ela só aparece uma vez.
   **Não cole a chave no chat nem em arquivo do repositório.**

## Parte 2 — Variáveis na VM

Onde ficam: no arquivo `.env` da pasta do Supabase na VM (a mesma do
`docker-compose.yml`). O compose repassa para o contêiner `auth` como `GOTRUE_*`.

Valores a definir:

```env
# --- E-mail (Resend via SMTP) ---
SMTP_HOST=smtp.resend.com
SMTP_PORT=465
SMTP_USER=resend
SMTP_PASS=<COLE AQUI A CHAVE re_... (só na VM)>
SMTP_ADMIN_EMAIL=nao-responda@nutrit.online
SMTP_SENDER_NAME=Nutrit

# --- Endereços ---
SITE_URL=https://nutrit.online
API_EXTERNAL_URL=https://api.nutrit.online
ADDITIONAL_REDIRECT_URLS=https://nutrit.online/**,https://nutrit.online/workspace

# --- Confirmação de e-mail ligada ---
ENABLE_EMAIL_AUTOCONFIRM=false
```

Notas:
- Porta `465` usa TLS direto; se a VM bloquear, use `587` (STARTTLS).
- Usuário SMTP do Resend é sempre `resend`; a senha é a chave da API.
- O remetente precisa ser de um domínio verificado: `nao-responda@nutrit.online`.
- `ADDITIONAL_REDIRECT_URLS`: **mantenha as entradas que já existem** (ex.: a de
  outro domínio em uso) e acrescente as acima, separadas por vírgula. Sem a URL
  de destino na lista, o link do e-mail não redireciona para `/workspace`.
- No compose, as variáveis mapeiam assim: `SITE_URL` → `GOTRUE_SITE_URL`,
  `ADDITIONAL_REDIRECT_URLS` → `GOTRUE_URI_ALLOW_LIST`,
  `ENABLE_EMAIL_AUTOCONFIRM` → `GOTRUE_MAILER_AUTOCONFIRM`,
  `SMTP_*` → `GOTRUE_SMTP_*`. Se o compose dele não tiver essas linhas no
  serviço `auth`, é preciso acrescentá-las.
- Limite de envio: após configurar SMTP próprio o GoTrue limita a 30 e-mails/hora
  por padrão (`GOTRUE_RATE_LIMIT_EMAIL_SENT`). Suficiente para o piloto.

## Parte 3 — Aplicar e testar (só com aprovação do Gustavo)

Ver a configuração atual sem exibir a senha:

```bash
cd <pasta-do-supabase>
grep -E '^(SMTP_HOST|SMTP_PORT|SMTP_USER|SMTP_ADMIN_EMAIL|SMTP_SENDER_NAME|SITE_URL|API_EXTERNAL_URL|ADDITIONAL_REDIRECT_URLS|ENABLE_EMAIL_AUTOCONFIRM)=' .env
```

Aplicar (faz cópia do `.env` e reinicia só o serviço de login):

```bash
cp .env ".env.bak-$(date +%Y%m%d)"
nano .env        # ajuste os valores da Parte 2
docker compose up -d --force-recreate auth
docker compose logs --tail 50 auth
```

Testar:
1. Em https://nutrit.online/workspace/signup, crie uma conta com um e-mail seu.
2. O e-mail deve chegar (veja também a caixa de spam).
3. Se não chegar: **Resend → Logs** mostra se recebeu o envio;
   `docker compose logs auth` mostra erro de SMTP (usuário/senha/porta).
4. Contas de teste podem ser removidas depois pelo painel do Supabase.

## Parte 4 — Mudança no código (PR separado)

O cadastro passa a mostrar erro claro quando o servidor não consegue enviar o
e-mail (em vez de seguir para "Verifique seu e-mail"). Isso só funciona quando o
GoTrue devolve erro; com SMTP apontando para um servidor de teste não há erro,
por isso a configuração acima é a correção de fato.
