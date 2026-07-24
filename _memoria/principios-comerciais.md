# Princípios comerciais da ProgrameAi

> Filosofia de negócio destilada das referências de inspiração, pesquisadas em
> fontes verificadas e aplicadas ao caso da ProgrameAi (dev backend solo, saindo
> do emprego aos poucos, serviço produtizado + recorrência, cliente autônomo/micro).
> Complementa [`comercial.md`](comercial.md). As citações estão no original em inglês
> de propósito, pra não perder fidelidade.

---

## Como usar este arquivo

Cada pilar abaixo é uma lente. Nenhum deles isolado resolve o negócio, mas juntos
formam a espinha dorsal da ProgrameAi: **ficar pequeno e lucrativo de propósito
(Jarvis), vender expertise em vez de horas (Enns), empacotar o serviço como produto
(Casel/Armstrong), construir menos e com calma (37signals) e usar o serviço de hoje
como trampolim pro produto de amanhã (Walling/Tringas).**

---

## Pilar 1 — Company of One (Paul Jarvis): melhor, não maior

**Tese:** questionar o crescimento como default. O sucesso não deveria gerar
crescimento descontrolado, mas liberdade. Um "company of one" gera receita além da
troca direta de tempo por dinheiro (por isso freelancer puro ainda não é um).

**Os quatro traços a proteger:** resiliência (não depender de um só cliente),
autonomia (que vem da maestria técnica), velocidade (ser pequeno é ágil),
simplicidade (mais é fácil, não é inteligente).

**Regras práticas pra ProgrameAi:**
1. Filtro pra toda decisão: *"Will this make things better, or just bigger?"* Se o projeto aumenta faturamento mas mata autonomia, recuse ou reprecifique.
2. Nunca deixar um cliente passar de ~1/3 da receita. O salário do SolarZ é hoje uma "receita concentrada" a substituir por várias fontes pequenas, não por um cliente grande.
3. Produtizar antes de escalar horas (é o que separa freelancer de company of one).
4. Definir o número de "enough" (piso pra sair do emprego, teto onde mais cliente só rouba liberdade) **antes** de sair.
5. Mirar MVPr (Minimum Viable Profit): o marco não é "pronto/bonito", é "já deu lucro com cliente real". Começar com um cliente, depois outro.
6. Maestria técnica É autonomia: proteger tempo de estudo como atividade de negócio.

> "Small can be a long-term plan, not just a stepping-stone." · "To achieve autonomy as a company of one, you have to be a master at your core skill set." · "Build your business around your life, not the other way around."

---

## Pilar 2 — Win Without Pitching (Blair Enns): expertise é o único diferencial

**Tese:** o modelo de "pitch" grátis (proposta longa, trabalho especulativo) entrega
o poder ao cliente e te transforma em fornecedor intercambiável, onde só sobra o
preço pra comparar. A virada é reduzir seus substitutos virando especialista.

**Regras práticas pra ProgrameAi:**
1. Especializar. Ser "o dev que faz de tudo" é o que te joga na guerra de preço. Escolher um nicho e virar o especialista dele.
2. Diagnosticar antes de prescrever: agir como médico, não como balconista. Na primeira conversa, perguntar sobre a dor de negócio e o que ela custa, não sair estimando arquitetura.
3. Qualificar antes de propor e **moderar o entusiasmo** (mostrar mais empolgação que o cliente entrega o poder a ele). Dizer não com respeito dá credibilidade ao sim.
4. Cobrar por valor/resultado, nunca por hora (hora pune a eficiência do especialista).
5. Apresentar **três opções ancoradas alto**: um "completo" no topo (âncora), um piso enxuto e um meio atraente. Muda a pergunta de "contrato ou não?" pra "qual opção?".
6. Nunca fazer trabalho especulativo. O pensamento é o produto. Análise/protótipo antes do contrato é serviço pago.
7. Falar de dinheiro cedo, sem constrangimento.
8. A proposta fecha, não vende: fechar o acordo na conversa, usar proposta curta (idealmente 1 página) só pra formalizar.

> "Expertise is the only valid basis for differentiating ourselves from the competition. Not personality. Not process. Not price." · "Presenting is a tool of swaying, while conversing is a tool of weighing." · "We do not begin to solve our clients' problems before we are engaged." · "We will seek respect above money."

