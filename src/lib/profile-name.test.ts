// SPDX-FileCopyrightText: 2026 Jean-Cyril Poiraud <jclgms@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-only
import { describe, expect, it } from 'vitest'
import { cleanProfileName, normalizeProfileName } from './profile-name'

describe('noms de profils', () => {
  it('nettoie les espaces', () => {
    expect(cleanProfileName('  Jean   Cyrille ')).toBe('Jean Cyrille')
  })

  it('compare sans tenir compte de la casse', () => {
    expect(normalizeProfileName(' Julie ')).toBe(normalizeProfileName('julie'))
    expect(normalizeProfileName('JULIE')).toBe('julie')
  })
})
