# Nutrição de lead

> A camada que faltava no funil: o que acontece com quem entra e ainda não vai
> comprar. Fecha a lacuna 1 de [`jornada-de-compra.md`](jornada-de-compra.md) e
> se encaixa no funil de [`comercial.md`](comercial.md), entre Captura e Conversa.
> Tom e regras de escrita seguem [`preferencias.md`](preferencias.md).

---

## O problema que isso resolve

A maioria de quem responde o quiz não está no evento gatilho. Está na latência,
e vai comprar em três, seis ou doze meses. Sem nutrição, esse pessoal é perdido
e depois se paga de novo (em conteúdo, em anúncio, em tempo) para atrair o mesmo
perfil. A nutrição não convence ninguém a comprar antes da hora: ela garante que,
quando o gatilho chegar, o nome que vem à cabeça seja o nosso.

**Regra que sustenta tudo:** o objetivo de cada envio é ser lido, não vender. A
venda acontece na conversa de diagnóstico, e ela só existe se a pessoa lembrar de
quem somos no dia em que a dor apertar.

---

## Segmentação: o quiz já separa, é só usar

O diagnóstico do site (`site/src/lib/quiz.ts`) devolve um campo `tom`, e ele é
a régua da segmentação. Nada de criar critério novo: o dado já existe e chega no
CRM dentro da nota do lead.

| Segmento | Como identificar | O que recebe | Cadência |
|---|---|---|---|
| **Pronto** | `tom: conversa`, prazo "ontem" ou "próximos três meses" | Contato humano direto, não nutrição | WhatsApp em minutos, follow-up de proposta |
| **Aquecendo** | `tom: conversa`, prazo "esse ano" | Nutrição + um toque pessoal no WhatsApp a cada 45 dias | Quinzenal por e-mail |
| **Latente** | `tom: estudo` (respondeu "só pesquisando") | Só nutrição por e-mail. **Nenhum convite pra reunião** | Quinzenal por e-mail |
| **Cliente** | Já pagou algum degrau | Nutrição + relatório mensal do que rodou | Quinzenal + mensal |

Quem está em **Latente** não recebe call, não recebe oferta e não recebe
"consegui uma condição especial". Empurrar quem disse que está pesquisando queima
a autoridade que o diagnóstico acabou de construir. Isso é regra, não estilo.

---

## Canais: e-mail é a base, WhatsApp é a exceção

**E-mail** carrega a régua toda. É barato, mensurável, não depende de plataforma
de rede social e a lista é um ativo nosso.

**WhatsApp** entra só em dois momentos, e sempre com mensagem escrita à mão para
aquela pessoa:

1. Quando o lead está no segmento Pronto (retorno do diagnóstico).
2. Um toque a cada 45 dias em quem está Aquecendo, referenciando o cenário que
   ele mesmo descreveu no quiz.

Nunca lista de transmissão com o mesmo texto para todo mundo. No nicho, a chance
de duas pessoas do mesmo grupo receberem a mensagem idêntica é alta, e isso
transforma contato pessoal em spam reconhecível.

---

## Cadência: quinzenal, e por que não semanal

Quinzenal é o que cabe em quem também entrega projeto. Semanal quebra na terceira
semana de um mês corrido, e uma régua que quebra é pior do que uma régua espaçada:
ensina a lista a não esperar nada.

Duas datas fixas por mês, dia 1 e dia 15, decididas de véspera e não no dia.

---

## A régua de boas-vindas (três envios)

Dispara na entrada, independente da data fixa. É o que transforma "recebi um
diagnóstico" em "conheço esse cara".

**Envio 0, imediato: a leitura por escrito.**
Já está automatizado (`site/src/lib/email-diagnostico.ts`). É o diagnóstico
que a pessoa acabou de ver na tela, no e-mail dela, com o próximo passo
respeitando o tom.

**Envio 1, três dias depois: a prova.**
Um caso real e curto, escolhido pelo cenário dela. Estrutura: qual era a dor, o
que foi feito, o que mudou em número quando houver número nosso para citar.
Fecha sem pedir nada. Objetivo: sair da categoria "site bonito" e entrar em
"pessoa que entrega".

