export function useAppState() {
  return useState('app.state', () => ({
    nav: { isOpen: false },
  }))
}
