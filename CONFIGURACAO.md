# Configuração pendente

> O que já está construído em código mas **ainda não está ligado**, porque
> depende de credencial, de DNS ou de um clique num painel. Nada aqui exige
> escrever código.
>
> Ordem importa: os blocos estão do que bloqueia tudo para o que só melhora.
> Marque o que for fazendo. Cada bloco termina com "como saber que deu certo",
> porque configuração que ninguém confere é configuração que falha calada.
>
> Última revisão: 28 de julho de 2026.

---

## Bloco 1 — DNS do domínio principal (bloqueia tudo)

Hoje `programeai.com.br` aponta para o Easypanel (`195.35.40.23`), que serve
certificado autoassinado e devolve 404 em todas as rotas. Quem digita o domínio
vê tela vermelha de conexão insegura. O destino correto é a mesma VPS do CRM
(`srv1747063.hstgr.cloud`), onde o Traefik já roda e já emite certificado.

No painel do provedor de DNS:

- [ ] `programeai.com.br` → registro **A** para `2.24.119.54`
- [ ] `www.programeai.com.br` → registro **A** para `2.24.119.54` (ou CNAME para o apex)
- [ ] Esperar o TTL (300s) antes de disparar o deploy

O Let's Encrypt só emite o certificado depois que o domínio resolve para a VPS.
Disparar o deploy antes disso faz a primeira emissão falhar.

**Como saber que deu certo:**

```bash
curl -s "https://dns.google/resolve?name=programeai.com.br&type=A"   # deve trazer 2.24.119.54
```

---

## Bloco 2 — Secrets do repositório `Edsonalencar/programeai` (publica o site)

Em **Settings → Secrets and variables → Actions**. O workflow que consome tudo
isto é [`.github/workflows/site.yml`](.github/workflows/site.yml).

| Secret | Valor | Onde pegar |
|---|---|---|
| `SSH_HOST` | endereço da VPS | igual ao do repositório do CRM |
| `SSH_USER` | usuário do deploy | igual ao do CRM |
| `SSH_KEY` | chave privada | igual ao do CRM |
| `SSH_PORT` | porta SSH | igual ao do CRM |
| `DOCKERHUB_USERNAME` | usuário do Docker Hub | igual ao do CRM |
| `DOCKERHUB_TOKEN` | token do Docker Hub | igual ao do CRM |
| `ACME_RESOLVER` | nome do resolver do Traefik | igual ao do CRM |
| `SITE_DOMAIN` | `programeai.com.br` | fixo |
| `DEPLOY_DIR` | pasta **exclusiva** do site, ex.: `/root/site-programeai` | escolha sua |
| `CRM_LEADS_URL` | `https://crm.programeai.com.br/api/v1/leads/intake` | fixo |
| `CRM_LEADS_TOKEN` | o mesmo valor do `LEAD_INTAKE_TOKEN` do bloco 3 | gerado por você |
| `LEADS_WEBHOOK_URL` | vazio, ou uma URL de relay reserva | opcional |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD` | credenciais de envio | iguais às do CRM |
| `MAIL_FROM` | ex.: `ProgrameAi <contato@programeai.com.br>` | escolha sua |

Checklist:

- [ ] Os quatro de SSH cadastrados
- [ ] Os dois do Docker Hub cadastrados
- [ ] `ACME_RESOLVER`, `SITE_DOMAIN` e `DEPLOY_DIR` cadastrados
- [ ] `CRM_LEADS_URL` e `CRM_LEADS_TOKEN` cadastrados
- [ ] Bloco SMTP cadastrado
- [ ] Push na `main` (o workflow dispara sozinho em mudança dentro de `site/`)

O `DEPLOY_DIR` precisa ser uma pasta só do site. O workflow cria a pasta
sozinho, e o compose se chama `docker-compose.site.yml` justamente para que uma
colisão com a pasta do CRM não sobrescreva nada, mas misturar as duas stacks no
mesmo diretório confunde na hora de depurar.

**Como saber que deu certo:** o último passo do workflow (`Conferir que o site
respondeu`) só passa com HTTP 200 em `https://programeai.com.br/`. Se ele
falhar, o deploy não está bom, mesmo que os passos anteriores estejam verdes.

