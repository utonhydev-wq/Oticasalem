import { BRAND, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/brand';
import {
  ArrowUpRightIcon,
  InstagramIcon,
  WhatsAppIcon,
} from './Icons';
import {
  ComputerizedExamArt,
  FrameSilhouettesArt,
  HomeCareArt,
} from './OpticalArt';
import { SpotlightCard } from './SpotlightCard';

export function ServicesBento() {
  return (
    <section
      id="servicos"
      className="py-16 sm:py-20 lg:py-24"
      aria-labelledby="servicos-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-item max-w-2xl">
          <h2
            id="servicos-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#16122B] sm:text-4xl dark:text-[#F4F3FA] [text-wrap:balance]"
          >
            Serviços pensados para a sua rotina e saúde visual.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4D4766] dark:text-[#B4AFC9]">
            Atendimento direto e sem burocracia: do exame computadorizado à escolha das armações, na loja ou no conforto da sua casa.
          </p>
        </div>

        {/* Asymmetric Bento Grid (12 columns on desktop) */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Pillar 01: Exame de Vista Computadorizado (Primary Spotlight + Border Beam) */}
          <SpotlightCard
            borderBeam
            delayMs={0}
            className="p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-1 flex-col justify-between gap-6">
              <div>
                <p className="font-display text-sm font-semibold text-[#4D4766] dark:text-[#D8E226]">
                  01. Exame de Vista Computadorizado
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#16122B] sm:text-[1.7rem] dark:text-[#F4F3FA]">
                  Avaliação visual computadorizada com agilidade
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#4D4766] dark:text-[#B4AFC9]">
                  Realizamos exame de vista computadorizado para identificar sua necessidade visual com precisão e orientar a melhor opção de lentes e armação.
                </p>
              </div>

              <div className="my-1 rounded-xl border border-[#E7E4F0] bg-[#FAF9FC] px-4 py-3 dark:border-white/[0.06] dark:bg-[#120F24]">
                <ComputerizedExamArt />
              </div>

              <div>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.exam)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full box-border items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#251C4F] px-5 py-3.5 text-center text-sm font-semibold leading-snug text-white transition-[background-color,transform] duration-200 hover:bg-[#1A133B] active:scale-[0.98] sm:w-auto sm:inline-flex dark:bg-[#D8E226] dark:text-[#100E24] dark:hover:bg-[#E2EC3A]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Agendar exame computadorizado</span>
                </a>
              </div>
            </div>
          </SpotlightCard>

          {/* Pillar 02: Atendimento à Domicílio (Signature Brand Indigo Card + Border Beam) */}
          <SpotlightCard
            id="atendimento-domicilio"
            darkSurface
            borderBeam
            delayMs={40}
            className="p-6 sm:p-8 lg:col-span-5"
          >
            <div className="flex flex-1 flex-col justify-between gap-6">
              <div>
                <p className="font-display text-sm font-semibold text-[#D8E226]">
                  02. Atendimento à Domicílio
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F3FA]">
                  A {BRAND.name} vai até você
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#C9C3DF]">
                  Prefere escolher sua armação e ser atendido sem sair de casa? Combinamos uma visita prática pelo WhatsApp, no dia mais conveniente para você.
                </p>
              </div>

              <div className="my-1 rounded-xl border border-white/[0.08] bg-[#120F28]/80 px-4 py-3">
                <HomeCareArt />
              </div>

              <div>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.homeCare)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full box-border items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#D8E226] px-5 py-3.5 text-center text-sm font-semibold leading-snug text-[#100E24] transition-[background-color,transform] duration-200 hover:bg-[#E2EC3A] active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Solicitar visita à domicílio</span>
                </a>
              </div>
            </div>
          </SpotlightCard>

          {/* Pillar 03: Diversas Armações */}
          <SpotlightCard delayMs={80} className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-1 flex-col justify-between gap-6">
              <div>
                <p className="font-display text-sm font-semibold text-[#4D4766] dark:text-[#D8E226]">
                  03. Diversas Armações
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#16122B] dark:text-[#F4F3FA]">
                  Opções variadas para diferentes estilos e rostos
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#4D4766] dark:text-[#B4AFC9]">
                  Trabalhamos com diversas armações para diferentes gostos e necessidades do dia a dia. Acompanhe as novidades no Instagram ou peça sugestões diretamente no WhatsApp.
                </p>
              </div>

              <div className="rounded-xl border border-[#E7E4F0] bg-[#FAF9FC] px-4 py-3 dark:border-white/[0.06] dark:bg-[#120F24]">
                <FrameSilhouettesArt />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-directional flex w-full box-border items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-[#D4CFE3] bg-[#FFFFFF] px-5 py-3.5 text-center text-sm font-semibold leading-snug text-[#16122B] transition-[color,border-color,transform] duration-200 active:scale-[0.98] sm:w-auto dark:border-white/[0.14] dark:bg-[#1E1A36] dark:text-[#F4F3FA]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Ver novidades no {BRAND.instagramHandle}</span>
                </a>

                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.frames)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full box-border items-center justify-center gap-2 overflow-hidden rounded-xl px-4 py-3.5 text-center text-sm font-semibold leading-snug text-[#251C4F] transition-colors duration-200 hover:bg-[#251C4F]/[0.06] sm:w-auto dark:text-[#D8E226] dark:hover:bg-white/[0.06]"
                >
                  <span>Pedir opções no WhatsApp</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </SpotlightCard>

          {/* Pillar 04: Facilidade no Pagamento + Dias de Atendimento */}
          <SpotlightCard delayMs={120} className="p-6 sm:p-8 lg:col-span-5">
            <div className="flex flex-1 flex-col justify-between gap-6">
              <div>
                <p className="font-display text-sm font-semibold text-[#4D4766] dark:text-[#D8E226]">
                  04. Facilidade no Pagamento
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#16122B] dark:text-[#F4F3FA]">
                  Aceitamos todos os cartões
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4D4766] dark:text-[#B4AFC9]">
                  Mais tranquilidade na hora de escolher seus óculos. Atendemos de{' '}
                  <strong className="font-semibold text-[#16122B] dark:text-[#F4F3FA]">
                    {BRAND.operatingDays}
                  </strong>{' '}
                  com pagamento facilitado em todos os cartões.
                </p>
              </div>

              {/* Clean typographic hairline summary (no nested card-inside-card clutter) */}
              <div className="divide-y divide-[#E7E4F0] border-y border-[#E7E4F0] text-sm dark:divide-white/[0.08] dark:border-white/[0.08]">
                <div className="flex items-center justify-between gap-3 py-3">
                  <span className="text-[#4D4766] dark:text-[#B4AFC9]">
                    Pagamento
                  </span>
                  <span className="font-semibold text-[#16122B] dark:text-[#F4F3FA]">
                    Todos os cartões
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 py-3">
                  <span className="text-[#4D4766] dark:text-[#B4AFC9]">
                    Funcionamento
                  </span>
                  <span className="font-semibold text-[#16122B] dark:text-[#F4F3FA]">
                    {BRAND.operatingDays}
                  </span>
                </div>
              </div>

              <div>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.hours)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-directional flex w-full box-border items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-[#D4CFE3] bg-[#FFFFFF] px-5 py-3.5 text-center text-sm font-semibold leading-snug text-[#16122B] transition-[color,border-color,transform] duration-200 active:scale-[0.98] dark:border-white/[0.14] dark:bg-[#1E1A36] dark:text-[#F4F3FA]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Confirmar horário de hoje</span>
                </a>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
