import type { FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { BRAND, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/brand';
import {
  type AssistantAction,
  QUICK_CHIPS,
  getAssistantReply,
} from '../utils/assistantEngine';
import { BrandEmblem } from './BrandEmblem';
import {
  ArrowUpRightIcon,
  CloseIcon,
  GoogleGIcon,
  InstagramIcon,
  MapPinIcon,
  OpticalChatIcon,
  SendIcon,
  WhatsAppIcon,
} from './Icons';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  actions?: AssistantAction[];
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome-1',
    sender: 'assistant',
    text: `Olá! Sou o assistente da ${BRAND.name}. Escolha um assunto abaixo ou escreva sua dúvida.`,
  },
];

export function FloatingAssistantStack() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');

  const scrollAreaRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Smooth auto-scroll to bottom on every new message or when opening
  useEffect(() => {
    if (!isOpen) return;
    const el = scrollAreaRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const frame = window.requestAnimationFrame(() => {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [messages, isOpen]);

  // Close with Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const now = Date.now();
    const userMsg: ChatMessage = {
      id: `user-${now}`,
      sender: 'user',
      text: trimmed,
    };

    const reply = getAssistantReply(trimmed);
    const botMsg: ChatMessage = {
      id: `bot-${now + 1}`,
      sender: 'assistant',
      text: reply.text,
      actions: reply.actions,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInputValue('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  const renderActionIcon = (kind: AssistantAction['kind']) => {
    switch (kind) {
      case 'whatsapp':
        return <WhatsAppIcon className="h-3.5 w-3.5" />;
      case 'maps':
        return <MapPinIcon className="h-3.5 w-3.5" />;
      case 'instagram':
        return <InstagramIcon className="h-3.5 w-3.5" />;
      case 'review':
        return <GoogleGIcon className="h-3.5 w-3.5" />;
    }
  };

  return (
    <>
      {/* Compact Assistant Chat Window anchored above the floating WhatsApp button */}
      {isOpen && (
        <section
          role="dialog"
          aria-label={`Assistente virtual da ${BRAND.name}`}
          className="animate-chat-enter fixed right-3 sm:right-5 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-[60] w-[min(86vw,325px)] sm:w-[330px] max-h-[min(390px,calc(100dvh-10.5rem))] rounded-[24px] flex flex-col overflow-hidden origin-bottom-right border border-[#E7E4F0] bg-[#FFFFFF] shadow-[0_18px_48px_rgba(16,14,36,0.18)] dark:border-white/[0.12] dark:bg-[#17142B] dark:shadow-[0_18px_48px_rgba(0,0,0,0.48)]"
        >
          {/* Fixed Chat Header */}
          <div className="shrink-0 flex items-center justify-between gap-2.5 bg-[#251C4F] px-3.5 py-2.5 text-white dark:bg-[#100E24] dark:border-b dark:border-white/[0.08]">
            <div className="flex min-w-0 items-center gap-2.5">
              <BrandEmblem sizeClass="w-8 h-8" />
              <div className="min-w-0">
                <p className="font-display text-[13px] font-semibold leading-tight text-white">
                  {BRAND.name}
                </p>
                <p className="text-[11px] leading-tight text-[#D8E226]">
                  Atendimento virtual
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar assistente virtual"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/85 transition-[background-color,color,transform] duration-150 hover:bg-white/10 hover:text-white active:scale-[0.94]"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable Messages Area + 4 Quick Chips INSIDE the scrollable area */}
          <div
            ref={scrollAreaRef}
            className="chat-scroll flex-1 min-h-0 overflow-y-auto bg-[#FAF9FC] px-3.5 py-3 space-y-2.5 dark:bg-[#120F24]"
          >
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3 py-2 text-[12.5px] leading-relaxed ${
                      isUser
                        ? 'rounded-br-md bg-[#251C4F] text-white dark:bg-[#D8E226] dark:text-[#100E24] dark:font-medium'
                        : 'rounded-bl-md border border-[#E7E4F0] bg-[#FFFFFF] text-[#16122B] dark:border-white/[0.08] dark:bg-[#1B1733] dark:text-[#F4F3FA]'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {msg.actions && msg.actions.length > 0 && (
                      <div className="mt-2 flex flex-col gap-1.5">
                        {msg.actions.map((action) => (
                          <a
                            key={`${msg.id}-${action.label}`}
                            href={action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex w-full box-border items-center justify-between gap-2 overflow-hidden rounded-xl px-2.5 py-2 text-[11.5px] font-semibold leading-snug transition-[background-color,transform] duration-150 active:scale-[0.98] ${
                              action.kind === 'whatsapp'
                                ? 'bg-[#251C4F] text-white hover:bg-[#1A133B] dark:bg-[#D8E226] dark:text-[#100E24] dark:hover:bg-[#E2EC3A]'
                                : 'border border-[#D4CFE3] bg-[#FAF9FC] text-[#16122B] hover:border-[#251C4F]/40 dark:border-white/[0.12] dark:bg-[#131024] dark:text-[#F4F3FA]'
                            }`}
                          >
                            <span className="flex items-center gap-1.5 min-w-0">
                              {renderActionIcon(action.kind)}
                              <span className="truncate">{action.label}</span>
                            </span>
                            <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 opacity-80" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* 4 Quick Chips strictly INSIDE the scrollable messages area right below the last message */}
            <div className="grid grid-cols-2 gap-1.5 w-full pt-1">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => sendMessage(chip.query)}
                  className="w-full min-h-[32px] px-2.5 py-1.5 text-[11px] font-medium leading-none whitespace-nowrap overflow-hidden box-border cursor-pointer rounded-xl border border-[#DDD7EB] bg-[#FFFFFF] text-[#251C4F] text-center transition-[background-color,border-color,transform] duration-150 hover:border-[#251C4F]/45 hover:bg-[#251C4F]/[0.05] active:scale-[0.97] dark:border-white/[0.12] dark:bg-[#1B1733] dark:text-[#F4F3FA] dark:hover:border-[#D8E226]/55"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Fixed Input Bar (16px on mobile prevents iOS Safari auto-zoom) */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 flex items-center gap-2 border-t border-[#E7E4F0] bg-[#FFFFFF] px-3 py-2 dark:border-white/[0.08] dark:bg-[#17142B]"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder="Digite sua dúvida..."
              aria-label="Digite sua dúvida para a Ótica Salém"
              className="min-w-0 flex-1 rounded-xl border border-[#E7E4F0] bg-[#FAF9FC] px-3 py-2 text-[16px] sm:text-[13px] text-[#16122B] placeholder:text-[#6B6485] focus:border-[#251C4F] focus:outline-none dark:border-white/[0.1] dark:bg-[#100E24] dark:text-[#F4F3FA] dark:placeholder:text-[#8E88A8] dark:focus:border-[#D8E226]"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              aria-label="Enviar mensagem"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#251C4F] text-white transition-[background-color,opacity,transform] duration-150 hover:bg-[#1A133B] active:scale-[0.95] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#D8E226] dark:text-[#100E24]"
            >
              <SendIcon className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Bottom-Right Stack */}
      <div className="fixed right-3 sm:right-5 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-3">
        {/* Top Button: Virtual Assistant Trigger (disappears completely when chat is open) */}
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`Abrir assistente virtual da ${BRAND.name}`}
            title={`Assistente virtual da ${BRAND.name}`}
            className="flex h-12 w-12 sm:h-[52px] sm:w-[52px] cursor-pointer items-center justify-center rounded-full border border-[#D8E226]/45 bg-[#251C4F] text-[#D8E226] shadow-[0_10px_28px_rgba(16,14,36,0.28)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#1A133B] active:scale-[0.95] dark:border-[#D8E226]/55 dark:bg-[#17142B] dark:text-[#D8E226]"
          >
            <OpticalChatIcon className="h-6 w-6" />
          </button>
        )}

        {/* Bottom Button: Official Floating WhatsApp with soft 4s pulse */}
        <a
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Falar com a ${BRAND.name} pelo WhatsApp ${BRAND.whatsappDisplay}`}
          title={`WhatsApp ${BRAND.whatsappDisplay}`}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#1F9D55] text-white shadow-[0_10px_28px_rgba(31,157,85,0.34)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#1A8849] active:scale-[0.95]"
        >
          <span
            aria-hidden="true"
            className="wa-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
          />
          <WhatsAppIcon className="relative z-10 h-7 w-7" />
        </a>
      </div>
    </>
  );
}
