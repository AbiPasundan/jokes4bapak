import { BottomNavigation, BottomNavigationAction, Paper, Box } from '@mui/material'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import WhatshotRoundedIcon from '@mui/icons-material/WhatshotRounded'
import CategoryRoundedIcon from '@mui/icons-material/CategoryRounded'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@/constants'

const navItems = [
  { label: 'Beranda', path: ROUTES.HOME, icon: <HomeRoundedIcon /> },
  { label: 'Trending', path: ROUTES.TRENDING, icon: <WhatshotRoundedIcon /> },
  { label: 'Kategori', path: ROUTES.CATEGORIES, icon: <CategoryRoundedIcon /> },
  { label: 'Favorit', path: ROUTES.FAVORITES, icon: <FavoriteRoundedIcon /> },
]

const isRouteActive = (pathname: string, itemPath: string): boolean => {
  if (itemPath === ROUTES.CATEGORIES) {
    return pathname === itemPath || pathname.startsWith(`${itemPath}/`)
  }
  return pathname === itemPath
}

export function MobileBottomNav() {
  const location = useLocation()
  const navigate = useNavigate()

  const currentIndex = navItems.findIndex((item) => isRouteActive(location.pathname, item.path))
  const activeIndex = currentIndex === -1 ? false : currentIndex

  return (
    <Paper
      sx={{
        display: { xs: 'block', md: 'none' },
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1200,
        borderRadius: '20px 20px 0 0',
        overflow: 'hidden',
        boxShadow: '0 -4px 24px rgba(0,0,0,0.08)',
      }}
      elevation={8}
    >
      <BottomNavigation
        value={activeIndex}
        onChange={(_event, newValue) => {
          navigate(navItems[newValue].path)
        }}
        showLabels
        sx={{
          height: 68,
          bgcolor: 'background.paper',
          '& .MuiBottomNavigationAction-root': {
            minWidth: 'auto',
            py: 1,
            px: 1.5,
            color: 'text.disabled',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '& .MuiBottomNavigationAction-label': {
              fontSize: '0.7rem',
              fontWeight: 500,
              mt: 0.5,
              transition: 'all 0.3s ease',
              '&.Mui-selected': {
                fontSize: '0.7rem',
                fontWeight: 700,
              },
            },
            '& .MuiSvgIcon-root': {
              fontSize: '1.5rem',
              transition: 'all 0.3s ease',
            },
            '&.Mui-selected': {
              color: '#fff',
              '& .MuiSvgIcon-root': {
                fontSize: '1.6rem',
              },
            },
          },
        }}
      >
        {navItems.map((item) => {
          const isActive = isRouteActive(location.pathname, item.path)
          return (
            <BottomNavigationAction
              key={item.path}
              label={item.label}
              icon={
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...(isActive && {
                      bgcolor: 'transparent',
                    }),
                  }}
                >
                  {item.icon}
                </Box>
              }
              sx={{
                ...(isActive && {
                  bgcolor: '#F5A623',
                  borderRadius: '16px',
                  mx: 0.5,
                  my: 1,
                  color: '#fff !important',
                  boxShadow: '0 4px 16px rgba(245, 166, 35, 0.35)',
                  '& .MuiBottomNavigationAction-label': {
                    color: '#fff',
                  },
                }),
              }}
            />
          )
        })}
      </BottomNavigation>
    </Paper>
  )
}
