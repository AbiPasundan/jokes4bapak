import { Card, CardContent, Typography, Box, Skeleton, Chip } from '@mui/material'
import { motion, AnimatePresence } from 'framer-motion'
import { jokeCardVariants } from '@/animations'
import type { Joke } from '@/types'

interface JokeCardProps {
  joke: Joke | null
  isLoading: boolean
}

export function JokeCard({ joke, isLoading }: JokeCardProps) {
  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div key="loading" variants={jokeCardVariants} initial="initial" animate="animate">
          <Card>
            <CardContent sx={{ py: 5 }}>
              <Skeleton
                variant="text"
                width="100%"
                height={28}
                sx={{ mb: 1 }}
              />
              <Skeleton
                variant="text"
                width="85%"
                height={28}
                sx={{ mb: 1 }}
              />
              <Skeleton
                variant="text"
                width="60%"
                height={28}
              />
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                <Chip label="Loading..." size="small" />
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      ) : joke ? (
        <motion.div
          key={joke.id}
          variants={jokeCardVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          whileHover="hover"
          whileTap="tap"
        >
          <Card
            sx={(theme) => ({
              background:
                theme.palette.mode === 'light'
                  ? `linear-gradient(135deg, ${theme.palette.background.paper} 0%, #FFECC7 100%)`
                  : `linear-gradient(135deg, ${theme.palette.background.paper} 0%, #2A2533 100%)`,
              border: '1.5px solid',
              borderColor:
                theme.palette.mode === 'light' ? '#F5A62380' : '#FFB84D4D',
              boxShadow:
                theme.palette.mode === 'light'
                  ? '0 10px 30px rgba(245, 166, 35, 0.16), 0 2px 10px rgba(45, 45, 58, 0.08)'
                  : '0 10px 30px rgba(0, 0, 0, 0.35)',
            })}
          >
            <CardContent sx={{ py: { xs: 4, sm: 5, md: 6 } }}>
              <Typography
                variant="h5"
                component="p"
                color="text.primary"
                sx={{
                  fontWeight: 500,
                  lineHeight: 1.6,
                  letterSpacing: '-0.01em',
                  fontSize: { xs: '1.125rem', sm: '1.25rem', md: '1.5rem' },
                  textAlign: 'center',
                }}
              >
                {joke.text}
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                <Chip
                  label="Jokes Bapak-bapak"
                  size="small"
                  sx={{
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    fontWeight: 600,
                    borderRadius: '8px',
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          key="empty"
          variants={jokeCardVariants}
          initial="initial"
          animate="animate"
        >
          <Card sx={{ py: 6, textAlign: 'center' }}>
            <CardContent>
              <Typography sx={{ fontSize: '3rem', mb: 2 }}>🎭</Typography>
              <Typography variant="h6" color="text.primary" sx={{ fontWeight: 500 }}>
                Tekan tombol di bawah untuk mendapatkan jokes!
              </Typography>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
