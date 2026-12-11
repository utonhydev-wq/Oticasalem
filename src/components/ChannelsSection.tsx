import { BRAND, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/brand';
import {
  ArrowUpRightIcon,
  GoogleGIcon,
  InstagramIcon,
  MapPinIcon,
  StarIcon,
  WhatsAppIcon,
} from './Icons';
import { LocationReticleArt } from './OpticalArt';
import { SpotlightCard } from './SpotlightCard';

export function ChannelsSection() {
  return (
    <section
      id="localizacao"
      aria-labelledby="canais-heading"
      className="border-t border-[#E7E4F0] py-16 sm:py-20 lg:py-24 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-item max-w-2xl">
          <h2
            id="canais-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#16122B] sm:text-4xl dark:text-[#F4F3FA] [text-wrap:balance]"
          >
            Onde nos encontrar e canais oficiais
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4D4766] dark:text-[#B4AFC9]">
            Trace sua rota no Google Maps, acompanhe as novidades no Instagram ou deixe sua avaliação sobre o nosso atendimento.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Localização & Funcionamento */}
          <SpotlightCard delayMs={0} className="p-6 sm:p-8 lg:col-span-6">
            <LocationReticleArt />

            <div className="relative z-10 flex flex-1 flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 text-[#251C4F] dark:text-[#D8E226]">
                  <MapPinIcon className="h-5 w-5" />
                  <span className="font-display text-sm font-semibold">
                    Localização e funcionamento
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#16122B] dark:text-[#F4F3FA]">
                  Visite a {BRAND.name}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#4D4766] dark:text-[#B4AFC9]">
                  Atendimento de{' '}
                  <strong className="font-semibold text-[#16122B] dark:text-[#F4F3FA]">
                    {BRAND.operatingDays}
                  </strong>
                  . Abra a rota diretamente no Google Maps ou confirme o horário de atendimento do dia pelo WhatsApp.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full box-border items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#251C4F] px-5 py-3.5 text-center text-sm font-semibold leading-snug text-white transition-[background-color,transform] duration-200 hover:bg-[#1A133B] active:scale-[0.98] sm:w-auto dark:bg-[#D8E226] dark:text-[#100E24] dark:hover:bg-[#E2EC3A]"
                >
                  <MapPinIcon className="h-4 w-4" />
                  <span>Abrir rota no Google Maps</span>
                </a>

                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.hours)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-directional flex w-full box-border items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-[#D4CFE3] bg-[#FFFFFF] px-5 py-3.5 text-center text-sm font-semibold leading-snug text-[#16122B] transition-[color,border-color,transform] duration-200 active:scale-[0.98] sm:w-auto dark:border-white/[0.14] dark:bg-[#1E1A36] dark:text-[#F4F3FA]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Confirmar horário</span>
                </a>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Instagram Oficial */}
          <SpotlightCard delayMs={40} className="p-6 sm:p-8 lg:col-span-3">
            <div className="flex flex-1 flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 text-[#251C4F] dark:text-[#D8E226]">
                  <InstagramIcon className="h-5 w-5" />
                  <span className="font-display text-sm font-semibold">
                    Instagram oficial
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#16122B] dark:text-[#F4F3FA]">
                  {BRAND.instagramHandle}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#4D4766] dark:text-[#B4AFC9]">
                  Acompanhe nossas novidades em armações, lançamentos e informações da {BRAND.name}.
                </p>
              </div>

              <div>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-directional flex w-full box-border items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-[#D4CFE3] bg-[#FFFFFF] px-5 py-3.5 text-center text-sm font-semibold leading-snug text-[#16122B] transition-[color,border-color,transform] duration-200 active:scale-[0.98] dark:border-white/[0.14] dark:bg-[#1E1A36] dark:text-[#F4F3FA]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Seguir no Instagram</span>
                </a>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3: Avaliação no Google (21st.dev clean card) */}
          <SpotlightCard delayMs={80} className="p-6 sm:p-8 lg:col-span-3">
            <div className="flex flex-1 flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[#251C4F] dark:text-[#D8E226]">
                    <GoogleGIcon className="h-5 w-5" />
                    <span className="font-display text-sm font-semibold">
                      Google
                    </span>
                  </div>

                  {/* 5 Crisp Vector Stars */}
                  <div
                    className="flex items-center gap-0.5 text-[#C99B00] dark:text-[#D8E226]"
                    aria-label="Avaliação no Google"
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <StarIcon key={index} className="h-3.5 w-3.5" />
                    ))}
                  </div>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#16122B] dark:text-[#F4F3FA]">
                  Avalie nosso atendimento
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#4D4766] dark:text-[#B4AFC9]">
                  Já foi atendido pela {BRAND.name}? Sua opinião no Google ajuda outras pessoas a encontrarem a nossa ótica.
                </p>
              </div>

              <div>
                <a
                  href={BRAND.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-directional flex w-full box-border items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#D4CFE3] bg-[#FFFFFF] px-5 py-3.5 text-center text-sm font-semibold leading-snug text-[#16122B] transition-[color,border-color,transform] duration-200 active:scale-[0.98] dark:border-white/[0.14] dark:bg-[#1E1A36] dark:text-[#F4F3FA]"
                >
                  <span>Avaliar no Google</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