**As Quatro Conversas** (substituem pitch/proposta): Probatória (constrói credibilidade antes do contato, via conteúdo, é o que a ProgrameAi publica), Qualificação (avalia encaixe mútuo), Valor (descobre o impacto econômico e ancora o preço no resultado), Fechamento (apresenta opções e facilita a decisão).

---

## Pilar 3 — Serviços Produtizados (Brian Casel / Eisha Armstrong): serviço vira produto de prateleira

**Tese:** pegar o que hoje é feito sob medida a cada cliente e transformar numa oferta
padronizada, com escopo e preço definidos de antemão, vendida como produto. Mata o
orçamento infinito, o scope creep, a receita imprevisível e a troca de tempo por dinheiro.

**Regras práticas pra ProgrameAi:**
1. Escolher um nicho cujos requisitos são "very standardized" (Casel), onde 80% do backend se repete entre clientes. Testar com a frase única: descreve serviço + público numa frase? Já pagam por isso? Consigo alcançá-los?
2. Vender pacote de prateleira, não horas. Escopo, preço, entregável e processo definidos antes de procurar cliente. Isso elimina o discovery a cada lead.
3. Dizer não fora do escopo, por escrito. Pedido fringe entra como add-on pago ou não entra. É o que blinda contra scope creep, a maior ameaça ao solo.
4. Setup fixo + assinatura mensal, com a recorrência como jogo principal (software entregue precisa de manutenção, hospedagem, evolução, monitoramento). A MRR é o que substitui o salário.
5. Montar 3 tiers e engordar o do meio (a maioria escolhe o do meio, evitando o mais barato e o mais caro).
6. Padronizar antes de crescer: Standardize (uma stack, uma metodologia) → Streamline (templates, automação) → Document (SOPs). Como dev, transformar repetição em boilerplate, scaffolding e automação de deploy.
7. Documentar a entrega como produto: onboarding automatizado pós-venda, fila de pedidos com definição de "pronto", checklist de QA, canal e frequência de comunicação definidos.
8. Validar com ~5 conversas antes de construir o "produto". Produtização é projeto sério, não hobby de fim de semana.

> Regra de automação vs. contratação (Casel): *"If the task requires judgment, hire. If it's repetitive and rule-based, automate it first."* — pro solo: automatizar o rotineiro antes de pensar em botar gente.

---

## Pilar 4 — 37signals (Jason Fried / DHH): construa menos, com calma

**Tese:** o oposto do manual de startup. Construir um negócio pequeno, lucrativo desde
cedo e independente. Bootstrapping em vez de captação, ser pequeno como vantagem
permanente, realidade acima de planejamento.

**Regras práticas pra ProgrameAi:**
1. Não pedir demissão de vez: a saída gradual **é** o bootstrapping na prática. O emprego é o "investidor" sem custo de equity. Sair quando a recorrência cobrir o essencial.
2. Produtizar cortando escopo, não inflando: cada pacote é "metade de um produto, não pela metade". Prazo e preço fixos, escopo enxuto. Fixar o tempo, flexionar o escopo.
3. Cobrar desde o primeiro cliente e mirar lucro, não volume. Nada de "de graça pro portfólio".
4. Construir produto resolvendo a própria coça ou a de um cliente que já paga (*scratch your own itch*: o Basecamp nasceu da dor interna do próprio 37signals). Automatizar a própria entrega vira o produto recorrente que se vende.
5. Fazer do trabalho o próprio marketing: ensinar em público (*out-teach your competition*, *emulate chefs*), dar amostra grátis útil (*emulate drug dealers*). Substitui mídia paga.
6. Dizer "não" por padrão a cliente, feature e projeto fora do foco. Todo "sim" é dívida de manutenção paga pra sempre.
7. Trabalhar em ciclos curtos (4 a 6 semanas), não em planos anuais. *"Planning is guessing."*
8. Proteger blocos de foco e definir "suficiente": saindo do emprego aos poucos, o risco de burnout é duplo. Horário-teto, assíncrono com clientes por default, bug de cliente não é emergência que rouba a noite.

> "Build half a product, not a half-assed product." · "If you can't fit everything in within the time and budget, don't expand the time and budget. Instead, pull back the scope." · "Workaholics aren't heroes. They just use the day up." · "If it's never enough, then it'll always be crazy at work."

---

## Pilar 5 — Indie / Bootstrapped (Rob Walling / Tyler Tringas / Courtland Allen): serviço como trampolim pro produto

**Tese:** empreendedorismo indie é lucratividade e independência acima de escala
financiada. O objetivo número um é não desistir.