**Envio 2, dez dias depois: o custo de esperar.**
A conta que ela mesma respondeu no quiz, aberta em números. Se marcou "hora paga
para trabalho repetitivo", o e-mail mostra como se calcula isso por mês. Fecha
com uma porta baixa, não com uma proposta: "se quiser, eu faço essa conta com
você em quinze minutos".

Depois do envio 2, a pessoa entra na régua quinzenal normal.

---

## A carta quinzenal: formato fixo

Sempre a mesma estrutura, porque formato previsível reduz o custo de produzir e
o de ler. Meta de tamanho: lido em dois minutos.

1. **Uma coisa que eu vi acontecer** (o gancho): um problema real de operação,
   sem nome de cliente. É o que faz a pessoa se reconhecer.
2. **Por que acontece** (a leitura): o mecanismo por trás, explicado em
   linguagem de negócio. É onde a autoridade técnica aparece como consequência,
   não como manchete.
3. **O que fazer com isso hoje** (o útil): uma ação que a pessoa consegue tomar
   sozinha, mesmo sem contratar ninguém. Dar amostra grátis útil é o que compra
   o direito de voltar na quinzena seguinte.
4. **P.S.** com uma linha só: o que estou construindo agora, ou uma vaga de
   agenda quando houver. É o único lugar de oferta, e ele é discreto de propósito.

**Reaproveitamento é a regra:** cada carta nasce de um carrossel já publicado ou
vira um. Conteúdo novo só para a lista não sobrevive à primeira semana cheia.

---

## O que nunca entra

- Promessa de resultado que não podemos garantir, e número de operação de cliente
  sem autorização por escrito.
- Urgência inventada ("últimas vagas", "condição só hoje"). Escassez falsa é a
  coisa mais rápida de detectar e a mais caro de recuperar.
- Convite para reunião em quem está no segmento Latente.
- Assunto que engana para conseguir abertura ("Re:", "sua fatura", emoji de
  alerta). Abre uma vez e queima a lista.
- Travessão, jargão de guru e adjetivo sem substância atrás.

---

## Como isso roda hoje, na prática

Não existe plataforma de envio, e por enquanto não precisa existir. O caminho
manual, que leva menos de vinte minutos por envio:

1. **A lista** é o CRM. Filtrar clientes com e-mail preenchido, usando a tag da
   origem (`site-institucional`, `landing-agenda-cheia`) para saber de onde veio.
2. **O texto** sai de um carrossel já publicado, adaptado ao formato de quatro
   blocos acima.
3. **O envio** é feito pela mesma caixa que o site usa (as credenciais SMTP já
   estão configuradas), com cópia oculta e nunca em campo "para" compartilhado.
4. **A saída da lista** é responder "sai", que é o que o e-mail promete. Honrar
   isso no mesmo dia, removendo o e-mail do cadastro no CRM, é obrigação legal e
   de reputação.

**Gatilho de migração:** quando a lista passar de ~200 endereços ou o envio
manual atrasar duas quinzenas seguidas, contratar ferramenta de envio com
descadastro automático. Antes disso, ferramenta é custo sem retorno.

---

## Como saber se está funcionando

Duas perguntas por trimestre, e nenhuma delas é taxa de abertura isolada:

1. **Alguém respondeu?** Resposta de e-mail é o sinal mais forte que existe nessa
   etapa, mais do que abertura ou clique. Uma resposta por envio já justifica a
   régua.
2. **Lead antigo voltou?** Contato que entrou há mais de 90 dias e voltou a
   procurar é a nutrição fazendo exatamente o que deveria: estar presente quando
   o gatilho chegou. No CRM isso aparece como lead reincidente, porque a ingestão
   avisa "Lead voltou a procurar" em vez de abrir cadastro novo.

---

## O que ainda falta (fora desta rodada)

- **Pedir indicação em momento definido**, no encerramento do projeto e no mês 3
  do plano mensal. É a lacuna 6 da [jornada](jornada-de-compra.md) e o canal mais
  forte do nicho.
- **Depoimento e autorização de case**, que é a munição da etapa de avaliação de
  risco. Pedir junto com a indicação, no mesmo contato.
- **Cadência de retomada de proposta** (D+2, D+7, D+14 e encerramento honesto).
- **Medição de abandono do quiz**, para saber em qual passo as pessoas desistem.
