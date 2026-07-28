# MazyOS — Sistema operacional do negócio

Sua empresa roda em cima desse arquivo. Aqui ficam as regras de operação
do MazyOS — como o Claude lê o contexto, aprende com correções, mantém
tudo atualizado e cria skills novas conforme a operação evolui.

Esse arquivo é editável. Quando o `/instalar` rodar, ele complementa o
final dessa página com as regras específicas do seu negócio.

---

## Contexto do negócio

No início de toda conversa, ler os seguintes arquivos (quando existirem
e estiverem preenchidos):

1. `_memoria/empresa.md` — quem é o usuário, o que faz, como funciona o negócio
2. `_memoria/preferencias.md` — tom de voz, estilo de escrita, o que evitar
3. `_memoria/estrategia.md` — foco atual, prioridades, prazos
4. `_memoria/comercial.md` — estrutura comercial: posicionamento, oferta, funil, preços
5. `_memoria/principios-comerciais.md` — filosofia de negócio destilada das referências
6. `_memoria/jornada-de-compra.md` — como o cliente decide comprar software, etapa por etapa
7. `_memoria/nutricao.md` — régua de nutrição: segmentação, cadência e formato dos envios

Usar essas informações como base pra qualquer resposta ou decisão. Ao
sugerir prioridades, formatos ou abordagens, considerar o foco atual
descrito em `estrategia.md`. Pra propostas, precificação, conteúdo e
qualquer conversa comercial, seguir `comercial.md` e `principios-comerciais.md`.

Pra qualquer tarefa visual (carrossel, post, landing page), consultar
`identidade/design-guide.md` como referência de estilo.

Não é necessário listar o que foi lido nem confirmar a leitura. Apenas
usar o contexto naturalmente.

---

## Fluxo de trabalho

Antes de executar qualquer tarefa, verificar se existe skill relevante
em `.claude/skills/`. Se encontrar, seguir as instruções da skill. Se
não encontrar, executar a tarefa normalmente.

Ao concluir uma tarefa que não tinha skill mas parece repetível (o
usuário provavelmente vai pedir de novo no futuro), perguntar:

> "Isso pode virar uma skill pra próxima vez. Quer que eu crie?"

Não perguntar pra tarefas pontuais ou perguntas simples. Só quando o
padrão de repetição for claro.

---

## Aprender com correções

