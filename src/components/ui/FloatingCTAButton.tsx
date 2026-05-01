import { Button, type ButtonProps } from '@mui/material'
import { motion } from 'framer-motion'
import { floatingButtonVariants } from '@/animations'

interface FloatingCTAButtonProps extends ButtonProps {
  icon?: React.ReactNode
}

export function FloatingCTAButton({ icon, children, ...props }: FloatingCTAButtonProps) {
  return (
    <motion.div
      variants={floatingButtonVariants}
      initial="idle"
      whileHover="hover"
      whileTap="tap"
      style={{ position: 'fixed', bottom: 32, right: 32, zIndex: 1000 }}
      className="floating-cta"
    >
      <Button
        variant="contained"
        size="large"
        startIcon={icon}
        sx={{
          borderRadius: '20px',
          px: 4,
          py: 1.5,
          boxShadow: '0 8px 32px rgba(245, 166, 35, 0.4)',
          background: 'linear-gradient(135deg, #F5A623 0%, #FF8B4D 100%)',
        }}
        {...props}
      >
        {children}
      </Button>
    </motion.div>
  )
}
