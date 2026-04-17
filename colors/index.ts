export type ColorScheme = {
  background:    string
  header:        string
  surface:       string
  surfaceAlt:    string
  primary:       string
  text:          string
  textSecondary: string
  alert:         string
  border:        string
}

export const darkTheme: ColorScheme = {
  background:    '#1a1a2e',
  header:        '#242444',
  surface:       '#2a2a4a',
  surfaceAlt:    '#16213e',
  primary:       '#4fc3f7',
  text:          '#ffffff',
  textSecondary: '#a0a0b0',
  alert:         '#ff5252',
  border:        'rgba(79,195,247,0.10)',
}

export const lightTheme: ColorScheme = {
  background:    '#f4f6fb',
  header:        '#ffffff',
  surface:       '#ffffff',
  surfaceAlt:    '#eef1f8',
  primary:       '#1a73e8',
  text:          '#0d0d1a',
  textSecondary: '#6b7280',
  alert:         '#e53935',
  border:        'rgba(26,115,232,0.12)',
}

// backwards-compat default export (dark)
export const colors = darkTheme
