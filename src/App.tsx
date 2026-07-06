import HeroSection from './sections/HeroSection'
import MarqueeSection from './sections/MarqueeSection'
import AboutSection from './sections/AboutSection'
import SkillsSection from './sections/SkillsSection'
import ExperienceSection from './sections/ExperienceSection'
import { CONTACT_EMAIL } from './data'

export default function App() {
  return (
    <main className="bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <footer
        id="contact"
        className="bg-[#0C0C0C] flex flex-col items-center gap-2 px-6 pb-10 pt-4 text-center"
      >
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-[#D7E2EA]/60 hover:text-[#D7E2EA] transition-colors duration-200 font-light uppercase tracking-widest text-xs sm:text-sm"
        >
          {CONTACT_EMAIL}
        </a>
        <p className="text-[#D7E2EA]/60 font-light uppercase tracking-widest text-xs sm:text-sm">
          © 2026 Sicheng Bian
        </p>
      </footer>
    </main>
  )
}
