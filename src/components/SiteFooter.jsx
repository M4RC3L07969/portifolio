import { useTranslation } from 'react-i18next'
import { Container } from '@/components/ui/Section'

export default function SiteFooter() {
  const { t } = useTranslation()

  return (
    <footer className="border-border border-t">
      <Container className="text-text-muted py-8 text-center font-mono text-xs">
        {t('contact.footer', { year: new Date().getFullYear() })}
      </Container>
    </footer>
  )
}