```bash
curl -sI https://programeai.com.br | head -1        # HTTP/2 200
curl -s https://programeai.com.br/robots.txt | head -3
```

---

## Bloco 3 — Ingestão de lead no CRM (para o lead sair do log)

O endpoint existe, está testado e documentado (`POST /api/v1/leads/intake`), mas
sem as duas variáveis ele responde 503 de propósito, para nunca aceitar lead sem
saber onde gravar.

Gere o segredo uma vez e use o **mesmo valor** nos dois lados:

```bash
openssl rand -base64 48
```

No repositório `Edsonalencar/CRM`, em Settings → Secrets → Actions:

- [ ] `LEAD_INTAKE_TOKEN` = o valor gerado acima
- [ ] `LEAD_INTAKE_OWNER_EMAIL` = o e-mail da sua conta de owner no CRM

No repositório `Edsonalencar/programeai` (bloco 2):

- [ ] `CRM_LEADS_TOKEN` = **o mesmo** valor

Na VPS, depois do deploy do CRM:

- [ ] Rodar as migrations (o deploy do CRM já faz; localmente é
      `pnpm --filter api exec prisma migrate deploy`)

Dentro do CRM, na tela de preferências de notificação:

- [ ] Marcar **"Lead recebido"** no destino que você usa (Telegram é o mais
      rápido). O tipo é novo e não entra sozinho em destino que já existia, e
      sem marcar não chega aviso nenhum.

**Como saber que deu certo:** responda o quiz no site com um número de teste.
Deve acontecer tudo isto: aviso no seu celular em segundos, cliente novo com
status LEAD no CRM com a nota do quiz preenchida, e o e-mail do diagnóstico na
caixa do endereço informado. Repetir o envio com o mesmo número **não** pode
criar um segundo cadastro.

---

## Bloco 4 — `.env.local` do site, para rodar na sua máquina

Não vai para o git. Copie de [`site/.env.example`](site/.env.example):

- [ ] `CRM_LEADS_URL` e `CRM_LEADS_TOKEN`
- [ ] Bloco `SMTP_*` e `MAIL_FROM`

Sem SMTP, o lead continua sendo registrado normalmente e só o e-mail do
diagnóstico deixa de sair, com aviso no log.

---

## Bloco 5 — Presença fora do site (não é código, é o que confirma a entidade)

Um cliente já chegou por recomendação do ChatGPT e fechou R$ 8 mil, com o site
fora do ar. O que faz uma IA citar alguém é reconhecer a entidade em mais de um
lugar, com a mesma informação. Hoje só existem o site e dois perfis.

- [ ] **Google Meu Negócio.** É a confirmação de maior peso e a que falta.
      **Decidido em 28/07/2026:** abrir a ficha com base em Mossoró e área de
      atendimento nacional, **sem** transformar Mossoró em tema do site. Nada de
      página local, copy de cidade ou `LocalBusiness`. O valor aqui não é busca
      local (Mossoró não é praça de demanda para a ProgrameAi), é confirmação de
      entidade, coleta de avaliação e o que aparece quando alguém digita
      "ProgrameAi" depois de receber uma indicação. Razões completas em
      [`site/ARQUITETURA.md`](site/ARQUITETURA.md) §8.
      - [ ] Ficha criada e verificada, como negócio com área de atendimento
            (endereço oculto), não como loja com vitrine
      - [ ] Site com `address` de cidade e estado no `Organization`, sem
            logradouro, para o nome, o telefone e a localidade baterem entre os
            dois lados
      - [ ] Primeiras avaliações pedidas aos clientes já entregues
- [ ] **Instagram apontando de volta para o site.** O link do perfil precisa ser
      `https://programeai.com.br`. O site já aponta para o perfil (rodapé e
      `sameAs`); enquanto o perfil não devolve o link, a confirmação é pela
      metade.
