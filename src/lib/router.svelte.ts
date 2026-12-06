// SPDX-FileCopyrightText: 2026 Jean-Cyril Poiraud <jclgms@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-only
export type Route =
  | { name: 'planning' }
  | { name: 'entities' }
  | { name: 'settings' }
  | { name: 'entity'; id: string; actionId?: string }
  | { name: 'profiles' }
  | { name: 'profile'; id: string }
  | { name: 'trash' }

function parse(): Route {
  const hash = location.hash.replace(/^#\/?/, '')
  if (hash === '') return { name: 'planning' }
  if (hash.startsWith('entity/')) {
    const [id, query] = hash.slice('entity/'.length).split('?')
    const actionId = new URLSearchParams(query ?? '').get('action') ?? undefined
    return { name: 'entity', id, actionId }
  }
  if (hash.startsWith('profile/')) return { name: 'profile', id: hash.slice('profile/'.length) }
  if (hash === 'profiles') return { name: 'profiles' }
  if (hash === 'trash') return { name: 'trash' }
  if (hash === 'entities') return { name: 'entities' }
  if (hash === 'settings') return { name: 'settings' }
  return { name: 'planning' }
}

export const route = $state({ current: parse() })

export function navigate(path: string): void {
  location.hash = path
}

window.addEventListener('hashchange', () => {
  route.current = parse()
})
