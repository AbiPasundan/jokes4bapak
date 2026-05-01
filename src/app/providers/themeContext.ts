import { createContext, useContext } from 'react'

type Mode = 'light' | 'dark'

interface ThemeContextType {
  mode: Mode
  toggleMode: () => void
}

export const ThemeContext = createContext<ThemeContextType>({
  mode: 'light',
  toggleMode: () => {},
})

export const useThemeMode = () => useContext(ThemeContext)
