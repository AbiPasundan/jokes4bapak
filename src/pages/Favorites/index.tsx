import { Box, Card, CardContent, Typography, IconButton, Tooltip, Grid } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageContainer } from '@/components/layout/PageContainer'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { EmptyState } from '@/components/ui/EmptyState'
import { useFavorites } from '@/hooks/useRandomJoke'
import { ROUTES } from '@/constants'
import { jokeCardVariants, fadeInUp } from '@/animations'
import { Delete, ContentCopy, Share } from '@mui/icons-material'
import { toast } from 'sonner'

export function Favorites() {
  const navigate = useNavigate()
  const { favorites, removeFavorite } = useFavorites()

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast.success('Jokes berhasil disalin! 😂')
    } catch {
      toast.error('Gagal menyalin jokes')
    }
  }

  const handleShare = async (text: string) => {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Jokes2Bapak', text })
      } else {
        await navigator.clipboard.writeText(text)
        toast.success('Jokes berhasil disalin untuk dibagikan! 📤')
      }
    } catch {
      toast.error('Gagal membagikan jokes')
    }
  }

  if (favorites.length === 0) {
    return (
      <PageContainer>
        <EmptyState
          icon="⭐"
          title="Belum ada jokes favorit"
          description="Simpan jokes favorit kamu supaya bisa dibaca lagi kapan saja!"
          actionLabel="Cari Jokes"
          onAction={() => navigate(ROUTES.HOME)}
        />
      </PageContainer>
    )
  }

  return (
    <PageContainer>
      <SectionHeader
        title="⭐ Favorit"
        subtitle={`${favorites.length} jokes tersimpan`}
      />

      <Grid container spacing={3}>
        {favorites.map((joke, index) => (
          <Grid size={{ xs: 12, md: 6 }} key={joke.id}>
            <motion.div
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: index * 0.05 }}
            >
              <Card
                component={motion.div}
                variants={jokeCardVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <CardContent>
                  <Typography
                    variant="body1"
                    sx={{ mb: 2, lineHeight: 1.7, fontSize: '1.05rem' }}
                  >
                    {joke.text}
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                      gap: 0.5,
                      pt: 1,
                      borderTop: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Tooltip title="Salin">
                      <IconButton size="small" onClick={() => handleCopy(joke.text)}>
                        <ContentCopy fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Bagikan">
                      <IconButton size="small" onClick={() => handleShare(joke.text)}>
                        <Share fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Hapus dari favorit">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => removeFavorite(joke.id)}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  )
}
