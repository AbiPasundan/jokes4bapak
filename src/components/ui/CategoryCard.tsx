import { Card, CardContent, Typography, Box } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { fadeInUp, jokeCardVariants } from '@/animations'
import type { Category } from '@/types'

interface CategoryCardProps {
  category: Category
  index?: number
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const navigate = useNavigate()

  return (
    <motion.div
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      transition={{ delay: index * 0.05 }}
    >
      <Card
        sx={{
          cursor: 'pointer',
          height: '100%',
          background: `linear-gradient(135deg, ${category.color}22 0%, ${category.color}08 100%)`,
          borderColor: `${category.color}44`,
        }}
        component={motion.div}
        variants={jokeCardVariants}
        whileHover="hover"
        whileTap="tap"
        onClick={() => navigate(`/categories/${category.id}`)}
      >
        <CardContent>
          <Typography sx={{ fontSize: '2.5rem', mb: 1 }}>{category.icon}</Typography>
          <Typography variant="h6" sx={{ fontWeight: 700 }} gutterBottom>
            {category.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {category.description}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: category.color,
              }}
            />
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              {category.jokeCount} jokes
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  )
}
