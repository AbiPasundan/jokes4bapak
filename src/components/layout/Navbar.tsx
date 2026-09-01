import { AppBar, Toolbar, Typography, Box, Container } from '@mui/material'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { ROUTES } from '@/constants'
import { fadeInDown } from '@/animations'

const navItems = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Trending', path: ROUTES.TRENDING },
  { label: 'Kategori', path: ROUTES.CATEGORIES },
  { label: 'Favorit', path: ROUTES.FAVORITES },
]

const isRouteActive = (pathname: string, itemPath: string): boolean => {
  if (itemPath === ROUTES.CATEGORIES) {
    return pathname === itemPath || pathname.startsWith(`${itemPath}/`)
  }
  return pathname === itemPath
}

export function Navbar() {
  const location = useLocation()

  return (
    <motion.div variants={fadeInDown} initial="initial" animate="animate">
      <AppBar position="sticky">
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 1, sm: 0 } }}>
            <Link to={ROUTES.HOME} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography sx={{ fontSize: '1.5rem' }}>😂</Typography>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #F5A623, #FF6B6B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.02em',
                }}
              >
                Jokes2Bapak
              </Typography>
            </Link>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
              {navItems.map((item) => {
                const isActive = isRouteActive(location.pathname, item.path)
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    style={{ textDecoration: 'none' }}
                  >
                    <Box
                      sx={{
                        px: 2,
                        py: 1,
                        borderRadius: '10px',
                        color: isActive ? 'primary.main' : 'text.secondary',
                        fontWeight: isActive ? 700 : 500,
                        bgcolor: isActive ? 'primary.main' + '18' : 'transparent',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          color: 'primary.main',
                          bgcolor: 'primary.main' + '10',
                        },
                      }}
                    >
                      {item.label}
                    </Box>
                  </Link>
                )
              })}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ThemeToggle />
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </motion.div>
  )
}
