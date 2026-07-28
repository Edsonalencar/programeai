# Arquitetura do site: proposta de reestruturação

> Documento de decisão, escrito antes do código. O site atual converte bem quem
> já decidiu e é cego para quem está pesquisando. Isso não se resolve trocando
> copy nem acrescentando seção: o eixo de organização está errado.
>
> Escrito em 27 de julho de 2026. Enquanto não for aprovado, o que vale é o que
> está em [`CLAUDE.md`](CLAUDE.md).

---

## 1. O erro de eixo

O site hoje está organizado por **o que a ProgrameAi constrói**: sites, sistemas,
automações. Esse é o eixo do fornecedor, e ele só faz sentido para quem já sabe o
nome do que quer comprar.

O visitante que está pesquisando não organiza o mundo assim. Ele organiza por
**onde ele está**: "quem me procura não me encontra", "a operação roda no
improviso", "tenho uma ideia parada", "meu sistema virou o teto".

O quiz em [`src/lib/quiz.ts`](src/lib/quiz.ts) já acertou isso. A primeira
pergunta usa exatamente essas quatro frases, e elas são o melhor texto de
posicionamento que existe no projeto. Estão enterradas no passo 1 de um
formulário que fica depois de sete seções.

**Decisão 1: o site passa a ser organizado por situação do visitante, não por
categoria de entrega.** A entrega continua existindo, mas como resposta, não como
menu.

---

## 2. O segundo erro: uma porta só, e ela é cara

Seis dos sete botões de ação da home levam ao WhatsApp. O sétimo é o quiz, que
exige nome e WhatsApp obrigatórios.

Para quem está pesquisando, WhatsApp é a ação de maior compromisso do site: é
entregar o número pessoal e abrir conversa com alguém que vai vender. Não existe
nenhuma maneira de interagir com o site que não termine em "me dá seu telefone".

Isso também contradiz a régua de [`../_memoria/nutricao.md`](../_memoria/nutricao.md),
que define o segmento Latente como e-mail apenas. A lista que sustentaria a
nutrição não tem por onde crescer.

**Decisão 2: toda página oferece o nível de compromisso do estágio do visitante,
mais um acima. Nunca só o nível máximo.**

### A escada de compromisso

| Nível | O que o visitante faz | O que recebe | Serve a quem |
|---|---|---|---|
| 0 | Lê, não dá nada | Resposta útil e completa | Latência, indicação sendo conferida |
| 1 | Dá o e-mail | Leitura por escrito, sem contato humano | Pesquisando, comprará em 3 a 12 meses |
| 2 | Responde o quiz | Diagnóstico e conversa combinada | No gatilho |
| 3 | Chama no WhatsApp | Conversa agora | Pressa, ou indicação quente |

O nível 1 é o que não existe hoje, e é o que enche a lista de nutrição.

---

## 3. Mapa de rotas

```
/                                              Home: triagem por situação
/diagnostico                                   O quiz, como página própria
/como-eu-trabalho                              A página de risco
/sobre                                         Edson, autoridade e trajetória

/solucoes/site-e-presenca-no-google            momento: presenca
/solucoes/sistema-sob-medida                   momento: operacao
/solucoes/tirar-a-ideia-do-papel               momento: ideia
/solucoes/modernizar-sistema-legado            momento: teto

/projetos                                      Índice do portfólio
/projetos/dorado-da-sorte                      Case navegável

/duvidas                                       Hub do FAQ
/duvidas/<uma-pergunta-por-pagina>             As perguntas que são busca real

/blog                                          Índice do blog da ProgrameAi
/blog/<slug>                                   Cada artigo, que também vira e-mail

/crm                                           Produto próprio (sem mudança)
/agenda-cheia                                  Oferta de nicho (sem mudança)
/agenda-cheia/blog                             Índice do blog da sub-marca
/agenda-cheia/blog/<slug>                      Artigo com a estética da sub-marca
```

### Por que as quatro páginas de solução são quatro, e não três

Elas espelham exatamente os quatro `momento` do quiz. Isso tem uma consequência
concreta: o diagnóstico passa a ter destino. Hoje o quiz devolve uma leitura e
não oferece nada pra clicar depois. Com o espelhamento, cada resultado aponta
para a página que aprofunda aquele cenário, e `POR_MOMENTO` ganha um campo
`pagina`.

Automação não vira página própria porque não é um momento, é a resposta ao
"eu sou o gargalo". Ela vive dentro de `sistema-sob-medida`.

