import { useTranslation } from 'react-i18next'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import TechStack from '@/components/TechStack'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import SiteFooter from '@/components/SiteFooter'
import BackToTop from '@/components/ui/BackToTop'

export default function App() {
  const { t } = useTranslation()

  return (
    <>
      <a
        href="#main"
        className="focus:bg-accent focus:text-bg sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-medium"
      >
        {t('a11y.skipToContent')}
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Contact />
      </main>

      <SiteFooter />
      <BackToTop />
    </>
  )
}
