import { useId, useRef, useState } from 'react'
import { articleDisplayModes, type ArticleDisplay } from '../data/publication-content'

const displayLabels: Record<ArticleDisplay, string> = {
  show: 'Заголовок и ссылка',
  title: 'Только заголовок',
  hidden: 'Скрыть статью',
}

interface ArticleDisplayControlProps {
  label: string
  value: ArticleDisplay
  onChange: (mode: ArticleDisplay) => void
}

export function ArticleDisplayControl({ label, value, onChange }: ArticleDisplayControlProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  function closeOptions() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <div className="admin-field">
      <span id={`${id}-label`}>{label}</span>
      <div onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return
        event.preventDefault()
        closeOptions()
      }}>
        <button type="button" className="admin-picker-trigger" ref={triggerRef}
          aria-labelledby={`${id}-label ${id}-value`} aria-expanded={open} aria-controls={`${id}-options`}
          onClick={() => setOpen((current) => !current)}>
          <span id={`${id}-value`}>{displayLabels[value]}</span>
        </button>
        <div className="admin-disclosure" id={`${id}-options`} data-open={open} inert={!open}>
          <div className="admin-disclosure-clip">
            <div className="admin-picker-options" role="group" aria-labelledby={`${id}-label`}>
              {articleDisplayModes.map((mode) => (
                <button type="button" className="admin-picker-option" key={mode} aria-pressed={mode === value}
                  onClick={() => {
                    if (mode !== value) onChange(mode)
                    closeOptions()
                  }}>
                  {displayLabels[mode]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
