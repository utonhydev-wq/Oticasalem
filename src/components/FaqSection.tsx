import { useState } from 'react';
import { FAQ_ITEMS, buildWhatsAppUrl } from '../data/brand';
import { ArrowUpRightIcon } from './Icons';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-heading"
      className="border-t border-[#E7E4F0] py-16 sm:py-20 lg:py-24 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Left Column */}
          <div className="reveal-item lg:col-span-4">
            <h2
              id="duvidas-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#16122B] sm:text-4xl dark:text-[#F4F3FA] [text-wrap:balance]"
            >
              Dúvidas frequentes
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4D4766] dark:text-[#B4AFC9]">
              Respostas diretas sobre exame de vista computadorizado, atendimento à domicílio, pagamento e dias de funcionamento.
            </p>
          </div>

          {/* HyperUI Inspired Accessible Accordion */}
          <div className="reveal-item lg:col-span-8">
            <div className="divide-y divide-[#E7E4F0] rounded-2xl border border-[#E7E4F0] bg-[#FFFFFF] dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#17142B]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-btn-${item.id}`;

                return (
                  <div key={item.id} className="px-5 py-1 sm:px-7">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold leading-snug text-[#16122B] transition-colors duration-150 hover:text-[#251C4F] sm:text-base dark:text-[#F4F3FA] dark:hover:text-[#D8E226]"
                      >
                        <span>{item.question}</span>
                        <span
                          aria-hidden="true"
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E7E4F0] text-[#251C4F] transition-[transform,border-color,color] duration-200 dark:border-white/[0.12] dark:text-[#D8E226] ${
                            isOpen ? 'rotate-45 border-[#251C4F]/40 dark:border-[#D8E226]/50' : ''
                          }`}
                        >
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            className="h-3.5 w-3.5"
                          >
                            <path d="M8 3.25v9.5" />
                            <path d="M3.25 8h9.5" />
                          </svg>
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-5 pr-2 sm:pr-8">
                          <p className="text-[15px] leading-relaxed text-[#4D4766] dark:text-[#B4AFC9]">
                            {item.answer}
                          </p>
                          <a
                            href={buildWhatsAppUrl(item.whatsappMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#251C4F] transition-colors duration-150 hover:underline dark:text-[#D8E226]"
                          >
                            <span>{item.whatsappLabel}</span>
                            <ArrowUpRightIcon className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
