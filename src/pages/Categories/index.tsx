import { Grid } from '@mui/material'
import { PageContainer } from '@/components/layout/PageContainer'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { CategoryCard } from '@/components/ui/CategoryCard'
import { CATEGORIES } from '@/constants'

export function Categories() {
  return (
    <PageContainer>
      <SectionHeader
        title="📂 Kategori"
        subtitle="Pilih kategori jokes sesuai mood kamu"
      />

      <Grid container spacing={3}>
        {CATEGORIES.map((category, index) => (
          <Grid key={category.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <CategoryCard category={category} index={index} />
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  )
}
