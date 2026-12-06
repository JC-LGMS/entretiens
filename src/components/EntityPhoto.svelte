<!-- SPDX-FileCopyrightText: 2026 Jean-Cyril Poiraud <jclgms@gmail.com> -->
<!-- SPDX-License-Identifier: AGPL-3.0-only -->
<script lang="ts">
  import { onMount } from 'svelte'
  import { getPhotoBlob } from '../lib/photos'
  import { KINDS, type Kind } from '../lib/types'

  let {
    entityId,
    photoPath,
    kind,
    alt,
    zoomable = false
  }: { entityId: string; photoPath: string | null; kind: Kind; alt: string; zoomable?: boolean } =
    $props()

  let url = $state<string | null>(null)
  let zoom = $state(false)
  let pushed = false
  const emoji = $derived(KINDS.find((k) => k.value === kind)?.emoji ?? '📦')

  onMount(() => {
    const onPopState = () => {
      if (zoom) {
        zoom = false
        pushed = false
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  })

  $effect(() => {
    const id = entityId
    const path = photoPath
    let cancelled = false
    let made: string | null = null
    url = null
    zoom = false

    void getPhotoBlob(id, path).then((blob) => {
      if (cancelled || !blob) return
      made = URL.createObjectURL(blob)
      url = made
    })

    return () => {
      cancelled = true
      if (made) URL.revokeObjectURL(made)
    }
  })

  function open() {
    if (!url || zoom) return
    zoom = true
    history.pushState({ lightbox: true }, '', location.href)
    pushed = true
  }

  function close() {
    if (!zoom) return
    zoom = false
    if (pushed) {
      pushed = false
      history.back()
    }
  }

  function onkeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') close()
  }
</script>

<svelte:window {onkeydown} />

{#if zoomable && url}
  <button
    type="button"
    class="thumb thumb-button"
    onclick={open}
    aria-label={`Agrandir la photo : ${alt}`}
  >
    <img src={url} {alt} />
  </button>
{:else}
  <div class="thumb">
    {#if url}
      <img src={url} {alt} />
    {:else}
      <span aria-hidden="true">{emoji}</span>
    {/if}
  </div>
{/if}

{#if zoom && url}
  <div class="lightbox" role="dialog" aria-modal="true" aria-label={alt}>
    <button class="lightbox-backdrop" aria-label="Fermer" onclick={close}></button>
    <img src={url} {alt} />
    <button class="btn icon-btn lightbox-close" aria-label="Fermer" onclick={close}>✕</button>
  </div>
{/if}
