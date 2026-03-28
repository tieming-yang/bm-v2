export default defineAppConfig({
  title: "EZ Dance",
  // https://ui.nuxt.com/docs/getting-started/theme/design-system#extend-colors
  ui: {
    colors: {
      primary: 'blue',
      secondary: 'purple',
      tertiary: 'indigo'
    },
    header: {
      slots: {
        center: 'flex',
      }
    }
  },
})
