# Estrutura comercial da ProgrameAi

> Modelo comercial do negócio. As skills de proposta, precificação e carrossel
> leem esse arquivo pra manter oferta, posicionamento e discurso alinhados.
> Definido com base em: dedicação em transição (SolarZ hoje, ProgrameAi virando
> principal), receita mista (projeto + recorrência).

## Nicho

**Clínicas de medicina estética e harmonização** (médicos que fazem botox,
preenchimento, harmonização facial e glútea, dermatologia estética). Ver a
justificativa completa em [`estrategia.md`](estrategia.md). Oferta detalhada e
precificada em [`oferta-clinica-estetica.md`](oferta-clinica-estetica.md).

## Decisão de rota

O superpoder do fundador é engenharia backend com forte experiência em healthtech
(agendamento e prontuário no Mind Safe, LGPD com dado sensível de saúde). A clínica
de estética médica precisa exatamente disso: agendamento, ficha de anamnese/evolução,
termo de consentimento, galeria antes/depois segura, tudo em conformidade com CFM e
LGPD. O diferencial não é dito, é entregue: enquanto o freela sumido entrega algo
frágil e o web designer pode causar multa no conselho, a ProgrameAi entrega presença
e sistema que funcionam, protegem o dado do paciente e não abandonam a médica.

## Posicionamento

A ProgrameAi cuida da presença digital e do sistema da clínica de estética médica,
com tecnologia séria que protege o dado do paciente, respeita as regras do CFM e não
some depois de entregue. Não é o mais barato, é o que a médica confia a reputação dela.

## Escada de valor

| Degrau | Oferta | Função |
|---|---|---|
| Isca | Diagnóstico digital grátis (15 min) | Gera conversa, qualifica, aquece |
| Entrada | Pacote Presença: site + Google Meu Negócio + link in bio | Ticket baixo, decisão rápida, primeira venda |
| Core | Sistema sob medida: agendamento, CRM simples, catálogo, automação WhatsApp | Ticket principal |
| Recorrência | Plano mensal: hospedagem, manutenção, evoluções, suporte | Motor de receita previsível |
| Topo (futuro) | MVP pra startup / SaaS vertical próprio | Ticket alto, onde o backend brilha |

Lógica do misto: fecha o projeto (Core) e no encerramento emenda o plano mensal
(Recorrência). Todo projeto entregue vira mensalidade. Em ~12 meses a base
recorrente começa a substituir o salário do SolarZ, tornando a transição segura.

## Produtização (pacotes fechados, não orçamento caso a caso)

Preço fixo por pacote, nunca por hora (por hora, ser rápido e bom vira punição).
Valores ilustrativos pra validar com o mercado local:

- Presença Digital: escopo fixo, entrega ~1 semana. Ex: R$ 1.500 a R$ 3.000.
- Sistema Essencial: 1 automação ou módulo (ex: agendamento + lembrete WhatsApp). Ex: R$ 4.000 a R$ 8.000.
- Sistema Completo: CRM/operação sob medida. Ex: R$ 10.000+.
- Plano Mensal: 3 faixas (Básico, Médio, Pro). Ex: R$ 200 / R$ 500 / R$ 1.000 por mês.

## Funil comercial

Presença (Instagram + Google Meu Negócio) → Captura (link in bio + formulário no
site) → Conversa (WhatsApp + call de 15 min de diagnóstico) → Fechamento
(proposta via template) → Pós (onboarding + upsell recorrência).

Como o cliente decide em cada etapa desse funil está em [`jornada-de-compra.md`](jornada-de-compra.md),
e o que acontece com quem entra sem estar pronto pra comprar está em [`nutricao.md`](nutricao.md).

- Inbound (escala com o tempo): carrossel no Instagram + Google Meu Negócio. Conteúdo que educa o micro dono de negócio.
- Outbound (venda rápida): prospecção ativa de autônomos locais (Mossoró e região). Vira skill via `/mapear-rotinas`.

## Modelo de entrega (solo, tempo curto)

Reuso é o segredo pra caber nas horas livres. Um boilerplate único (Spring Boot +
Next + Docker + CI/CD que o Edson já domina) e cada projeto parte dele.
Produtização no comercial equivale a padronização na entrega.

## Princípios de referência

Os ensinamentos destilados das fontes de inspiração estão em
[`_memoria/principios-comerciais.md`](principios-comerciais.md).
