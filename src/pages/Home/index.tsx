import { Box, Typography, Container } from '@mui/material'
import { motion } from 'framer-motion'
import { JokeCard } from '@/components/jokes/JokeCard'
import { JokeActions } from '@/components/jokes/JokeActions'
import { FloatingCTAButton } from '@/components/ui/FloatingCTAButton'
import { useRandomJoke, useFavorites } from '@/hooks'
import { staggerContainer, fadeInUp } from '@/animations'
import BoltIcon from '@mui/icons-material/Bolt'

export function Home() {
  const { joke, isLoading, fetchJoke } = useRandomJoke()
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()

  const handleToggleFavorite = () => {
    if (!joke) return
    if (isFavorite(joke.id)) {
      removeFavorite(joke.id)
    } else {
      addFavorite(joke)
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, sm: 5, md: 6 } }}>
      <motion.div variants={staggerContainer} initial="initial" animate="animate">
        <motion.div variants={fadeInUp}>
          <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.25rem', sm: '3rem', md: '3.5rem' },
                mb: 2,
                background: 'linear-gradient(135deg, #F5A623 0%, #FF6B6B 50%, #C3A6FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.03em',
              }}
            >
              Jokes2Bapak
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ fontSize: { xs: '1rem', sm: '1.125rem' }, maxWidth: 480, mx: 'auto' }}
            >
              Koleksi jokes bapak-bapak terlengkap. Bikin ngakak setiap hari! 😂
            </Typography>
          </Box>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <JokeCard joke={joke} isLoading={isLoading} />
        </motion.div>

        <JokeActions
          joke={joke}
          isFavorite={joke ? isFavorite(joke.id) : false}
          onToggleFavorite={handleToggleFavorite}
          onFetchNew={fetchJoke}
        />
      </motion.div>

      {!joke && !isLoading && (
        <FloatingCTAButton
          icon={<BoltIcon />}
          onClick={fetchJoke}
          variant="contained"
        >
          Mulai Ngakak!
        </FloatingCTAButton>
      )}
    </Container>
  )
}
