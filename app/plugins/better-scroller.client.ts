import { isNavigationFailure, NavigationFailureType } from 'vue-router'
import { createRouterScroller } from 'vue-router-better-scroller'

interface ScrollPositionCoordinates {
  behavior?: ScrollOptions['behavior']
  left?: number
  top?: number
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(
    createRouterScroller({
      selectors: {
        '#scroll-container': ({ to, from, type, savedPosition }) => {
          // A navigation within the page, such as to an anchor, renders no page to wait for.
          if (to.path === from.path) {
            // A failed navigation leaves the current route in place; the `afterEach` below
            // scrolls for the one that fails as a duplicate.
            if (to !== nuxtApp.$router.currentRoute.value) return false
            if (type === 'history') return savedPosition ?? false
            scrollToAnchor(to.hash)
            return false
          }

          return new Promise<ScrollPositionCoordinates | false>((resolve) => {
            // Wait for `page:finish` so the scroll position is applied only
            // after the page's Suspense boundary has resolved.
            nuxtApp.hooks.hookOnce('page:finish', () => {
              if (type === 'history') {
                resolve(savedPosition || { top: 0, left: 0 })
              } else {
                resolve(scrollToAnchor(to.hash) ? false : { top: 0, left: 0 })
              }
            })
          })
        },
      },
    }),
  )

  // Vue Router fails a re-click on the current URL as a duplicate navigation, which the scroller
  // skips or, with its own `vue-router` copy, answers with the saved position.
  nuxtApp.$router.afterEach((to, _from, failure) => {
    if (isNavigationFailure(failure, NavigationFailureType.duplicated)) scrollToAnchor(to.hash)
  })
})

function scrollToAnchor(hash: string) {
  const target = hash ? document.getElementById(hash.slice(1)) : null
  target?.scrollIntoView()
  return target !== null
}
