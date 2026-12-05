import { publicationsFile, readPublications, type Publication } from '../data/publication-content'

const owner = 'NickSmrnv'
const repository = 'ekaterina_shemiakinskaia'
const branch = 'main'
const api = 'https://api.github.com'
const repo = `/repos/${owner}/${repository}`
const file = `${repo}/contents/${publicationsFile}`
const repoUrl = `https://github.com/${owner}/${repository}`
export const deploymentUrl = `${repoUrl}/actions/workflows/deploy-pages.yml`
export const tokenUrl = `https://github.com/settings/personal-access-tokens/new?name=Portfolio+publications&target_name=${owner}&contents=write`
export const collaboratorTokenUrl = 'https://github.com/settings/tokens/new?description=Portfolio+publications&scopes=public_repo'

class GitHubError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message)
  }
}

async function request<T>(path: string, token: string, body?: object): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${api}${path}`, {
      method: body ? 'PUT' : 'GET',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        ...(body && { 'Content-Type': 'application/json' }),
      },
      body: body && JSON.stringify(body),
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      signal: AbortSignal.timeout(20_000),
    })
  } catch {
    throw new Error('Не удалось связаться с GitHub. Проверьте соединение и повторите попытку.')
  }

  if (!response.ok) {
    const messages: Record<number, string> = {
      401: 'GitHub не принял ключ. Проверьте его или создайте новый.',
      403: 'GitHub отклонил запрос. Проверьте права ключа на запись в репозиторий и правила ветки main.',
      404: 'Файл публикаций не найден. Проверьте доступ к репозиторию и первый деплой админки.',
      409: 'Публикации уже изменены в другой сессии. Скопируйте свои правки и перезагрузите страницу, чтобы получить свежую версию.',
      422: 'GitHub не принял изменения. Проверьте правила записи в ветку main.',
      429: 'GitHub временно ограничил запросы. Повторите попытку позже.',
    }
    throw new GitHubError(response.status, messages[response.status] ?? `Ошибка GitHub (${response.status}). Повторите попытку.`)
  }

  return response.json()
}

export interface Snapshot {
  sha: string
  publications: Publication[]
}

export async function loadPublications(token: string): Promise<Snapshot> {
  const { content, sha, encoding } = await request<{ content: string; sha: string; encoding: string }>(
    `${file}?ref=${branch}`, token,
  )

  if (encoding !== 'base64' || typeof content !== 'string' || typeof sha !== 'string') {
    throw new Error('GitHub вернул файл публикаций в неподдерживаемом формате.')
  }

  try {
    const bytes = Uint8Array.from(atob(content), (character) => character.charCodeAt(0))
    return { sha, publications: readPublications(new TextDecoder('utf-8', { fatal: true }).decode(bytes)) }
  } catch {
    throw new Error('Не удалось прочитать файл публикаций. Проверьте его формат в репозитории.')
  }
}

export async function connect(enteredLogin: string, token: string) {
  const [{ login }, { permissions }] = await Promise.all([
    request<{ login: string }>('/user', token),
    request<{ permissions?: { push?: boolean } }>(repo, token),
  ])
  if (login.toLowerCase() !== enteredLogin.toLowerCase()) {
    throw new Error('Введённый логин не соответствует ключу GitHub.')
  }
  if (!permissions?.push) throw new Error('У этого аккаунта нет права записи в репозиторий портфолио.')

  const snapshot = await loadPublications(token)
  return { login, snapshot }
}

export async function publish(token: string, sha: string, publications: Publication[]): Promise<Snapshot> {
  const source = `${JSON.stringify(publications, null, 2)}\n`
  readPublications(source)
  const bytes = new TextEncoder().encode(source)

  if (bytes.length > 1_000_000) throw new Error('Файл публикаций слишком большой для сохранения через редактор.')

  let binary = ''
  for (let index = 0; index < bytes.length; index += 8_192) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 8_192))
  }

  const update = await request<{ content: { sha: string } }>(file, token, {
    branch,
    sha,
    message: 'Update portfolio publications',
    content: btoa(binary),
  }).catch(async (error: unknown) => {
    if (!(error instanceof GitHubError) || error.status !== 409) throw error

    // The response to a successful write can be lost. Reuse its revision when the file already matches.
    const latest = await loadPublications(token).catch(() => null)
    if (latest && JSON.stringify(latest.publications) === JSON.stringify(publications)) {
      return { content: { sha: latest.sha } }
    }
    throw error
  })

  return { sha: update.content.sha, publications }
}
