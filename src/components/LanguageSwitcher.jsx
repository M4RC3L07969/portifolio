import { useTranslation } from 'react-i18next'

const options = [
  { code: 'en', labelKey: 'language.en' },
  { code: 'pt-BR', labelKey: 'language.pt' },
]

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const current = i18n.language?.startsWith('pt') ? 'pt-BR' : 'en'

  return (
    <div
      className="flex items-center gap-1 rounded-md border border-border p-0.5"
      role="group"
      aria-label={t('language.label')}
    >
      {options.map(({ code, labelKey }) => (
        <button
          key={code}
          type="button"
          onClick={() => i18n.changeLanguage(code)}
          aria-pressed={current === code}
          className={`rounded px-2 py-1 font-mono text-xs transition-colors ${
            current === code
              ? 'bg-accent text-bg'
              : 'text-text-muted hover:text-accent'
          }`}
        >
          {t(labelKey)}
        </button>
      ))}
    </div>
  )
}
