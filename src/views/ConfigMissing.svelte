<!-- SPDX-FileCopyrightText: 2026 Jean-Cyril Poiraud <jclgms@gmail.com> -->
<!-- SPDX-License-Identifier: AGPL-3.0-only -->

<script lang="ts"></script>

<div class="login-wrap">
  <div class="card login-card stack">
    <div class="logo" aria-hidden="true">
      <img src="/icons/icon-192.png" alt="" />
    </div>
    <h1>Configuration requise</h1>
    <p class="muted">
      Créez un fichier <code>.env</code> à la racine avec les valeurs de votre projet Supabase, puis
      relancez l'application.
    </p>
    <pre class="notice" style="overflow-x:auto;margin:0">VITE_SUPABASE_URL=…
VITE_SUPABASE_ANON_KEY=…
VITE_WORKSPACE_EMAIL=…
VITE_VAPID_PUBLIC_KEY=…</pre>
    <p class="muted">Le détail de l'installation est dans le fichier <code>README.md</code>.</p>
  </div>
</div>
