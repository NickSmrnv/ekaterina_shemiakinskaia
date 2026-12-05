import { useEffect, useRef } from 'react'

interface DeleteConfirmationProps {
  kind: 'card' | 'article'
  name: string
  onCancel: () => void
  onConfirm: () => void
}

export function DeleteConfirmation({ kind, name, onCancel, onConfirm }: DeleteConfirmationProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isCard = kind === 'card'
  const action = isCard ? 'Удалить карточку' : 'Удалить статью'

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    dialog.showModal()
    return () => dialog.close()
  }, [])

  function close(action: () => void) {
    dialogRef.current?.close()
    action()
  }

  return (
    <dialog
      className="admin-delete-dialog"
      ref={dialogRef}
      aria-labelledby="admin-delete-heading"
      aria-describedby="admin-delete-description"
      onCancel={(event) => {
        event.preventDefault()
        close(onCancel)
      }}
    >
      <h2 id="admin-delete-heading">{action}?</h2>
      <div id="admin-delete-description">
        <p>«{name}»</p>
        <p>{isCard
          ? 'Карточка и все её статьи исчезнут с сайта после публикации изменений.'
          : 'Статья исчезнет с сайта после публикации изменений.'}</p>
      </div>
      <div className="admin-actions admin-delete-actions">
        <button type="button" className="admin-button" onClick={() => close(onCancel)} autoFocus>Отмена</button>
        <button type="button" className="admin-button admin-button--danger-filled" onClick={() => close(onConfirm)}>{action}</button>
      </div>
    </dialog>
  )
}
