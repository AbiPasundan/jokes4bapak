import { Box, IconButton, Tooltip, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { ContentCopy, Share, Favorite, FavoriteBorder, Refresh } from '@mui/icons-material'
import { toast } from 'sonner'
import { buttonHover, buttonTap } from '@/animations'
import type { Joke } from '@/types'

interface JokeActionsProps {
  joke: Joke | null
  isFavorite: boolean
  onToggleFavorite: () => void
  onFetchNew: () => void
}

export function JokeActions({ joke, isFavorite, onToggleFavorite, onFetchNew }: JokeActionsProps) {
  const handleCopy = async () => {
    if (!joke) return
    try {
      await navigator.clipboard.writeText(joke.text)
      toast.success('Jokes berhasil disalin! 😂')
    } catch {
      toast.error('Gagal menyalin jokes')
    }
  }

  const handleShare = async () => {
    if (!joke) return
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Jokes2Bapak',
          text: joke.text,
        })
      } else {
        await navigator.clipboard.writeText(joke.text)
        toast.success('Jokes berhasil disalin untuk dibagikan! 📤')
      }
    } catch {
      toast.error('Gagal membagikan jokes')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
          mt: 3,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Tooltip title="Salin Jokes">
            <motion.div whileHover={buttonHover} whileTap={buttonTap}>
              <IconButton
                onClick={handleCopy}
                disabled={!joke}
                size="large"
                sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider' }}
              >
                <ContentCopy />
              </IconButton>
            </motion.div>
          </Tooltip>

          <Tooltip title="Bagikan">
            <motion.div whileHover={buttonHover} whileTap={buttonTap}>
              <IconButton
                onClick={handleShare}
                disabled={!joke}
                size="large"
                sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider' }}
              >
                <Share />
              </IconButton>
            </motion.div>
          </Tooltip>

          <Tooltip title={isFavorite ? 'Hapus Favorit' : 'Tambah Favorit'}>
            <motion.div whileHover={buttonHover} whileTap={buttonTap}>
              <IconButton
                onClick={onToggleFavorite}
                disabled={!joke}
                size="large"
                sx={{
                  bgcolor: isFavorite ? 'error.main' + '18' : 'background.paper',
                  border: '1px solid',
                  borderColor: isFavorite ? 'error.main' + '44' : 'divider',
                }}
              >
                {isFavorite ? (
                  <Favorite color="error" />
                ) : (
                  <FavoriteBorder />
                )}
              </IconButton>
            </motion.div>
          </Tooltip>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <motion.div whileHover={buttonHover} whileTap={buttonTap}>
            <IconButton
              onClick={onFetchNew}
              size="large"
              sx={{
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                '&:hover': { bgcolor: 'primary.dark' },
                p: 2,
              }}
            >
              <Refresh />
            </IconButton>
          </motion.div>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
            Jokes Baru
          </Typography>
        </Box>
      </Box>
    </motion.div>
  )
}
