import { useState, type FormEvent } from 'react'
import { PublicationEditor } from './PublicationEditor'
import { collaboratorTokenUrl, connect, tokenUrl, type Snapshot } from './github'

interface Session {
  token: string
  login: string
  snapshot: Snapshot
}

export function Admin() {
  const [session, setSession] = useState<Session | null>(null)
  const [connecting, setConnecting] = useState(false)
  const [error, setError] = useState('')

  async function handleConnect(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const login = String(fields.get('login') ?? '').trim()
    const token = String(fields.get('token') ?? '').trim()
    if (connecting) return
    if (!login || !token) {
      setError('Введите логин и ключ GitHub.')
      return
    }

    setConnecting(true)
    setError('')
    try {
      setSession({ token, ...await connect(login, token) })
      form.reset()
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Не удалось подключиться к GitHub.')
    } finally {
      setConnecting(false)
    }
  }

  return (
    <main className="admin">
      <header className="admin-heading">
        <div>
          <a className="admin-back" href={import.meta.env.BASE_URL}>← К портфолио</a>
          <h1>Публикации</h1>
        </div>
        {session && <span className="admin-user">GitHub · {session.login}</span>}
      </header>

      {session ? (
        <PublicationEditor
          initialSnapshot={session.snapshot}
          token={session.token}
          onSignOut={() => setSession(null)}
        />
      ) : (
        <section className="admin-surface admin-connect" aria-labelledby="connect-heading">
          <h2 id="connect-heading">Вход в админку</h2>
          <p>Используйте имя пользователя GitHub и ключ доступа к репозиторию портфолио.</p>
          <form method="post" onSubmit={handleConnect} className="admin-connect-form">
            <label className="admin-field">
              Логин GitHub
              <input name="login" autoComplete="username" autoCapitalize="none"
                spellCheck={false} disabled={connecting} required />
            </label>
            <label className="admin-field">
              Ключ доступа GitHub
              <input name="token" type="password" autoComplete="off" disabled={connecting} required />
            </label>
            <button type="submit" className="admin-button admin-button--primary" disabled={connecting}>
              {connecting ? 'Проверяем доступ…' : 'Войти'}
            </button>
            {error && <p className="admin-error" role="alert">{error}</p>}
          </form>
          <div className="admin-connect-help">
            <p>
              <a href={tokenUrl} target="_blank" rel="noreferrer">Создать ключ владельца ↗</a>
              Выберите репозиторий <code>ekaterina_shemiakinskaia</code> и право
              {' '}<code>Contents: Read and write</code>.
            </p>
            <details>
              <summary>У меня доступ как у соавтора</summary>
              <p>
                Для соавтора с правом записи GitHub поддерживает
                {' '}<a href={collaboratorTokenUrl} target="_blank" rel="noreferrer">ключ classic ↗</a>
                {' '}с правом <code>public_repo</code>. Оно распространяется на публичные репозитории аккаунта.
              </p>
            </details>
          </div>
        </section>
      )}
    </main>
  )
}
