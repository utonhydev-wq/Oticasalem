import { useEffect, useState } from 'react';
import {
  BRAND,
  NAV_LINKS,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/brand';
import { BrandEmblem } from './BrandEmblem';
import {
  CloseIcon,
  MenuIcon,
  ThemeToggleIcon,
  WhatsAppIcon,
} from './Icons';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({ isDark, onToggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 16);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setScrollProgress(ratio);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-200 ease-out ${
        scrolled || mobileMenuOpen
          ? 'border-b border-[#E7E4F0] bg-[#FAF9FC]/95 dark:border-white/[0.08] dark:bg-[#0F0D1E]/95'
          : 'border-b border-transparent bg-[#FAF9FC]/80 dark:bg-[#0F0D1E]/80'
      }`}
    >
      {/* 2px Reading Progress Bar (GPU scaleX transform) */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-[#251C4F]/[0.06] dark:bg-white/[0.06]"
      >
        <div
          className="h-full w-full origin-left bg-[#B5BF18] dark:bg-[#D8E226]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Emblem + Full Brand Name (never truncated on mobile) */}
        <a
          href="#inicio"
          onClick={() => setMobileMenuOpen(false)}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap rounded-lg py-1 focus-visible:outline-offset-4"
        >
          <BrandEmblem sizeClass="w-9 h-9 sm:w-10 sm:h-10" priority />
          <span className="font-display text-lg font-semibold tracking-tight text-[#16122B] dark:text-[#F4F3FA] sm:text-[1.18rem]">
            {BRAND.name}
          </span>
        </a>

        {/* Zone 2: Clean Desktop Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium whitespace-nowrap shrink-0 text-[#4D4766] transition-colors duration-200 hover:text-[#16122B] dark:text-[#B4AFC9] dark:hover:text-[#F4F3FA]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#251C4F] transition-transform duration-200 ease-out group-hover:scale-x-100 dark:bg-[#D8E226]"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Desktop Theme Toggle (44x44) + Quick WhatsApp CTA */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
            title={isDark ? 'Tema claro' : 'Tema escuro'}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E7E4F0] bg-[#FFFFFF] text-[#16122B] transition-[background-color,border-color,transform] duration-200 hover:border-[#251C4F]/35 active:scale-[0.96] dark:border-white/[0.1] dark:bg-[#17142B] dark:text-[#D8E226] dark:hover:border-[#D8E226]/40"
          >
            <ThemeToggleIcon isDark={isDark} />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#251C4F] px-4 text-sm font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-200 hover:bg-[#1A133B] active:scale-[0.98] dark:bg-[#D8E226] dark:text-[#100E24] dark:hover:bg-[#E2EC3A]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Trigger (44x44 — keeps header airy so "Ótica Salém" never cramps) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-panel"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E7E4F0] bg-[#FFFFFF] text-[#16122B] transition-[background-color,transform] duration-200 active:scale-[0.96] dark:border-white/[0.1] dark:bg-[#17142B] dark:text-[#F4F3FA] md:hidden"
        >
          {mobileMenuOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-panel"
        aria-hidden={!mobileMenuOpen}
        className={`overflow-hidden border-t border-[#E7E4F0] bg-[#FAF9FC] transition-[opacity,transform] duration-200 ease-out dark:border-white/[0.08] dark:bg-[#0F0D1E] md:hidden ${
          mobileMenuOpen
            ? 'pointer-events-auto max-h-[440px] translate-y-0 opacity-100'
            : 'pointer-events-none max-h-0 -translate-y-2 border-t-0 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-6xl space-y-4 px-4 py-4">
          {/* Dark Mode Toggle at top of Mobile Menu */}
          <div className="flex items-center justify-between border-b border-[#E7E4F0] pb-3.5 dark:border-white/[0.08]">
            <span className="text-sm font-medium text-[#4D4766] dark:text-[#B4AFC9]">
              Aparência ({isDark ? 'Escuro' : 'Claro'})
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
              className="flex h-11 min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E7E4F0] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#16122B] transition-transform duration-150 active:scale-[0.97] dark:border-white/[0.1] dark:bg-[#17142B] dark:text-[#D8E226]"
            >
              <ThemeToggleIcon isDark={isDark} />
              <span>{isDark ? 'Claro' : 'Escuro'}</span>
            </button>
          </div>

          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-2.5 text-base font-medium text-[#16122B] transition-colors duration-150 hover:bg-[#251C4F]/[0.05] dark:text-[#F4F3FA] dark:hover:bg-white/[0.05]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full box-border items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#251C4F] px-5 py-3.5 text-center text-sm font-semibold leading-snug text-white transition-[background-color,transform] duration-200 hover:bg-[#1A133B] active:scale-[0.98] dark:bg-[#D8E226] dark:text-[#100E24]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Agendar pelo WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
