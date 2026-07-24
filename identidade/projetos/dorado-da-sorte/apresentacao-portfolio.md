# Dorado da Sorte — material para o portfólio

> **Para:** equipe de marketing
> **De:** Edson Alencar (desenvolvimento)
> **Objetivo:** publicar o projeto na lista de projetos entregues no site da software house.
> **Data deste material:** julho de 2026

Este documento traz tudo pronto para montar a página/card do projeto: ficha técnica, textos em
tamanhos diferentes (card, página, redes), lista de prints sugeridos, tags e um checklist do que
**não** pode ser publicado.

---

## 1. Ficha técnica

| Campo | Conteúdo |
|---|---|
| **Nome do projeto** | Dorado da Sorte |
| **Categoria** | Sistema web sob medida · Plataforma de gestão |
| **Segmento do cliente** | Sorteios e promoções comerciais |
| **Tipo de entrega** | Desenvolvimento, implantação e ativação em produção, com cessão de código-fonte |
| **Escopo** | Plataforma web completa (painel administrativo + área pública de validação + geração de PDF para gráfica) |
| **Período de desenvolvimento** | Julho de 2026 |
| **Status** | Entregue e em produção |
| **Endereço público** | doradodasorte.com.br |
| **Modelo de trabalho** | Projeto fechado, entrega única, com 30 dias de operação assistida e 90 dias de garantia |

**Assinatura do case:** ProgrameAi. Toda entrega desse workspace é assinada como ProgrameAi.

**A confirmar comigo antes de publicar:** se o nome do cliente pode ser citado. Ver §9.

---

## 2. Resumo em uma linha (para o card da listagem)

> Plataforma web que gera, imprime e valida bilhetes de sorteio — com unicidade garantida no banco
> de dados, código antifraude por bilhete e verificação pública por QR Code.

**Variação mais curta (até 90 caracteres):**

> Geração, impressão e validação antifraude de bilhetes de sorteio.

---

## 3. Resumo em um parágrafo (abertura da página do case)

> O Dorado da Sorte é a plataforma que sustenta uma operação de sorteios diários: cria a campanha,
> gera a tiragem inteira de bilhetes com números garantidamente únicos, exporta o PDF pronto para a
> gráfica e permite que qualquer comprador confira a autenticidade do seu bilhete pelo QR Code
> impresso no cartão. O princípio que organiza o sistema é simples e resolve o maior risco do
> negócio: **o bilhete que vale é o registro digital; o cartão de papel é apenas a fotografia dele.**
> Cartão perdido se reimprime sem risco; cartão forjado simplesmente não valida.

---

## 4. O desafio (contexto para a página do case)

Uma operação que sorteia todos os dias vive de confiança. Nesse ritmo, três falhas custam mais
que o sistema inteiro:

- **Número repetido** — dois bilhetes com o mesmo número da sorte significam dois ganhadores para
  um prêmio e uma crise pública de credibilidade.
- **Bilhete forjado** — sem um registro digital soberano para conferir, a palavra do operador vale
  o mesmo que a do fraudador na hora da premiação.
- **Um dia sem operar** — o sorteio é diário; qualquer falha na geração ou na impressão dos cartões
  significa uma campanha inteira que não vai para a rua.

O sistema foi desenhado para que nenhum desses cenários dependa de conferência humana.

---

## 5. A solução — o que foi entregue

**Módulos principais**

- **Painel administrativo** — criação e ciclo de vida das campanhas, contadores de bilhetes
  gerados, vendidos e disponíveis, e registro de venda/cancelamento.
- **Motor de geração de bilhetes** — gera a tiragem completa da campanha (padrão de 10.000
  bilhetes) em lote, com dois modos de sorteio configuráveis: um número que concorre em todas as
  extrações, ou um número distinto por extração.
- **Códigos de segurança antifraude** — cada bilhete recebe um código único com sufixo aleatório
  criptográfico, impossível de deduzir a partir do número impresso no cartão.
- **Arte e impressão para a gráfica** — o sistema monta a arte final do cartão (número, código,
  QR Code e canhoto destacável) e exporta um único PDF A4 com 10 bilhetes por folha, com guias de
  corte, pronto para a gráfica. Cada emissão e reimpressão fica registrada.
- **Validação pública** — página aberta, sem login: o comprador digita o código ou aponta a câmera
  para o QR Code e vê na hora a autenticidade, o status e o resultado do seu bilhete.
- **Apuração do sorteio** — o administrador registra os números sorteados e o sistema marca
  automaticamente os bilhetes premiados, apontando também as extrações que ficaram sem ganhador.
- **Prêmio acumulado** — quando ninguém ganha, o prêmio sobe automaticamente segundo as regras
  configuradas pelo cliente; quando sai, volta ao valor base. Todo ajuste manual do valor fica
  auditado.