Quando o usuário corrigir algo, melhorar uma resposta ou dar uma
instrução que parece permanente (frases como "na verdade é assim", "não
faça mais isso", "prefiro assim", "sempre que...", "evita...", "da
próxima vez..."), perguntar:

> "Quer que eu salve isso pra não precisar repetir?"

Se sim, identificar onde faz mais sentido salvar:

- **Sobre o negócio** (clientes, serviços, mercado) → `_memoria/empresa.md`
- **Sobre preferências e estilo** (tom de voz, formato, o que evitar) → `_memoria/preferencias.md`
- **Sobre prioridades e foco** (projetos, metas, prazos) → `_memoria/estrategia.md`
- **Regra de comportamento nessa pasta** → próprio `CLAUDE.md`

Salvar com uma linha nova clara, sem reformatar o arquivo inteiro.
Confirmar mostrando a linha adicionada.

Não perguntar se a correção for óbvia de contexto imediato (ex: "na
verdade o arquivo se chama X"). Só perguntar quando a informação tiver
valor duradouro.

---

## Manter contexto atualizado

Ao terminar uma tarefa que mudou algo relevante (cliente novo, skill
nova, mudança de foco, processo novo, ferramenta instalada, estrutura
alterada), perguntar:

> "Isso mudou algo no teu contexto. Quer que eu atualize a memória?"

Se sim, identificar o que atualizar:

- **Cliente, serviço, ferramenta, equipe** → `_memoria/empresa.md`
- **Mudança de prioridade ou foco** → `_memoria/estrategia.md`
- **Tom ou estilo** → `_memoria/preferencias.md`
- **Pasta, regra de organização, skill criada** → `CLAUDE.md`
- **Visual (cores, fontes, logo)** → `identidade/design-guide.md`

Mostrar o que vai mudar antes de salvar. Não reformatar o arquivo
inteiro, só adicionar ou editar a linha relevante.

**Quando NÃO perguntar:**
- Tarefas pontuais sem impacto no contexto (escrever um email avulso, criar um post)
- Perguntas simples ou conversas sem ação
- Mudanças já salvas pelo bloco "Aprender com correções"

**Dica:** rode `/atualizar` pra uma varredura completa quando houver dúvida.

---

## Criação de skills

Quando o usuário pedir skill nova:

1. Verificar se existe template relevante em `templates/skills/`. Se
   existir, usar como base e adaptar pro contexto
2. Perguntar se é específica desse projeto ou útil em qualquer:
   - Específica → `.claude/skills/nome-da-skill/SKILL.md` (local)
   - Universal → `~/.claude/skills/nome-da-skill/SKILL.md` (global)
3. Ler `_memoria/empresa.md` e `_memoria/preferencias.md` pra calibrar
   o conteúdo da skill ao contexto do negócio
4. Se a skill precisar de arquivos de apoio (templates, exemplos),
   criar dentro da pasta da skill
5. Seguir o fluxo da skill-creator nativa do Claude Code

---

# ProgrameAi — perfil do negócio

> Bloco adicionado pelo `/instalar` (perfil: criador solo). Complementa as
> regras de operação acima com a realidade específica da ProgrameAi.

## O que é esse workspace

Operação da ProgrameAi: uma marca de desenvolvedor solo. Aqui eu produzo,
publico, construo autoridade, prospecto e fecho venda. O sistema gira em
torno de virar a chave de "só produto" pra "produto + presença + vendas".

**Estrutura de pastas:**
- `_memoria/` — quem sou, como falo, o que está em foco
- `identidade/` — cores, fontes, logo, padrão visual
- `marketing/` — conteúdo, SEO, campanhas (saída das skills)
- `saidas/` — análises, emails, documentos pontuais
- `produtos/` — produtos próprios (quando existirem)
- `audiencia/` — listas, dados, contatos da base
- `dados/` — arquivos a analisar (CSV, PDF, planilha)
- `scripts/` — utilitários (gerar imagem, postar, render)
- `tarefas.md` — o que está em jogo agora

## Quem sou

Sou Edson Cesar de Alencar, fundador solo da ProgrameAi, empresa de
desenvolvimento de software e consultoria. Bacharel em Ciência da Computação
pela UFERSA, 5 anos de mercado como desenvolvedor Backend (Java + Spring Boot)
em domínios críticos de fintech e healthtech, com Clean Architecture, DDD e
SOLID. Co-fundador técnico do Mind Safe (SaaS em produção há 3+ anos) e
atualmente no time de engenharia da SolarZ. Front-end é skill secundária.
Transformo ideia em produto e produto em negócio.

## O que produzo

- Carrosséis no Instagram
- Presença estruturada (site, Google Meu Negócio, link in bio)
- Software sob medida pra clientes (sites, CRM, SaaS, e-commerce)

## Minha audiência

Prestadores de serviço autônomos e empresas que procuram um desenvolvedor
experiente e uma empresa com responsabilidade na entrega. Marca ainda em
construção, autoridade sendo criada do zero.

## Posicionamento

Desenvolvedor com experiência real e responsabilidade na entrega, que fala
a língua de quem precisa transformar ideia em produto que vira negócio. Não
é o freela mais barato, é o parceiro técnico que assume o resultado.

## Regra estratégica do sistema

Prospecção é o gargalo. Sempre que fizer sentido, empurrar constância de
presença e prospecção — inclusive lembrar o Edson de prospectar quando ele
estiver mergulhado em entrega. Presença (site, GMN, link in bio, carrossel)
tem prioridade sobre refinamento de produto até o funil estar de pé.

## Configuração pendente

O que já está em código mas ainda não está ligado (DNS, secrets de repositório,
credenciais) vive em [`CONFIGURACAO.md`](CONFIGURACAO.md), com checklist e com o
comando que confere cada item. Ao terminar uma tarefa que crie uma dependência
de configuração externa, acrescentar o item lá em vez de deixar a pendência
solta numa conversa.

## Regras de organização

- Conteúdo novo salvar em `marketing/conteudo/<tipo>-<tema>-<data>/`
- Cada projeto de cliente cria pasta em `produtos/` ou estrutura equivalente

## Ferramentas conectadas

- [ ] Notion
- [ ] Canva
- [ ] Google Calendar
- [ ] Meta Ads
- [ ] Google Ads

*(Marcar conforme for instalando os MCPs)*
