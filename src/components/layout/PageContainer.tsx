import { Box, Container } from '@mui/material'
import { motion } from 'framer-motion'
import { pageTransition } from '@/animations'

interface PageContainerProps {
  children: React.ReactNode
}

export function PageContainer({ children }: PageContainerProps) {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Box
        sx={{
          minHeight: 'calc(100svh - 64px)',
          py: { xs: 3, sm: 4, md: 5 },
        }}
      >
        <Container maxWidth="lg">{children}</Container>
      </Box>
    </motion.div>
  )
}
