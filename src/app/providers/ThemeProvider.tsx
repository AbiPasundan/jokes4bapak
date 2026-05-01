import { useMemo, type ReactNode } from 'react'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import { createAppTheme } from '@/theme'
import { useThemeMode } from './themeContext'

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const { mode } = useThemeMode()

  const theme = useMemo(() => createTheme(createAppTheme(mode)), [mode])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
