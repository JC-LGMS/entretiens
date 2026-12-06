// SPDX-FileCopyrightText: 2026 Jean-Cyril Poiraud <jclgms@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-only
export function cleanProfileName(name: string): string {
  return name.trim().replace(/\s+/g, ' ')
}

export function normalizeProfileName(name: string): string {
  return cleanProfileName(name).toLocaleLowerCase('fr')
}
