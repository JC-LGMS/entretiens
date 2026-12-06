// SPDX-FileCopyrightText: 2026 Jean-Cyril Poiraud <jclgms@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-only
export function shouldShowNotification(profileId: string | null, muted: boolean): boolean {
  return profileId !== null && profileId !== '' && !muted
}
