import { ChannelsSection } from './components/ChannelsSection';
import { FaqSection } from './components/FaqSection';
import { FloatingAssistantStack } from './components/FloatingAssistantStack';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesBento } from './components/ServicesBento';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const mainRef = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={mainRef}
      className="min-h-[100dvh] bg-[#FAF9FC] text-[#16122B] dark:bg-[#0F0D1E] dark:text-[#F4F3FA]"
    >
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-[#251C4F] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-[#D8E226] dark:focus:text-[#100E24]"
      >
        Pular para o conteúdo principal
      </a>

      <Header isDark={isDark} onToggleTheme={toggleTheme} />

      <main id="conteudo-principal">
        <Hero />
        <ServicesBento />
        <FaqSection />
        <ChannelsSection />
      </main>

      <Footer />

      <FloatingAssistantStack />
    </div>
  );
}