Os slugs são longos de propósito: `/solucoes/operacao` não é busca de ninguém,
`sistema sob medida` é.

### A página que falta e ninguém pensa nela

[`../_memoria/jornada-de-compra.md`](../_memoria/jornada-de-compra.md) diz na
etapa 4 que o cliente de software não compara funcionalidade, compara
probabilidade de se arrepender. O medo é perder dinheiro, receber algo frágil e
depender de alguém que some.

Os fatos que respondem a esse medo existem, mas estão espalhados: escopo fechado
no FAQ, prazo na seção de processo, código cedido numa estatística do hero,
suporte mensal em outro lugar. Não existe uma página que responda de uma vez
**"por que eu não vou me arrepender de te contratar"**.

`/como-eu-trabalho` é essa página, e ela é o destino natural de quem chegou por
indicação. Conteúdo:

- Como o escopo é fechado e o que acontece com pedido fora dele
- Prazo dito antes, e o que acontece se atrasar
- Código-fonte cedido, com o que isso significa na prática
- Quem atende (você, sem intermediário) e por qual canal
- O que acontece depois da entrega
- **O que eu não faço.** Dizer não com clareza dá credibilidade ao sim, e é o
  Pilar 2 de [`../_memoria/principios-comerciais.md`](../_memoria/principios-comerciais.md)
  aplicado a uma página.

---

## 4. A home vira triagem

Hoje a home tenta fechar. Passa a rotear, e fecha no fim para quem chegou pronto.

| Bloco | O que muda |
|---|---|
| Hero | Nomeia a situação e oferece as quatro portas. Identidade vai para a linha de apoio |
| Prova de capacidade | Mantém a faixa de números como está |
| Soluções | Mantém as três frentes, mas os botões apontam para as páginas, não para o WhatsApp |
| Projetos | Card do Dorado passa a linkar o case |
| Por que não se arrepender | Bloco novo e curto, com link para `/como-eu-trabalho` |
| Quem faz | Encurta e linka `/sobre` |
| Dúvidas | Encurta e linka o hub |
| Diagnóstico | O quiz, com a porta de e-mail funcionando |

Nada é jogado fora. Cada seção da home vira o resumo de uma página profunda, o
que transforma a home de vitrine em índice e dá ao visitante algo para ler
depois.

A copy do hero é a próxima passada, não esta. O que esta decisão fixa é que o
hero abre com reconhecimento da situação, e não com uma frase de categoria.

---

## 5. O que o pesquisador realmente pergunta

O FAQ atual responde perguntas **sobre a ProgrameAi**. O pesquisador faz
perguntas **sobre a decisão**. São conjuntos diferentes, e só o segundo é busca.

Candidatas a página própria, cada uma sendo ao mesmo tempo uma busca real, uma
resposta de FAQ e uma objeção de venda:

- Quanto custa um sistema sob medida
- Quanto tempo leva para desenvolver um sistema
- De quem é o código do sistema que eu mandei fazer
- Sistema pronto ou sob medida, qual escolher
- Planilha ou sistema, quando vale a pena trocar
- Como escolher quem vai desenvolver o meu sistema
- E se o desenvolvedor sumir

A última é o medo dominante da etapa 4 da jornada, e a resposta da ProgrameAi
(código cedido, sistema em produção há três anos) é um diferencial de verdade.

Um ativo, três funções. É o que cabe em quem também entrega projeto.

---

## 6. O blog, que é a mesma escrita em quatro canais

A primeira versão deste documento previa um arquivo de cartas quinzenais. Virou
blog por uma razão de economia: **metade dessa esteira já está escrita e está
órfã.**

- `/publicar-tema` transforma um tema em artigo de blog completo, mais carrossel
  resumo, mais legendas para Instagram, Facebook e LinkedIn, com o carrossel
  apontando para o blog.
- `/aprovar-post` publica o artigo, copia os PNGs do carrossel, faz commit e
  push, aguarda o deploy e posta no Instagram e no Facebook.

As duas foram escritas para um site em Astro, Hugo ou WordPress, e procuram o
artigo em caminhos como `site/astro-site/src/content/blog/<slug>.md`. Nenhum
desses caminhos existe aqui. `/publicar-tema` também depende de
`../marketing/seo/05-estrategia-conteudo.md`, que não existe: `../marketing/` tem
só um README.