- **Aviso automático ao ganhador por WhatsApp** — assim que o resultado é registrado, o vencedor
  recebe a mensagem com número, prêmio e código de segurança. O envio é durável: reenvia em caso de
  falha e acompanha a confirmação de entrega e leitura.
- **Controle de acesso por papéis** — o cliente cria os próprios papéis e escolhe permissão por
  permissão o que cada equipe pode fazer (gerar campanha, finalizar sorteio, imprimir, gerenciar
  colaboradores). Colaboradores entram por link de convite e definem a própria senha.
- **Painel bilíngue** — interface em português e espanhol, com tema claro e escuro, por colaborador.
- **Auditoria** — quem gerou cada bilhete, quando, e cada reimpressão de cartão.

---

## 6. Diferenciais técnicos (traduzidos para linguagem de negócio)

Use estes pontos quando a página do case tiver uma seção de "por que é bem-feito". Cada item é
verdadeiro e verificável — não é retórica de vitrine.

| O que fizemos | Por que importa para o cliente |
|---|---|
| Unicidade dos números garantida por *constraint* de banco de dados, não por lógica de aplicação | Número duplicado é impossível por construção — não depende de o código estar certo nem de alguém conferir |
| Geração em lote dentro de transação com travamento da campanha | Dois operadores gerando ao mesmo tempo não produzem duplicatas (cenário testado com lotes simultâneos) |
| Código de segurança com sufixo aleatório criptográfico | Ninguém consegue "validar" ou forjar um bilhete que não comprou a partir do número visível |
| Arte do cartão renderizada em HTML/CSS e convertida em PDF pelo próprio sistema | Trocar preço, prêmio, data ou cor é configuração no painel — não precisa de designer nem de nova arte a cada campanha |
| Aviso ao ganhador com fila durável, reenvio automático e confirmação de entrega | A mensagem chega mesmo se o WhatsApp cair no momento do sorteio; a operação sabe se foi entregue e lida |
| Permissões granulares com papéis criados pelo próprio cliente | A operação cresce e muda de organograma sem precisar de nós |
| Deploy automatizado (a cada publicação, a versão nova sobe sozinha com as migrações do banco) | Correção e melhoria entram em produção em minutos, sem janela de manutenção manual |
| Proteção contra tentativa em massa nos endpoints públicos e política de segurança de conteúdo por requisição | O painel e a validação pública resistem a tentativa de força bruta e a injeção de scripts |
| Retenção automática de campanhas antigas | O banco não cresce indefinidamente em uma operação que roda todos os dias |

---

## 7. Números do projeto

**Podem ser publicados (nossos, verificáveis):**

- ~15.000 linhas de código de aplicação (TypeScript/React)
- 162 entregas versionadas ao longo do desenvolvimento
- 11 telas/rotas entregues, entre painel, área pública e saídas de impressão
- Ciclo do projeto: da primeira linha de código à entrega funcional em **uma semana**
- Capacidade da tiragem: **10.000 bilhetes por campanha**, gerados em lote em uma única operação
- Testes automatizados de ponta a ponta cobrindo o fluxo crítico: login → campanha → geração →
  validação → PDF → geração concorrente

**Precisam de autorização do cliente antes de virar número público:**

- Volume diário de bilhetes, faturamento da operação e valores de contrato. **São dados do
  cliente, estimados no briefing comercial — não publicar sem autorização por escrito.** Se
  quiserem impacto sem expor o cliente, use a formulação: *"operação com sorteio diário e tiragem de
  até 10 mil bilhetes por campanha"*.

---

## 8. Stack (para a seção de tecnologias)

**Rótulos curtos para chips/badges:** Next.js · React · TypeScript · PostgreSQL · Prisma ·
Tailwind CSS · shadcn/ui · Playwright · Docker · CI/CD · WhatsApp API

**Descrição, se a página tiver espaço para uma linha por item:**

- **Next.js 16 + React 19 + TypeScript** — aplicação web, painel e API na mesma base
- **PostgreSQL + Prisma** — banco relacional; é ele que garante a unicidade dos bilhetes
- **Tailwind CSS v4 + shadcn/ui** — interface do painel
- **Playwright** — geração do PDF da gráfica a partir da arte em HTML/CSS
- **Docker + GitHub Actions + Traefik** — publicação automatizada em servidor próprio, com HTTPS
- **WAHA (WhatsApp)** — camada de mensagens, trocável por outro provedor sem mexer no sistema

---

## 9. Uso da marca e do nome do cliente — resolver antes de publicar

1. **Autorização do cliente.** O contrato não prevê cláusula de uso do case para divulgação.
   Antes de publicar, é preciso um **ok por escrito** (e-mail ou WhatsApp já basta) autorizando citar
   a marca *Dorado da Sorte*, usar o logotipo e mostrar prints do sistema.
2. **Nome do contratante é pessoa física.** Publique **apenas a marca "Dorado da Sorte"** — nunca o
   nome civil, CPF, endereço ou e-mail do cliente.
