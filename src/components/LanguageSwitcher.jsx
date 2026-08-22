import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'

const options = [
  { code: 'en', labelKey: 'language.en' },
  { code: 'pt-BR', labelKey: 'language.pt' },
]

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const current = i18n.resolvedLanguage ?? i18n.language

  return (
    <fieldset className="border-border-strong flex items-center gap-1 rounded-md border p-0.5">
      <legend className="sr-only">{t('language.label')}</legend>
      {options.map(({ code, labelKey }) => (
        <button
          key={code}
          type="button"
          onClick={() => i18n.changeLanguage(code)}
          aria-pressed={current === code}
          className={cn(
            'rounded px-2 py-1 font-mono text-xs transition-colors',
            current === code ? 'bg-accent text-bg' : 'text-text-muted hover:text-accent',
          )}
        >
          {t(labelKey)}
        </button>
      ))}
    </fieldset>
  )
}