**Cuidado com a armadilha:** desde a promoção de `site-v2/` para `site/` em
28/07/2026, as skills apontam para a pasta certa e para o stack errado. O caminho
parecer válido não significa que funcione, e é por isso que repontar as duas é
tarefa explícita do Ciclo 3.

Isso derruba a objeção de custo que existia contra a carta. O custo real nunca foi
escrever, foi produzir o carrossel duas vezes por mês. Só que o carrossel sai do
mesmo comando que escreve o artigo. O trabalho é um, não três. **O e-mail é a
única perna que a esteira nunca teve.**

### Regra 1: o e-mail não é o post

É a regra mais importante desta seção. E-mail que é o artigo colado vira "saiu
post novo", que é o tipo mais fraco de e-mail que existe, e mata a função de
nutrição. A nutrição funciona porque parece que uma pessoa escreveu para uma
pessoa.

Mesma substância, formas diferentes. O formato de quatro blocos de
[`../_memoria/nutricao.md`](../_memoria/nutricao.md) já é boa forma de e-mail. O
post é o mesmo argumento escrito para ser encontrado, com o exemplo aberto e
títulos que batem com o jeito que se pesquisa. O e-mail leva o miolo e um link
para quem quiser o resto.

### Regra 2: blog e `/duvidas` não se misturam

Sem a linha desenhada, nascem três páginas competindo pela mesma busca e elas se
canibalizam.

| | `/duvidas/<pergunta>` | `/blog/<slug>` |
|---|---|---|
| Responde | uma pergunta que a pessoa digita | uma observação sua, com ponto de vista |
| Natureza | perene, atualizada no lugar | datada, serial |
| Trabalho | escrita uma vez, revisada quando muda | recorrente |
| Função | ser achada e ser citada | construir autoridade e alimentar o e-mail |

### Regra 3: a linha editorial não é "dicas"

O diferencial é histórico real de produção: transação financeira recorrente, dado
sensível de saúde sob LGPD, SaaS há três anos no ar, entrega de uma semana em
produção. "Cinco dicas para o seu negócio" qualquer um escreve e não vale nada.
"O que quebrou, por que quebrou e o que eu faria diferente" ninguém copia, e é o
que uma IA cita, que é o canal que já trouxe um cliente.

O bloco 1 do formato da nutrição já diz isso: "uma coisa que eu vi acontecer".

### Regra 4: o blog tem teto, não só piso

Blog é a forma mais sedutora de procrastinação produtiva disponível a um
desenvolvedor. Escrever é confortável, prospectar não é, e
[`../_memoria/estrategia.md`](../_memoria/estrategia.md) registra que o hábito de
focar no que se gosta é justamente o que faz a prospecção parar.

Com duas marcas, dois artigos por mês é o mesmo volume total da carta quinzenal
que esta seção descartou como frágil. A diferença é que agora ele é inevitável,
porque um artigo escrito para dono de negócio não serve para médica e vice-versa:
é escrita dobrada de verdade, não uma escrita dividida em duas.

Três travas para isso sobreviver:

1. **Alternar, não empilhar.** Dia 1 a ProgrameAi, dia 15 o Agenda Cheia. Um
   artigo a cada quinze dias, nunca dois na mesma semana.
2. **Mês ruim entrega um, e o que sai é o do Agenda Cheia.** Decidido em
   28/07/2026: a energia recorrente vai para o nicho, porque é de onde vem cliente
   agora. É também o que a regra de ouro 1 de
   [`../_memoria/principios-comerciais.md`](../_memoria/principios-comerciais.md)
   manda ("nicha"), e o que
   [`../_memoria/estrategia.md`](../_memoria/estrategia.md) já registrava ao
   apontar a médica como primeiro marco de validação.
3. **Se a escolha for entre o artigo e prospectar, prospecta.**

### Dois blogs, um motor

Decidido em 28/07/2026: dois artigos por mês, um para cada marca, e as postagens
não se misturam.

**A pasta é a marca, e isso não é organização, é trava.**

```
src/conteudo/programeai/<slug>.mdx
src/conteudo/agenda-cheia/<slug>.mdx
```

Não existe campo `marca` no frontmatter, de propósito. Se existisse, um campo
esquecido ou trocado publicaria artigo de clínica no blog institucional, e pela
regra de posicionamento do [`CLAUDE.md`](CLAUDE.md) isso não é bug de aparência,
é a violação que já aconteceu uma vez. Com a pasta decidindo, o erro não tem como
ser representado: o arquivo precisa ser escrito em algum lugar, e o lugar já é a
resposta. Some-se que o frontmatter emitido por `/publicar-tema` hoje não tem esse
campo, então depender dele seria depender de uma skill lembrar de algo novo toda
vez.