- [ ] **Nome e descrição iguais em todo lugar.** "ProgrameAi", mesma frase de
      posicionamento, mesmo telefone e mesmo e-mail no site, no Instagram, no
      GitHub e no Google Meu Negócio. Divergência entre perfis enfraquece a
      entidade em vez de reforçar.
- [ ] **Depoimento e autorização de case.** O Dorado da Sorte está publicado com
      nome, prints e link sem autorização escrita. Pedir o ok e, no mesmo
      e-mail, um depoimento de duas ou três frases.

---

## Bloco 6 — Medição com Google Tag Manager

Decidido em 28/07/2026. Sem isso, a reestruturação do site troca uma suposição
por outra: hoje não dá para saber em qual passo o quiz é abandonado, nem quantas
pessoas chegam como Latente.

GTM é contêiner, não medidor. Quem mede é o GA4 carregado dentro dele. A razão
de passar pelo GTM é poder trocar tag sem redeploy.

- [ ] Contêiner criado em [tagmanager.google.com](https://tagmanager.google.com),
      anotar o ID (formato `GTM-XXXXXXX`)
- [ ] Propriedade GA4 criada, com a tag de configuração publicada dentro do
      contêiner
- [ ] `GTM_ID` cadastrado como secret do repositório e no `.env.local`. **Sem
      prefixo `NEXT_PUBLIC_`**: o `layout.tsx` é server component e injeta o ID
      no HTML em tempo de requisição, então a variável não precisa existir no
      build. É o que mantém de pé a regra do `CLAUDE.md` do site, de que trocar
      credencial é reiniciar o container e não reconstruir a imagem.
- [ ] Aviso de cookies no site. A ProgrameAi vende conformidade e LGPD como parte
      do valor, então soltar cookie de rastreamento sem avisar contradiz o
      próprio discurso. Aviso simples basta, não precisa de banner de
      consentimento completo.
- [ ] Eventos do `dataLayer` publicados: passo do quiz respondido, quiz concluído
      com o `tom`, clique em WhatsApp por origem, e-mail informado sem WhatsApp.

**Como saber que deu certo:** abrir o site com o Preview do GTM ligado, responder
o quiz até o fim e ver os quatro eventos chegando na ordem. Tag que dispara no
Preview e não no Tempo Real do GA4 quase sempre é publicação esquecida no
contêiner.

---

## Ordem recomendada

1. Bloco 1 (DNS), porque nada mais aparece sem ele.
2. Bloco 2 (secrets do site) e push. O site entra no ar.
3. Bloco 3 (ingestão de lead). A captação para de morrer no log.
4. Bloco 4, quando for mexer no site localmente.
5. Bloco 6 (medição), antes de reestruturar o site. Medir depois da mudança sem
   ter medido antes não responde se a mudança funcionou.
6. Bloco 5, que é contínuo e é o que sustenta a citação por IA.

---

## Conferência rápida de tudo

```bash
# 1. DNS aponta para a VPS do CRM
curl -s "https://dns.google/resolve?name=programeai.com.br&type=A" | grep -o '"data":"[^"]*"'

# 2. Site no ar, com certificado válido (ssl_verify_result deve ser 0)
curl -sI -o /dev/null -w "http=%{http_code} ssl=%{ssl_verify_result}\n" https://programeai.com.br

# 3. www redireciona para o apex, com 301
curl -sI -o /dev/null -w "http=%{http_code} destino=%{redirect_url}\n" https://www.programeai.com.br

# 4. Rotas e imagens sociais respondendo
for p in / /crm /agenda-cheia /robots.txt /sitemap.xml /opengraph-image; do
  printf "%-20s " "$p"; curl -sI -o /dev/null -w "%{http_code}\n" "https://programeai.com.br$p"
done

# 5. Ingestão de lead fechada por token (401 é a resposta CERTA aqui)
curl -sI -o /dev/null -w "sem token: %{http_code}\n" -X POST https://crm.programeai.com.br/api/v1/leads/intake
```
