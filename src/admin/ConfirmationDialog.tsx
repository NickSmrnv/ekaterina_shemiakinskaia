import { useEffect, useId, useRef, type ReactNode } from 'react'

interface ConfirmationDialogProps {
  title: string
  children: ReactNode
  confirmLabel: string
  destructive?: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmationDialog({
  title, children, confirmLabel, destructive, onCancel, onConfirm,
}: ConfirmationDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingId = useId()
  const descriptionId = useId()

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
      className="admin-confirmation-dialog"
      ref={dialogRef}
      aria-labelledby={headingId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault()
        close(onCancel)
      }}
    >
      <h2 id={headingId}>{title}</h2>
      <div id={descriptionId}>{children}</div>
      <div className="admin-actions admin-confirmation-actions">
        <button type="button" className="admin-button" onClick={() => close(onCancel)} autoFocus>Отмена</button>
        <button type="button" className={`admin-button ${destructive ? 'admin-button--danger-filled' : 'admin-button--primary'}`}
          onClick={() => close(onConfirm)}>{confirmLabel}</button>
      </div>
    </dialog>
  )
}
