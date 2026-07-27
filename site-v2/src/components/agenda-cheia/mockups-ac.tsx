import { BadgeCheck, Check, ChevronLeft, MoreVertical } from "lucide-react";

/*
  Mockups do Agenda Cheia, montados só com div, sem uma única imagem. Mesma
  técnica de ../mockups.tsx, outra paleta: aqui é o escuro com champagne da
  sub-marca, não o branco com teal da ProgrameAi.

  Vale a mesma tipografia reduzida da sub-escala `tela-*`: é interface simulada em
  tamanho pequeno, com piso de 11px. Nada aqui é texto de leitura.

  Nenhum nome de paciente é real e nenhum procedimento aparece com promessa de
  resultado, que é o que a publicidade médica do CFM restringe.
*/

const horarios = [
  { hora: "09:00", nome: "Ana L.", servico: "Avaliação", estado: "confirmado" },
  { hora: "10:30", nome: "Marina S.", servico: "Retorno", estado: "confirmado" },
  { hora: "13:00", nome: "Camila R.", servico: "Sessão", estado: "confirmado" },
  { hora: "14:30", nome: "Júlia P.", servico: "Avaliação", estado: "aguardando" },
  { hora: "16:00", nome: "Beatriz M.", servico: "Retorno", estado: "confirmado" },
] as const;

/**
 * Agenda do dia com os horários preenchidos e a confirmação já respondida. A
 * mensagem da tela é uma só: cheia, e cheia de gente que confirmou.
 */
export function MockupAgendaAc() {
  return (
    <div className="border-ac-linha bg-ac-carvao overflow-hidden rounded-2xl border shadow-[0_50px_100px_-50px_rgba(0,0,0,0.85)]">
      <div className="border-ac-linha flex items-center justify-between gap-3 border-b px-5 py-4">
        <div>
          <div className="text-ac-rotulo text-ac-champagne uppercase">
            terça-feira
          </div>
          <div className="font-editorial text-ac-marfim mt-1 text-lg">
            Agenda do dia
          </div>
        </div>
        {/* fio dourado como selo, o detalhe premium do design-guide da sub-marca */}
        <div className="border-ac-champagne/40 text-ac-champagne font-mono text-tela-mini rounded-full border px-3 py-1">
          5 de 5
        </div>
      </div>

      <ul className="divide-ac-linha divide-y">
        {horarios.map((horario) => (
          <li
            key={horario.hora}
            className="flex items-center gap-4 px-5 py-3.5"
          >
            <span className="font-mono text-tela text-ac-champagne/80 w-11 shrink-0">
              {horario.hora}
            </span>
            <span className="min-w-0 flex-1">
              <span className="text-tela-forte text-ac-marfim block truncate">
                {horario.nome}
              </span>
              <span className="text-tela-mini text-ac-marfim/45 block">
                {horario.servico}
              </span>
            </span>
            {horario.estado === "confirmado" ? (
              <span className="text-tela-mini text-ac-champagne flex shrink-0 items-center gap-1">
                <Check className="h-3 w-3" strokeWidth={3} />
                confirmado
              </span>
            ) : (
              <span className="text-tela-mini text-ac-marfim/35 shrink-0">
                aguardando
              </span>
            )}
          </li>
        ))}
      </ul>

      <div className="border-ac-linha bg-ac-espresso/60 border-t px-5 py-3.5">
        <p className="font-mono text-tela-mini text-ac-marfim/45 tracking-widest uppercase">
          nenhuma cadeira vazia hoje
        </p>
      </div>
    </div>
  );
}

/**
 * O lembrete que segura a falta, mostrado como conversa. O ciclo fecha sozinho:
 * a clínica lembra, a paciente toca no botão e a resposta volta sem ninguém
 * digitar.
 *
 * Aqui o papel de parede não é o bege do WhatsApp: dentro do mundo do Agenda
 * Cheia, o bege brigaria com o escuro da página. A forma (cabeçalho, balão com
 * bico, tique duplo) já entrega o reconhecimento sem a cor.
 */
