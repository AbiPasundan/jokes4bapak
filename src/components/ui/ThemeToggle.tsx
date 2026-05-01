import { IconButton, Tooltip } from '@mui/material'
import { motion } from 'framer-motion'
import { Brightness4, Brightness7 } from '@mui/icons-material'
import { buttonHover, buttonTap } from '@/animations'
import { useThemeMode } from '@/app/providers/themeContext'

export function ThemeToggle() {
  const { mode, toggleMode } = useThemeMode()

  return (
    <Tooltip title={mode === 'light' ? 'Mode Gelap' : 'Mode Terang'}>
      <motion.div whileHover={buttonHover} whileTap={buttonTap}>
        <IconButton onClick={toggleMode} color="inherit" size="medium">
          {mode === 'light' ? <Brightness4 /> : <Brightness7 />}
        </IconButton>
      </motion.div>
    </Tooltip>
  )
}
