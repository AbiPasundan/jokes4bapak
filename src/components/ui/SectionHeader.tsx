import { Typography, Box, type SxProps, type Theme } from '@mui/material'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
  sx?: SxProps<Theme>
}

export function SectionHeader({ title, subtitle, action, sx }: SectionHeaderProps) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', mb: 3, ...sx }}>
      <Box>
        <Typography variant="h4" component="h2" gutterBottom>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </Box>
      {action && <Box>{action}</Box>}
    </Box>
  )
}