export function MockupLembreteAc() {
  return (
    <div className="border-ac-linha bg-ac-carvao mx-auto w-full max-w-76 overflow-hidden rounded-4xl border p-2 shadow-[0_50px_100px_-50px_rgba(0,0,0,0.85)]">
      <div className="bg-ac-espresso overflow-hidden rounded-[1.6rem]">
        <div className="border-ac-linha flex items-center gap-2 border-b px-3 py-2.5">
          <ChevronLeft className="text-ac-marfim/40 h-4 w-4 shrink-0" />
          <span className="bg-ac-champagne text-ac-espresso font-editorial flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm">
            C
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <span className="text-tela-forte text-ac-marfim truncate">
                Sua clínica
              </span>
              <BadgeCheck className="fill-ac-champagne text-ac-espresso h-3.5 w-3.5 shrink-0" />
            </div>
            <div className="font-mono text-tela-mini text-ac-marfim/40">
              conta comercial
            </div>
          </div>
          <MoreVertical className="text-ac-marfim/40 h-4 w-4 shrink-0" />
        </div>

        <div className="space-y-2 px-3 py-3.5">
          <div className="flex justify-center pb-1">
            <span className="font-mono text-tela-mini text-ac-marfim/40 bg-ac-carvao rounded-md px-2 py-0.5 tracking-widest uppercase">
              ontem
            </span>
          </div>

          {/* recebido: bico à esquerda */}
          <div className="bg-ac-carvao relative max-w-[88%] rounded-lg rounded-tl-none px-2.5 py-1.5">
            <span
              aria-hidden="true"
              className="bg-ac-carvao absolute top-0 -left-[0.4rem] h-3 w-[0.4rem] [clip-path:polygon(100%_0,0_0,100%_65%)]"
            />
            <p className="text-tela text-ac-marfim/85 leading-snug">
              Olá, Marina. Seu horário é amanhã às 10:30. Podemos confirmar?
            </p>
            <span className="font-mono text-tela-mini text-ac-marfim/40 mt-0.5 block text-right">
              18:40
            </span>
          </div>

          {/* botões de resposta rápida do WhatsApp Business */}
          <div className="bg-ac-carvao max-w-[88%] overflow-hidden rounded-lg">
            {["Confirmar", "Reagendar"].map((opcao) => (
              <div
                key={opcao}
                className="text-tela border-ac-linha text-ac-champagne flex items-center justify-center border-t py-2 first:border-t-0"
              >
                {opcao}
              </div>
            ))}
          </div>

          {/* enviado: champagne translúcido, bico à direita */}
          <div className="bg-ac-champagne/22 relative ml-auto max-w-[88%] rounded-lg rounded-tr-none px-2.5 py-1.5">
            <span
              aria-hidden="true"
              className="bg-ac-champagne/22 absolute top-0 -right-[0.4rem] h-3 w-[0.4rem] [clip-path:polygon(0_0,100%_0,0_65%)]"
            />
            <p className="text-tela text-ac-marfim leading-snug">Confirmar</p>
            <span className="font-mono text-tela-mini text-ac-champagne mt-0.5 flex items-center justify-end gap-1">
              18:42
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
          </div>

          <div className="bg-ac-carvao relative max-w-[88%] rounded-lg rounded-tl-none px-2.5 py-1.5">
            <span
              aria-hidden="true"
              className="bg-ac-carvao absolute top-0 -left-[0.4rem] h-3 w-[0.4rem] [clip-path:polygon(100%_0,0_0,100%_65%)]"
            />
            <p className="text-tela text-ac-marfim/85 leading-snug">
              Presença confirmada. Até amanhã às 10:30.
            </p>
            <span className="font-mono text-tela-mini text-ac-marfim/40 mt-0.5 block text-right">
              18:42
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
