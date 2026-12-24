import { onScopeDispose } from 'vue'
import type { NavigationGuard } from 'vue-router'

import { useRouter } from '../composables/router'

// Used in place of the `vue-router` guards when the pages integration is disabled: the
// universal router has no route records, so a guard applies to every navigation.

export const onBeforeRouteLeave = (guard: NavigationGuard): void => {
  const unsubscribe = useRouter().beforeEach((to, from, next) => {
    if (to === from) { return }
    return guard(to, from, next)
  })
  onScopeDispose(unsubscribe)
}

export const onBeforeRouteUpdate = (guard: NavigationGuard): void => {
  const unsubscribe = useRouter().beforeEach(guard)
  onScopeDispose(unsubscribe)
}