**A rota espelha a árvore de layout, e a estética sai de graça.**

```
/blog                 →  src/app/blog/
/agenda-cheia/blog    →  src/app/agenda-cheia/blog/
```

`src/app/agenda-cheia/layout.tsx` já veste tudo que está abaixo dele: fundo
espresso, texto marfim, Playfair e o `data-marca` que troca seleção de texto e
anel de foco. Um blog aninhado ali herda o mundo visual da sub-marca sem uma
linha de tema duplicada.

Por isso `/blog/agenda-cheia/` e um `/blog` único com filtro por marca foram
descartados: os dois obrigariam a trocar tema dentro da rota à mão, e colocariam
conteúdo de clínica sob a URL da marca institucional.

**O que é compartilhado e o que não é.**

| Motor, em `src/lib/blog/` | Por marca |
|---|---|
| Carregar e validar o frontmatter | Layout, tipografia, tokens |
| Listar, ordenar, achar por slug | Cartão do índice e cabeçalho do artigo |
| Tempo de leitura e entradas do sitemap | Imagem social, via `og.tsx`, que já tem os dois mundos |
| Montagem do JSON-LD | Rota base, nome e CTA do fim do artigo |

Regra: nada em `lib/blog` conhece classe de Tailwind, e nada nos componentes lê o
disco.

Um `marcas.ts` guarda a configuração de cada marca, porque a mesma bifurcação vai
chegar em `/duvidas` e em qualquer coisa que as duas marcas passem a ter.
Parametrizar agora é o que faz o segundo consumidor ser barato.

### Duas marcas, uma entidade

Erro fácil de cometer e caro de desfazer: os dois blogs publicam como
**ProgrameAi**.

- `publisher` do `BlogPosting` aponta para o MESMO `@id` de `Organization` nos dois
- `author` aponta para o mesmo `Person`
- o que difere é o nó `Blog` de que cada artigo faz parte
- "Agenda Cheia" entra como `Brand`, ligada por `Organization.brand`

O motivo é o canal que já trouxe cliente. Duas `Organization` separadas dividiriam
o sinal de autoridade em dois pedaços fracos, quando o que faz uma IA citar
alguém é reconhecer uma entidade forte. Sub-marca é `Brand`, não empresa, e é
também o que [`../_memoria/preferencias.md`](../_memoria/preferencias.md) já
manda: tudo aqui é assinado ProgrameAi.

### O que a esteira de conteúdo passa a exigir

`/publicar-tema` e `/aprovar-post` não sabem que existe mais de uma marca. Passam
a precisar de:

- **argumento de marca**, que decide a pasta de destino, o tom, o público e o
  design do carrossel
- **a URL do CTA do carrossel**, hoje fixa em `<dominio>/blog/<slug>`. Sem isso, o
  carrossel de um artigo de clínica manda o leitor para uma rota que não existe
- **caminho de imagem por marca**, hoje fixo em `public/img/posts/<slug>/`

### Risco técnico a resolver antes de escrever código

`next.config.ts` usa `output: "standalone"`, e o standalone **não** copia
automaticamente arquivo lido do disco em tempo de execução. É a mesma classe de
problema que obrigou o `Dockerfile` a copiar `public` e `.next/static` à mão.

Então o conteúdo não pode ser lido por `fs` numa requisição. Os dois caminhos
possíveis são importar o MDX como módulo, para o bundler incluir, ou ler só em
tempo de build gerando os parâmetros estáticos. Qual dos dois, e com qual API,
depende de ler a documentação do Next 16 em `node_modules/next/dist/docs/`, como
o [`AGENTS.md`](AGENTS.md) exige. Não decidir isso por memória.

---

## 7. A divisão de esforço, e a ordem de execução

### A divisão

Decidido em 28/07/2026: **a estrutura das duas marcas é construída por inteiro,
mas a energia recorrente vai para o Agenda Cheia**, porque é de onde vem cliente
agora.

Isso separa duas coisas que costumam ser confundidas:

| | Construir a estrutura | Alimentar a estrutura |
|---|---|---|
| Natureza | trabalho de uma vez, em código | trabalho de todo mês, escrevendo |
| ProgrameAi | completo | quase nada |
| Agenda Cheia | completo | é aqui que a cadência vive |

