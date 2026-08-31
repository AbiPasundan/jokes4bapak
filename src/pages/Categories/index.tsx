import { Grid, Typography } from '@mui/material'
import { PageContainer } from '@/components/layout/PageContainer'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { CategoryCard } from '@/components/ui/CategoryCard'
import { useCategoriesJokesApi } from '@/hooks/useCategoriesJokesApi'

export function Categories() {
  const { categories, isLoading, error } = useCategoriesJokesApi()
  if (isLoading) return <p>Loading...</p>
  if (error) {
    return (
      <PageContainer>
        <Typography color="error">Gagal memuat kategori jokes.</Typography>
      </PageContainer>
    )
  }
  return (
    <PageContainer>
      <SectionHeader
        title="📂 Kategori"
        subtitle="Pilih kategori jokes sesuai mood kamu" />
      <Grid container spacing={3}>
        {categories?.map((category, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={category.id}>
            <CategoryCard category={category} index={index} />
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  )
}
