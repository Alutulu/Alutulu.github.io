import type { Locale } from '../data/projects'

type LanguageSwitchProps = {
  locale: Locale
  label: string
  onChange: (locale: Locale) => void
}

export default function LanguageSwitch({
  locale,
  label,
  onChange,
}: LanguageSwitchProps) {
  return (
    <div className="language-switch" role="group" aria-label={label}>
      {(['fr', 'en'] as const).map((language) => (
        <button
          key={language}
          type="button"
          aria-pressed={locale === language}
          onClick={() => onChange(language)}
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  )
}