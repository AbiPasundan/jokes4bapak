import { Card, CardContent, Typography, Box, IconButton, Tooltip } from '@mui/material'
import { motion } from 'framer-motion'
import { Share, Favorite, FavoriteBorder } from '@mui/icons-material'
import { jokeCardVariants, fadeInUp } from '@/animations'
import { shareJoke } from '@/utils/share'
import type { TrendingJoke } from '@/types'
import { formatDistanceToNow } from 'date-fns'
import { id as idLocale } from 'date-fns/locale'

interface TrendingCardProps {
  joke: TrendingJoke
  isFavorite: boolean
  onToggleFavorite: () => void
  index?: number
}

export function TrendingCard({ joke, isFavorite, onToggleFavorite, index = 0 }: TrendingCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      transition={{ delay: index * 0.08 }} >
      <Card
        component={motion.div}
        variants={jokeCardVariants}
        whileHover="hover"
        whileTap="tap" >
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Typography variant="caption" color="text.secondary">
              {formatDistanceToNow(new Date(joke.created_at), { addSuffix: true, locale: idLocale })}
            </Typography>
          </Box>

          <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.7, fontSize: '1.05rem' }}>
            {joke.konten}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pt: 1 }}>
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography variant="caption" color="text.secondary">⭐ {Math.floor(joke.score)}</Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Tooltip title="Share">
                <IconButton size="small" onClick={() => shareJoke(joke.konten)}>
                  <Share fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title={isFavorite ? 'Hapus favorit' : 'Tambah favorit'}>
                <IconButton size="small" onClick={onToggleFavorite}>
                  {isFavorite ? (
                    <Favorite fontSize="small" color="error" />
                  ) : (
                    <FavoriteBorder fontSize="small" />
                  )}
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  )
}