**A consequência de desenho: a ProgrameAi fica com o perene, o Agenda Cheia com o
serial.**

A autoridade da ProgrameAi passa a vir de páginas que não decaem: as quatro
páginas de solução, `/duvidas`, `/como-eu-trabalho`, `/projetos/<case>` e
`/sobre`. Escritas uma vez, revisadas quando o fato muda, e nenhuma delas parece
abandonada por não ter novidade neste mês. É a superfície de busca certa para uma
marca que não vai ser alimentada toda semana, e é o que faz "estruturar todo o
fluxo de atração" não virar uma esteira que ninguém sustenta.

A autoridade do Agenda Cheia vem de cadência, porque é onde o trabalho está.

**Corolário que precisa estar escrito:** `/blog` da ProgrameAi provavelmente não
nasce nesta fase, e isso está certo. Rota de blog com um artigo e seis meses de
silêncio é pior que rota nenhuma, pela mesma razão que matou o arquivo de cartas
na §6. O motor é compartilhado e fica pronto de qualquer jeito; a rota
institucional espera ter inventário, e se nunca tiver, o perene carrega o
"atrair" sozinho.

### A ordem

Recepcionar antes de atrair. Trazer tráfego para um funil furado é pagar duas
vezes pela mesma pessoa.

**Ciclo 1, a porta, nas duas marcas.** Pequeno, e é o que destrava a nutrição.
- Porta de nível 1 no quiz institucional: quando o prazo é "só pesquisando",
  e-mail vira obrigatório e WhatsApp vira opcional, e o `proximoPasso` deixa de
  prometer o contato que a régua manda não fazer
- **Quiz no Agenda Cheia, com as perguntas do nicho** (faltas no mês,
  procedimentos, número de profissionais), já nascendo com a porta de nível 1.
  Sai da lista de pendências e entra no caminho crítico, porque é a porta da
  marca que recebe a energia
- `/diagnostico` como página própria

**Ciclo 2, o perene da ProgrameAi.** É o fluxo de atração e autoridade pedido, e é
trabalho de uma vez só.
- `/como-eu-trabalho`
- As quatro páginas de solução, com o quiz linkando cada diagnóstico à sua página
- `/duvidas` e as páginas de pergunta
- `/projetos` e `/projetos/dorado-da-sorte`
- `/sobre`
- Home reorganizada em triagem
- Revisão do `hasOfferCatalog`, que hoje declara quatro serviços sem URL

**Ciclo 3, a cadência do Agenda Cheia.**
- `src/lib/blog/` e `marcas.ts`, o motor compartilhado
- `/agenda-cheia/blog`, estreando com três ou quatro artigos já prontos
- `BlogPosting` com `publisher` único e o nó `Brand`
- `/blog` da ProgrameAi fica condicional a existir inventário

**Encanamento do Ciclo 3, que não é código de site:**
- Repontar `/publicar-tema` e `/aprovar-post`, agora com argumento de marca, e
  ajustar o formato de conteúdo que elas esperam
- Rodar `/seo` para gerar a estratégia de conteúdo que hoje não existe,
  **começando pelo nicho**, não pela marca institucional
- Perfil de Instagram do Agenda Cheia, se a decisão 1 da §9 for confirmada
- O formato do conteúdo no site precisa aceitar o frontmatter que a skill emite, e
  não o contrário

Nada disso é alcançável antes do Bloco 1 de
[`../CONFIGURACAO.md`](../CONFIGURACAO.md). Enquanto o DNS apontar para o servidor
errado, o deploy publica e ninguém chega.

---

## 8. Decisões tomadas

### Medição: Google Tag Manager carregando GA4

Decidido em 27 de julho de 2026. GTM é contêiner, não medidor: quem mede é o GA4
dentro dele. A razão de passar pelo GTM em vez de plantar o GA4 direto é poder
trocar tag sem redeploy, o que para operação solo é tempo de volta.

Eventos obrigatórios no `dataLayer`, porque são as perguntas que hoje não têm
resposta:

| Evento | O que responde |
|---|---|
| Passo do quiz respondido | Em qual pergunta as pessoas desistem. Fecha a pendência de abandono |
| Quiz concluído, com o `tom` | Quantos chegam como Pronto, Aquecendo ou Latente |
| Clique em WhatsApp, por origem | Qual botão realmente move, e se o nível 3 está canibalizando o 1 |
| E-mail sem WhatsApp | Se a porta de nível 1 está funcionando |