3. **Depoimento.** Vale pedir 2–3 frases no mesmo e-mail da autorização. Sugestão de pergunta:
   *"O que mudou na operação depois que os bilhetes passaram a sair do sistema?"*

---

## 10. Prints sugeridos (e o cuidado com dados)

Ordem de impacto para a página do case:

1. **Arte do cartão** (a peça mais bonita do projeto — preto e dourado, com QR Code e canhoto)
2. **Folha de impressão A4** com os 10 bilhetes por página e as guias de corte
3. **Página pública de validação** de um bilhete premiado
4. **Painel da campanha** com os contadores
5. **Tela de papéis e permissões** (mostra profundidade sem expor dados)

**Regras para os prints:**

- Capturar de uma **campanha de demonstração**, nunca de dados reais de operação.
- Nenhum print pode conter nome ou telefone de comprador, e-mail de colaborador ou código de
  segurança de bilhete real.
- Me peça os prints em vez de gerar por conta própria — o sistema tem script para capturar a arte
  do cartão em alta resolução, e eu monto tudo com dados fictícios.
- Logotipos disponíveis no projeto: `public/dorado_da_sorte_logo.png` e
  `public/dorado_da_sorte_logo_cavalos.webp` (uso condicionado à autorização do §9).

---

## 11. Tags, categorias e SEO

**Tags/filtros do portfólio:** Sistema sob medida · Plataforma web · Antifraude ·
Automação de processos · Geração de documentos (PDF) · Integração WhatsApp · Sorteios

**Palavras-chave:** sistema de rifa, sistema de sorteio, validação de bilhete por QR Code,
geração de bilhetes em lote, impressão de cartões de rifa, sistema antifraude para sorteios

**Meta description (155 caracteres):**

> Plataforma sob medida para sorteios diários: gera bilhetes com número único, imprime cartões para
> a gráfica e valida a autenticidade por QR Code.

---

## 12. Textos prontos para os canais

**Card da listagem de projetos (2 linhas)**

> **Dorado da Sorte** — Sorteios
> Plataforma que gera, imprime e valida bilhetes de sorteio: número único garantido no banco de
> dados, código antifraude por bilhete e verificação pública por QR Code.

**LinkedIn (post)**

> **Quando o papel não pode ser a fonte da verdade**
>
> Numa operação que sorteia todos os dias, dois bilhetes com o mesmo número não são um bug: são dois
> ganhadores para um único prêmio e uma crise de confiança pública.
>
> Foi esse o problema que resolvemos no Dorado da Sorte. O sistema inverte a lógica da rifa
> tradicional: o bilhete que vale é o registro digital, e o cartão impresso é apenas a fotografia
> dele. Cartão perdido se reimprime sem risco. Cartão forjado não valida.
>
> Na prática, entregamos: geração em lote de até 10 mil bilhetes com unicidade garantida pelo próprio
> banco de dados, código de segurança impossível de deduzir a partir do número impresso, PDF pronto
> para a gráfica gerado pelo sistema, validação pública por QR Code e aviso automático ao ganhador
> por WhatsApp com confirmação de entrega.
>
> Da primeira linha de código à entrega em produção: uma semana.
>
> #desenvolvimentodesoftware #nextjs #postgresql #sobmedida

**Instagram (legenda curta)**

> O bilhete que vale é o digital. O papel é só a fotografia dele. 🎟️
> Foi assim que resolvemos o risco de fraude e de número repetido numa operação de sorteio diário —
> com validação pública por QR Code e PDF pronto para a gráfica saindo do próprio sistema.
> Projeto entregue: Dorado da Sorte. ✨

---

## 13. Checklist antes de publicar

- [ ] Autorização por escrito do cliente para citar a marca e usar prints
- [ ] Depoimento solicitado (opcional, mas vale a tentativa)
- [ ] Prints gerados a partir de campanha de demonstração, sem dado pessoal
- [ ] Nome civil, CPF, endereço e contato do cliente **fora** do material
- [ ] Valores de contrato, mensalidade e faturamento da operação **fora** do material
- [ ] Assinatura da empresa no case confirmada comigo
- [ ] Revisão técnica final comigo antes de subir

---

## 14. O que não pode ser publicado — resumo

1. Valores do contrato, das parcelas e da mensalidade de hospedagem.
2. Faturamento, volume diário e qualquer número financeiro da operação do cliente.
3. Nome civil, CPF, endereço, e-mail e telefone do contratante e dos colaboradores.
4. Dados de compradores reais (nome, telefone) e códigos de segurança de bilhetes válidos.
5. Endereços internos, credenciais, variáveis de ambiente ou detalhes do servidor.
6. Afirmações sobre conformidade legal de sorteios: a regularização junto aos órgãos competentes é
   responsabilidade do cliente, e o material não deve sugerir que a plataforma cuida disso.
