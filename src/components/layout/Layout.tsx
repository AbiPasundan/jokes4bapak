import { Box } from '@mui/material'
import { Navbar } from './Navbar'
import { MobileBottomNav } from './MobileBottomNav'

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100svh' }}>
      <Navbar />
      <Box component="main" sx={{ flex: 1, pb: { xs: '80px', md: 0 } }}>
        {children}
      </Box>
      <Box
        component="footer"
        sx={{
          py: 3,
          textAlign: 'center',
          borderTop: '1px solid',
          borderColor: 'divider',
          display: { xs: 'none', md: 'block' },
        }}
      >
        <Box
          sx={{
            color: 'text.secondary',
            fontSize: '0.875rem',
          }}
        >
          © 2026 Jokes2Bapak — Made with 😂 for Bapak-bapak Indonesia
        </Box>
      </Box>
      <MobileBottomNav />
    </Box>
  )
}
