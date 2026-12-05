import { useId, useRef } from 'react'
import { getPublicationLogoUrl, publicationAccents, type Publication } from '../data/publication-content'
import { logoFileTypes } from './publication-logo'

interface CardAppearanceProps {
  card: Publication
  busy: boolean
  logoError?: string
  onChange: (changes: Partial<Pick<Publication, 'accent' | 'accentColor' | 'logoSrc'>>) => void
  onUpload: (file: File) => void
}

const presets = Object.keys(publicationAccents) as Publication['accent'][]

export function CardAppearance({ card, busy, logoError, onChange, onUpload }: CardAppearanceProps) {
  const fileInput = useRef<HTMLInputElement>(null)
  const logoErrorId = useId()

  return (
    <div className="admin-appearance">
      <fieldset className="admin-visibility-fields">
        <legend>Акцентный цвет</legend>
        <div className="admin-palette">
          {presets.map((accent) => (
            <button type="button" className="admin-swatch" key={accent}
              aria-label={publicationAccents[accent].label} title={publicationAccents[accent].label}
              aria-pressed={card.accent === accent && !card.accentColor}
              style={{ backgroundColor: publicationAccents[accent].color }}
              onClick={() => onChange({ accent, accentColor: undefined })} />
          ))}
        </div>
        <label className="admin-custom-color">
          <input type="color" value={card.accentColor ?? publicationAccents[card.accent].color}
            onChange={(event) => onChange({ accentColor: event.target.value })} />
          Свой цвет
        </label>
      </fieldset>

      <fieldset className="admin-visibility-fields">
        <legend>Логотип</legend>
        <div className="admin-logo-row">
          {card.logoSrc && (
            <div className="admin-logo-preview">
              <img src={getPublicationLogoUrl(card.logoSrc)} alt="Текущий логотип" />
            </div>
          )}
          <div className="admin-actions">
            <input ref={fileInput} type="file" accept={logoFileTypes.join(',')} hidden disabled={busy}
              onChange={(event) => {
                const file = event.target.files?.[0]
                event.target.value = ''
                if (file) onUpload(file)
              }} />
            <button type="button" className="admin-button" disabled={busy}
              aria-describedby={logoError ? logoErrorId : undefined}
              onClick={() => fileInput.current?.click()}>
              {busy ? 'Обработка…' : card.logoSrc ? 'Заменить логотип' : 'Загрузить логотип'}
            </button>
            {card.logoSrc && <button type="button" className="admin-button" disabled={busy}
              onClick={() => onChange({ logoSrc: null })}>Убрать логотип</button>}
          </div>
        </div>
        {logoError && <p className="admin-field-error" id={logoErrorId} role="alert">{logoError}</p>}
      </fieldset>
    </div>
  )
}
