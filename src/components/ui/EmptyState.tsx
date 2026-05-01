import { Box, Typography, Button } from '@mui/material'
import { motion } from 'framer-motion'
import { fadeInUp } from '@/animations'

interface EmptyStateProps {
  icon: string
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <motion.div variants={fadeInUp} initial="initial" animate="animate">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          py: 8,
          px: 4,
          textAlign: 'center',
        }}
      >
        <Typography sx={{ fontSize: '4rem', mb: 2 }}>{icon}</Typography>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 320 }}>
          {description}
        </Typography>
        {actionLabel && onAction && (
          <Button variant="contained" onClick={onAction} size="large">
            {actionLabel}
          </Button>
        )}
      </Box>
    </motion.div>
  )
}
