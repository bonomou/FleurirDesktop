export type ThemeMode = 'dark' | 'light'

const STORAGE_KEY = 'fleurir.desktop.theme'

const THEME_EVENT = 'fleurir:theme-changed'

function notifyThemeChanged(): void {
  window.dispatchEvent(new Event(THEME_EVENT))
}

export function setTheme(theme: ThemeMode): void {
  applyTheme(theme)
  storeTheme(theme)
  notifyThemeChanged()
}

export function getStoredTheme(): ThemeMode {
  return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark'
}

export function subscribeTheme(listener: () => void): () => void {
  window.addEventListener(THEME_EVENT, listener)
  window.addEventListener('storage', listener)
  return () => {
    window.removeEventListener(THEME_EVENT, listener)
    window.removeEventListener('storage', listener)
  }
}

export function applyTheme(theme: ThemeMode): void {
  if (theme === 'light') {
    document.documentElement.dataset.theme = 'light'
  } else {
    delete document.documentElement.dataset.theme
  }
}

export function applyStoredTheme(): ThemeMode {
  const theme = getStoredTheme()
  applyTheme(theme)
  return theme
}

export function storeTheme(theme: ThemeMode): void {
  localStorage.setItem(STORAGE_KEY, theme)
}

export function changeTheme(): void {
  setTheme(getStoredTheme() === 'light' ? 'dark' : 'light')
}
