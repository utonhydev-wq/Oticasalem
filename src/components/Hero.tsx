import { BRAND, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/brand';
import { BrandEmblem } from './BrandEmblem';
import { MapPinIcon, WhatsAppIcon } from './Icons';
import {
  HeroEmblemCalibrationFrame,
  HeroOpticalBackdrop,
} from './OpticalArt';

const REAL_PILLARS = [
  'Exame Computadorizado',
  'Atendimento à Domicílio',
  'Todos os Cartões',
  BRAND.operatingDays,
] as const;

export function Hero() {
  const whatsappHref = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#E7E4F0] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 dark:border-white/[0.08]"
    >
      <HeroOpticalBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy & Immediate Conversion Actions */}
          <div className="lg:col-span-7">
            <h1
              className="animate-hero-enter font-display text-[clamp(2.15rem,4.4vw,3.65rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#16122B] dark:text-[#F4F3FA] [text-wrap:balance]"
              style={{ animationDelay: '40ms' }}
            >
              Cuidado visual preciso, do exame à escolha da sua armação.
            </h1>

            <p
              className="animate-hero-enter mt-5 max-w-xl text-base leading-relaxed text-[#4D4766] sm:text-lg dark:text-[#B4AFC9] dark:tracking-[0.005em]"
              style={{ animationDelay: '100ms' }}
            >
              Exame de vista computadorizado, diversas armações para o seu estilo e a comodidade do atendimento à domicílio na {BRAND.name}.
            </p>

            {/* Primary & Secondary CTAs above the fold */}
            <div
              className="animate-hero-enter mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: '160ms' }}
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="shimmer-btn flex w-full box-border items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#251C4F] px-6 py-3.5 text-center text-[15px] font-semibold leading-snug text-white transition-[background-color,transform] duration-200 hover:bg-[#1A133B] active:scale-[0.98] sm:w-auto dark:bg-[#D8E226] dark:text-[#100E24] dark:hover:bg-[#E2EC3A]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Agendar pelo WhatsApp</span>
              </a>

              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-directional flex w-full box-border items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-[#D4CFE3] bg-[#FFFFFF] px-6 py-3.5 text-center text-[15px] font-semibold leading-snug text-[#16122B] transition-[color,border-color,transform] duration-200 active:scale-[0.98] sm:w-auto dark:border-white/[0.14] dark:bg-[#17142B] dark:text-[#F4F3FA]"
              >
                <MapPinIcon className="h-[18px] w-[18px]" />
                <span>Como Chegar</span>
              </a>
            </div>

            {/* Compact factual strip (unboxed editorial typography with subtle separators) */}
            <div
              className="animate-hero-enter mt-8 border-t border-[#E7E4F0] pt-5 dark:border-white/[0.08]"
              style={{ animationDelay: '210ms' }}
            >
              <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-[#4D4766] sm:text-sm dark:text-[#B4AFC9]">
                {REAL_PILLARS.map((item, idx) => (
                  <li key={item} className="inline-flex items-center gap-3">
                    <span>{item}</span>
                    {idx < REAL_PILLARS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="text-[#B5BF18] dark:text-[#D8E226]"
                      >
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Focal Optical Emblem Composition */}
          <div
            className="animate-hero-enter flex items-center justify-center lg:col-span-5"
            style={{ animationDelay: '130ms' }}
          >
            <div className="relative flex aspect-square w-full max-w-[300px] items-center justify-center rounded-3xl border border-[#E7E4F0] bg-[#FFFFFF] sm:max-w-[360px] lg:max-w-[400px] dark:border-white/[0.08] dark:bg-[#17142B]">
              <HeroEmblemCalibrationFrame />

              {/* Inner subtle ring */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="rounded-full p-2 ring-1 ring-[#251C4F]/12 dark:ring-[#D8E226]/22">
                  <BrandEmblem
                    sizeClass="w-36 h-36 sm:w-44 sm:h-44 lg:w-48 lg:h-48"
                    floating
                    priority
                  />
                </div>
                <p className="mt-4 text-xs font-medium tracking-wide text-[#4D4766] dark:text-[#B4AFC9]">
                  {BRAND.operatingDays} · {BRAND.whatsappDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
