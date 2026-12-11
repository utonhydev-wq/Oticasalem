import {
  BRAND,
  NAV_LINKS,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/brand';
import { BrandEmblem } from './BrandEmblem';
import {
  GoogleGIcon,
  InstagramIcon,
  MapPinIcon,
  WhatsAppIcon,
} from './Icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E7E4F0] bg-[#FFFFFF] pt-14 pb-[calc(7rem+env(safe-area-inset-bottom))] md:pb-[calc(3rem+env(safe-area-inset-bottom))] dark:border-white/[0.08] dark:bg-[#131024]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="inline-flex items-center gap-3 rounded-lg"
            >
              <BrandEmblem sizeClass="w-11 h-11" />
              <span className="font-display text-lg font-semibold tracking-tight text-[#16122B] dark:text-[#F4F3FA]">
                {BRAND.name}
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4D4766] dark:text-[#B4AFC9]">
              Exame de vista computadorizado, diversas armações, atendimento à domicílio e pagamento em todos os cartões. Atendimento de {BRAND.operatingDays}.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#16122B] dark:text-[#F4F3FA]">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[32px] items-center text-sm text-[#4D4766] transition-colors duration-150 hover:text-[#16122B] dark:text-[#B4AFC9] dark:hover:text-[#D8E226]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Channels with symmetrically aligned inline SVG icons */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-[#16122B] dark:text-[#F4F3FA]">
              Canais oficiais
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#4D4766] transition-colors duration-150 hover:text-[#16122B] dark:text-[#B4AFC9] dark:hover:text-[#D8E226]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#251C4F] dark:text-[#D8E226]" />
                  <span>WhatsApp: {BRAND.whatsappDisplay}</span>
                </a>
              </li>

              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#4D4766] transition-colors duration-150 hover:text-[#16122B] dark:text-[#B4AFC9] dark:hover:text-[#D8E226]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#251C4F] dark:text-[#D8E226]" />
                  <span>Instagram: {BRAND.instagramHandle}</span>
                </a>
              </li>

              <li>
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#4D4766] transition-colors duration-150 hover:text-[#16122B] dark:text-[#B4AFC9] dark:hover:text-[#D8E226]"
                >
                  <MapPinIcon className="h-4 w-4 text-[#251C4F] dark:text-[#D8E226]" />
                  <span>Como chegar (Google Maps)</span>
                </a>
              </li>

              <li>
                <a
                  href={BRAND.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#4D4766] transition-colors duration-150 hover:text-[#16122B] dark:text-[#B4AFC9] dark:hover:text-[#D8E226]"
                >
                  <GoogleGIcon className="h-4 w-4 text-[#251C4F] dark:text-[#D8E226]" />
                  <span>Avaliar a {BRAND.name} no Google</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-[#E7E4F0] pt-6 text-xs text-[#4D4766] sm:flex-row sm:items-center dark:border-white/[0.08] dark:text-[#9892B2]">
          <p>
            © {currentYear} {BRAND.name}. Todos os direitos reservados.
          </p>
          <p>Atendimento de {BRAND.operatingDays} · Aceitamos todos os cartões</p>
        </div>
      </div>
    </footer>
  );
}
