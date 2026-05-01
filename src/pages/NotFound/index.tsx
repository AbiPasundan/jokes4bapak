import { Box, Typography, Button, Chip, Container } from '@mui/material'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import SentimentDissatisfiedRoundedIcon from '@mui/icons-material/SentimentDissatisfiedRounded'
import { ROUTES } from '@/constants'
import { fadeInUp, fadeInScale, staggerContainer } from '@/animations'

const trendingTags = [
  { label: '#Receh', color: '#2ED573' },
  { label: '#Garing', color: '#FFA502' },
  { label: '#BapakPunya', color: '#D4891A' },
]

export function NotFound() {
  return (
    <Box
      sx={{
        minHeight: 'calc(100svh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 4, md: 0 },
      }}
    >
      {/* Large floating "?" background decoration */}
      <Typography
        component={motion.span}
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 }}
        sx={{
          position: 'absolute',
          bottom: { xs: 20, md: 40 },
          right: { xs: 20, md: 80 },
          fontSize: { xs: '12rem', md: '20rem' },
          fontWeight: 900,
          color: 'divider',
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        ?
      </Typography>

      {/* Sad face decoration - top left area */}
      <Box
        component={motion.div}
        initial={{ opacity: 0, x: -40, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        sx={{
          position: 'absolute',
          top: { xs: 16, md: 40 },
          left: { xs: 16, md: 60 },
          zIndex: 0,
        }}
      >
        <SentimentDissatisfiedRoundedIcon
          sx={{
            fontSize: { xs: 72, md: 100 },
            color: 'divider',
          }}
        />
      </Box>

      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* 404 number */}
          <motion.div variants={fadeInScale}>
            <Typography
              variant="h1"
              sx={{
                textAlign: 'center',
                fontWeight: 900,
                fontSize: { xs: '5rem', sm: '6rem', md: '7rem' },
                background: 'linear-gradient(135deg, #F5A623, #FF6B6B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1,
                mb: 2,
                letterSpacing: '-0.04em',
              }}
            >
              404
            </Typography>
          </motion.div>

          {/* Main heading */}
          <motion.div variants={fadeInUp}>
            <Typography
              variant="h3"
              sx={{
                textAlign: 'center',
                fontWeight: 800,
                color: 'text.primary',
                mb: 2,
                fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
                lineHeight: 1.2,
              }}
            >
              Waduh, Jokesnya Gak Ketemu!
            </Typography>
          </motion.div>

          {/* Subtitle */}
          <motion.div variants={fadeInUp}>
            <Typography
              variant="body1"
              sx={{
                textAlign: 'center',
                color: 'text.secondary',
                maxWidth: 420,
                mx: 'auto',
                mb: 4,
                lineHeight: 1.7,
                fontSize: { xs: '0.95rem', md: '1.05rem' },
              }}
            >
              Mungkin bapak lagi ngopi atau salah alamat. Tenang,
              masih banyak jokes receh lainnya kok.
            </Typography>
          </motion.div>

          {/* Buttons */}
          <motion.div variants={fadeInUp}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                gap: 2,
                flexWrap: 'wrap',
                mb: 5,
              }}
            >
              <Button
                component={Link}
                to={ROUTES.HOME}
                variant="contained"
                size="large"
                startIcon={<HomeRoundedIcon />}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: '14px',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  background: 'linear-gradient(135deg, #F5A623 0%, #FFB84D 100%)',
                  color: '#1A1A2E',
                  boxShadow: '0 4px 16px rgba(245, 166, 35, 0.35)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #E5961A 0%, #F5A623 100%)',
                    boxShadow: '0 6px 24px rgba(245, 166, 35, 0.45)',
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Balik ke Beranda
              </Button>

              <Button
                component={Link}
                to={ROUTES.TRENDING}
                variant="outlined"
                size="large"
                startIcon={<SearchRoundedIcon />}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: '14px',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  borderColor: 'divider',
                  borderWidth: 2,
                  color: 'text.primary',
                  bgcolor: 'background.paper',
                  '&:hover': {
                    borderColor: 'primary.main',
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    borderWidth: 2,
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Cari Jokes Lain
              </Button>
            </Box>
          </motion.div>

          {/* Trending tags */}
          <motion.div variants={fadeInUp}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography
                variant="caption"
                sx={{
                  color: 'text.disabled',
                  letterSpacing: '0.15em',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  mb: 1.5,
                  display: 'block',
                }}
              >
                Lagi Rame di Grup WA:
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 1.5,
                  flexWrap: 'wrap',
                }}
              >
                {trendingTags.map((tag) => (
                  <Chip
                    key={tag.label}
                    label={tag.label}
                    component={Link}
                    to={ROUTES.CATEGORIES}
                    clickable
                    sx={{
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      px: 1,
                      borderRadius: '10px',
                      border: '2px solid',
                      borderColor: tag.color + '40',
                      bgcolor: tag.color + '14',
                      color: tag.color,
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        bgcolor: tag.color + '28',
                        borderColor: tag.color + '60',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  />
                ))}
              </Box>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  )
}
