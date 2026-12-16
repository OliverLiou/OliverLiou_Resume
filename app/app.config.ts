export default defineAppConfig({
  ui: {
    colors: {
      primary: 'steel',
      neutral: 'neutral',
    },
    button: {
      slots: {
        base: 'font-medium',
      },
    },
    tooltip: {
      slots: {
        content: 'font-mono text-xs',
      },
    },
    toast: {
      slots: {
        title: 'text-sm font-medium',
      },
    },
  },
})