**Contrapartida a tratar:** script de terceiro no cliente e cookie de
rastreamento. A ProgrameAi vende conformidade e LGPD como parte do valor, então
soltar cookie sem avisar é incoerente com o próprio discurso. Um aviso simples
resolve, sem banner de consentimento completo. O ID do contêiner entra como
variável de ambiente e vira item de `../CONFIGURACAO.md`.

### Praça: ficha no Google Meu Negócio, sem SEO local no site

Decidido em 27 de julho de 2026, com o receio do Edson na mesa: transformar
Mossoró em tema estreitaria o posicionamento de uma empresa que atende o Brasil
inteiro, em troca de uma praça pequena.

A decisão separa duas coisas que estavam juntas:

- **Ficha no GMB com base em Mossoró: sim.** Local pack e busca orgânica são
  superfícies separadas, então a ficha adiciona alcance, não troca. O valor dela
  aqui não é local: é confirmação de entidade (o `sameAs` hoje tem só o GitHub, e
  um cliente já chegou por recomendação de IA), é o lugar mais fácil de coletar
  avaliação (a prova social que falta na etapa 4 da jornada) e é o que aparece
  quando alguém digita "ProgrameAi" depois de receber uma indicação, que é a
  etapa 3.
- **Mossoró como tema do site: não.** Sem página local, sem copy de cidade, sem
  `LocalBusiness`.

**Efeito no código:** o `Organization` continua com `areaServed: Brasil` e não
muda de tipo. A única alteração é acrescentar `address` com `addressLocality` e
`addressRegion`, sem logradouro, porque nome, telefone e localidade coincidindo
entre site e ficha é o que faz a confirmação valer. Nenhuma copy muda.

### Conteúdo: blog mensal, e o e-mail sai dele

Decidido em 28/07/2026, substituindo a carta quinzenal da primeira versão deste
documento. A razão está em §6: a esteira de conteúdo já existe em skill e está
órfã, então o blog é o destino que faltava, não um compromisso novo.

- **Dois artigos por mês, um por marca, alternados.** Dia 1 a ProgrameAi, dia 15 o
  Agenda Cheia. Cada marca recebe um por mês, e nunca saem dois na mesma semana.
  As travas e o critério de desempate estão na Regra 4.
- **Uma escrita, quatro canais:** blog, carrossel, redes e e-mail.
- **As postagens não se misturam,** e a separação é estrutural (pasta por marca),
  não convencional (campo no frontmatter).
- **A rota nasce cheia.** Produzir e enviar por e-mail começa já, sem código.
  Cada `/blog` entra quando houver três ou quatro artigos daquela marca prontos,
  e as duas rotas não precisam estrear juntas.

---

## 9. Decisões que ainda dependem do Edson

1. **Onde o carrossel do Agenda Cheia é publicado?** É a pergunta mais urgente das
   três, porque bloqueia a esteira de conteúdo da sub-marca. Existe um Instagram
   só, o da ProgrameAi. Postar carrossel de clínica nele mistura os dois públicos
   exatamente no lugar onde a decisão foi mantê-los separados.

   As opções são abrir um perfil próprio para a sub-marca, aceitar a mistura no
   perfil existente, ou o conteúdo do Agenda Cheia não ter carrossel e circular só
   como artigo mais e-mail.

   **Recomendação: perfil próprio para o Agenda Cheia.** Esta recomendação mudou
   em 28/07/2026, quando a energia recorrente passou a ser do nicho. Enquanto o
   Agenda Cheia era o esforço secundário, não valia construir uma segunda
   audiência do zero. Sendo o principal, vale, e por uma razão que está na própria
   [`../_memoria/estrategia.md`](../_memoria/estrategia.md): o mercado de
   harmonização é hiper conectado e vive no Instagram médico. É o único canal onde
   esse público está em volume, e usar o perfil institucional para alcançá-lo
   misturaria os dois públicos no lugar mais visível que existe.

   Consequência: o perfil da ProgrameAi passa a ser o de cadência baixa, e o do
   Agenda Cheia o de cadência real.

2. **O Agenda Cheia acompanha na captação?** Ele continua com formulário enquanto a
   home tem quiz. A divergência foi de propósito, mas a porta de nível 1 deveria
   valer nas duas.

3. **`/duvidas` também bifurca por marca?** Não precisa ser respondido agora, mas o
   `marcas.ts` deve nascer capaz disso, porque descobrir que precisa depois custa
   reescrever o motor.
