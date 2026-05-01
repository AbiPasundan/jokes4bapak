import { QueryProvider } from './QueryProvider'
import { ThemeModeProvider } from './ThemeModeProvider'
import { AppThemeProvider } from './ThemeProvider'
import { type ReactNode } from 'react'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <ThemeModeProvider>
        <AppThemeProvider>
          {children}
        </AppThemeProvider>
      </ThemeModeProvider>
    </QueryProvider>
  )
}
