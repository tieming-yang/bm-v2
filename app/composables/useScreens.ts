import type { NavigationMenuItem } from '@nuxt/ui'

export function useScreens() {
  const route = useRoute()

  return computed<NavigationMenuItem[]>(() => [
    {
      label: 'play',
      to: '/play',
      icon: 'i-lucide-book-open',
      active: route.path.startsWith('/play')
    },
    {
      label: 'home',
      to: '/',
      icon: 'i-lucide-home',
      active: route.path === '/'
    }
  ])
}