**O stairstep approach (Walling):**
- Degrau 1: um produto/serviço simples, um canal de aquisição só (dominar um antes de abrir outro).
- Degrau 2: repetir até a receita substituir o salário e "comprar de volta seu tempo".
- Degrau 3: só então construir SaaS recorrente (a rampa de receita do SaaS é longa demais pra ser o primeiro passo).

**Regras práticas pra ProgrameAi:**
1. Tratar os serviços produtizados de hoje como Degrau 1-2, não como fim. A recorrência é o que garante os "10 anos" de sobrevivência que o produto futuro precisa.
2. Deixar a consultoria escolher o produto: anotar toda dor que clientes pedem mais de uma vez e que já custa dinheiro. O 2º ou 3º pedido repetido é o sinal de produtizar (padrão Storemapper). É P&D pago pelo cliente.
3. Mercado antes de código: achar quem paga antes de construir o SaaS. *"Don't tell me your idea, tell me what problem it solves."*
4. Escolher vertical estreito onde já se tem domínio. Candidatos naturais do Edson: **psicólogos (via Mind Safe)** e **finanças pessoais/IA (via FinCat)**, onde já existe a "practical prowess" e acesso ao nicho. 100% de um nicho de 5.000 > 10% de um mercado de 50.000. Preço de nicho é mais alto do que se imagina.
5. Um canal de marketing por vez, com payback do CAC em ≤ 6 meses. Pra nicho vertical, geralmente SEO de dor específica + integrações/parcerias com plataformas que o nicho já usa.
6. Construir em público, mas mirar o mercado, não a plateia de makers. Teste de canal: "meu cliente-alvo está nesta sala?" (Twitter/LinkedIn de devs não vende pra psicólogo).

> "Bootstrappers don't run out of money, they run out of motivation." (Walling) · "Your whole goal is to not quit." (Courtland Allen) · "Don't tell me your idea, tell me what problem it solves." (Walling)

---

## Síntese: os fios que se cruzam

As cinco fontes, apesar de origens diferentes, convergem em cinco pontos. Onde há
consenso, há convicção pra agir:

1. **Especialização e nicho.** Enns (expertise é o único diferencial), Casel (nicho de requisitos padronizados), Walling (100% de um nicho pequeno). Consenso total: **a ProgrameAi precisa nichar.** "Dev que faz de tudo" perde pra todos os cinco.
2. **Produto/pacote acima de horas.** Jarvis (receita além de tempo por dinheiro), Casel (pacote fechado), Enns (preço por valor). Nunca vender hora.
3. **Recorrência como motor.** Casel (setup + assinatura), Walling (SaaS no topo da escada), Jarvis (sistemas que escalam receita sem escalar equipe). A MRR é a espinha da transição.
4. **Pequeno e calmo de propósito.** Jarvis e 37signals são explícitos: pequeno não é fase, é estratégia. Lucro e liberdade acima de escala.
5. **Serviço de hoje financia e informa o produto de amanhã.** 37signals (scratch your own itch), Walling (stairstep), Tringas (consultoria vira produto). O caminho ProgrameAi → SaaS já está desenhado, e o Edson já tem dois nichos com domínio.

---

## As regras de ouro da ProgrameAi (o que fazer na prática)

1. **Nicha.** Escolher um recorte estreito de cliente onde o backend se repete e a dor já custa dinheiro. Parar de se vender como generalista.
2. **Empacota.** Ofertas de prateleira com escopo e preço fixos, nunca hora. Três tiers, engorda o do meio.
3. **Recorre.** Todo projeto entregue emenda um plano mensal. A MRR é o que substitui o salário e permite sair do SolarZ com segurança.
4. **Diagnostica, não pecha.** Conversa comercial de médico: pergunta a dor, ancora no valor, apresenta 3 opções, fecha na conversa e formaliza em 1 página. Sem trabalho grátis.
5. **Ensina em público.** Conteúdo (carrossel, SEO) é a "conversa probatória" que constrói autoridade antes do contato e resolve o gargalo de prospecção.
6. **Corta escopo, mantém a calma.** Prazo fixo, escopo flexível, "não" por padrão, blocos de foco protegidos. Sem burnout na transição.
7. **Define o "enough".** Piso de MRR pra sair do emprego e teto onde mais cliente só rouba liberdade. Escritos, antes de decidir.
8. **Escuta o repetido.** Toda dor que dois ou três clientes pedem é candidata a produtizar. Psicólogos e finanças/IA são os candidatos a SaaS futuro.
