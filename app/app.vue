<script setup lang="ts">
import henriettaUrl from '~/assets/fonts/VCHenrietta-Regular.woff2?url'
import henriettaCondensedUrl from '~/assets/fonts/VCHenriettaCondensed-Regular.woff2?url'

import '~/assets/css/main.css'
import '~/assets/css/prose.css'
import '~/assets/css/prose-overrides.css'

import '~/assets/fonts/Fraunces.css'
import '~/assets/fonts/Henrietta.css'
import '~/assets/fonts/HenriettaCondensed.css'

const appState = useAppState()

if (import.meta.server) {
  useHead({
    htmlAttrs: {
      class: 'min-w-[320px] bg-primary-700',
      lang: 'de',
    },
    link: [
      {
        rel: 'icon',
        href: '/favicon.png',
        type: 'image/png',
        sizes: '32x32',
      },
      ...[henriettaUrl, henriettaCondensedUrl].map((href) => ({
        rel: 'preload' as const,
        href,
        as: 'font' as const,
        type: 'font/woff2' as const,
        crossorigin: 'anonymous' as const,
      })),
    ],
    meta: [
      {
        name: 'theme-color',
        content: '#3A455B',
      },
    ],
  })
}
</script>

<template>
  <NuxtLoadingIndicator color="#5A6B8D" />
  <NuxtRouteAnnouncer />

  <a
    href="#main-content"
    :inert="appState.nav.isOpen"
    class="sr-only focus:text-xl focus:text-primary-700 focus:font-heading-condensed focus:left-6 focus:top-6 focus:fixed focus:z-50 focus:not-sr-only focus:text-underline"
  >
    Zum Inhalt springen
  </a>

  <!-- The fixed layer keeps the page color in the frame when iOS bounces past the end. -->
  <div
    class="m-[var(--frame-width)] bg-secondary-200 min-h-[var(--content-height)] relative overflow-x-clip print:m-0 before:bg-secondary-200 before:content-[''] before:inset-[var(--frame-width)] before:fixed print:before:inset-0 before:-z-1"
  >
    <AppHeader />

    <main id="main-content" tabindex="-1" :inert="appState.nav.isOpen">
      <NuxtPage />
    </main>

    <AppFooter :inert="appState.nav.isOpen" />
  </div>

  <!-- iOS Safari fills the area behind its bars with the background color of a fixed element at the edge. -->
  <div
    class="rounded-3xl pointer-events-none shadow-[0_0_0_3rem_var(--colors-primary-700)] inset-[var(--frame-width)] fixed z-30 after:bg-primary-700 before:bg-primary-700 after:h-[calc(var(--frame-width)+3rem)] before:h-[calc(var(--frame-width)+3rem)] print:hidden after:content-[''] before:content-[''] after:inset-x-0 before:inset-x-0 after:fixed before:fixed after:-bottom-12 before:-top-12"
  />

  <div v-show="!appState.nav.isOpen" class="pointer-events-none print:hidden">
    <img
      class="w-[min(10rem,30vw)] bottom-0 right-0 fixed z-30 md:bottom-1 md:right-1"
      src="~/assets/img/dachs-im-rahmen-320.png"
      alt=""
    />
  </div>
</template>
