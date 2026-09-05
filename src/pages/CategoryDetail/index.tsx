import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Box, Typography, Card, CardContent, Chip, IconButton,
  Tooltip, Button, Grid, CircularProgress, TextField, InputAdornment,
} from '@mui/material'
import { motion } from 'framer-motion'
import { Share, Favorite, FavoriteBorder, ContentCopy, Search, Close } from '@mui/icons-material'
import { toast } from 'sonner'
import { formatDistanceToNow } from 'date-fns'
import { id as idLocale } from 'date-fns/locale'
import { PageContainer } from '@/components/layout/PageContainer'
import { EmptyState } from '@/components/ui/EmptyState'
import { useFavorites } from '@/hooks/useRandomJoke'
import { useCategoriesJokesApi } from '@/hooks/useCategoriesJokesApi'
import { useJokesByCategory } from '@/hooks/useJokesByCategory'
import { useTrendingJokes } from '@/hooks/useTrendingJokes'
import { shareJoke } from '@/utils/share'
import { fadeInUp, jokeCardVariants, staggerContainer } from '@/animations'
import type { Category, Joke, TrendingJoke } from '@/types'

interface FeaturedCategoryJoke {
  joke: Joke
  isTrending: boolean
  score?: number
}

function getFeaturedCategoryJoke(
  jokes: Joke[],
  trendingJokes: TrendingJoke[],
): FeaturedCategoryJoke | null {
  if (jokes.length === 0) return null

  const jokeById = new Map(jokes.map((j) => [j.id, j]))
  for (const trending of trendingJokes) {
    const match = jokeById.get(String(trending.id))
    if (match) {
      return { joke: match, isTrending: true, score: trending.score }
    }
  }

  const sorted = [...jokes].sort((a, b) => Number(a.id) - Number(b.id))
  const today = new Date()
  const daySeed =
    today.getFullYear() * 10000 +
    (today.getMonth() + 1) * 100 +
    today.getDate()
  return { joke: sorted[daySeed % sorted.length], isTrending: false }
}

async function copyJokeText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
    toast.success('Jokes berhasil disalin! 😂')
  } catch {
    toast.error('Gagal menyalin jokes')
  }
}

type SortFilter = 'Terbaru' | 'Terpopuler' | 'Terlama'

const FILTER_TABS: { label: SortFilter; icon: string }[] = [
  { label: 'Terbaru', icon: '✨' },
  { label: 'Terpopuler', icon: '🔥' },
  { label: 'Terlama', icon: '🕰️' },
]

export function CategoryDetail() {
  const { categoryId } = useParams<{ categoryId: string }>()
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const [activeFilter, setActiveFilter] = useState<SortFilter>('Terbaru')
  const [searchState, setSearchState] = useState({ categoryId, query: '' })
  const searchQuery =
    searchState.categoryId === categoryId ? searchState.query : ''
  const [visibleState, setVisibleState] = useState({ categoryId, count: 3 })
  const visibleCount =
    visibleState.categoryId === categoryId ? visibleState.count : 3

  const {
    categories,
    isLoading: isCategoriesLoading,
    error: categoriesError,
  } = useCategoriesJokesApi()
  const {
    data: rawJokes = [],
    isLoading: isJokesLoading,
    error: jokesError,
  } = useJokesByCategory(categoryId)
  const { data: dailyTrendingJokes = [] } = useTrendingJokes('daily')
  const { data: allTrendingJokes = [] } = useTrendingJokes('all')

  const category = categories.find((c) => String(c.id) === categoryId)
  const otherCategories = categories.filter((c) => String(c.id) !== categoryId)

  const featuredJoke = useMemo(
    () => getFeaturedCategoryJoke(rawJokes, dailyTrendingJokes),
    [rawJokes, dailyTrendingJokes],
  )

  const jokes = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()
    const list = normalizedQuery
      ? rawJokes.filter((j) => j.text.toLowerCase().includes(normalizedQuery))
      : [...rawJokes]

    const getTime = (j: Joke) => (j.createdAt ? new Date(j.createdAt).getTime() : 0)

    if (activeFilter === 'Terbaru') {
      return list.sort((a, b) => getTime(b) - getTime(a))
    }
    if (activeFilter === 'Terlama') {
      return list.sort((a, b) => getTime(a) - getTime(b))
    }

    const scoreById = new Map(
      allTrendingJokes.map((t) => [String(t.id), t.score]),
    )
    return list.sort((a, b) => {
      const scoreDiff = (scoreById.get(b.id) ?? 0) - (scoreById.get(a.id) ?? 0)
      return scoreDiff !== 0 ? scoreDiff : getTime(b) - getTime(a)
    })
  }, [rawJokes, activeFilter, searchQuery, allTrendingJokes])

  const visibleJokes = jokes.slice(0, visibleCount)

  if (isCategoriesLoading || isJokesLoading) {
    return (
      <PageContainer>
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      </PageContainer>
    )
  }

  if (categoriesError || jokesError) {
    return (
      <PageContainer>
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <Typography color="error">Gagal memuat kategori jokes.</Typography>
        </Box>
      </PageContainer>
    )
  }

  if (!category) {
    return (
      <PageContainer>
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <Typography variant="h4">Kategori tidak ditemukan 😅</Typography>
        </Box>
      </PageContainer>
    )
  }

  const handleToggleFavorite = (joke: Joke) => {
    const jokeId = String(joke.id)
    if (isFavorite(jokeId)) {
      removeFavorite(jokeId)
    } else {
      addFavorite({ ...joke, id: jokeId })
    }
  }

  return (
    <PageContainer>
      <Grid container spacing={4}>
        {/* Left sidebar - other categories */}
        <Grid size={{ xs: 12, md: 3 }}>
          <SidebarContent
            category={category}
            otherCategories={otherCategories}
            currentId={categoryId!}
            featuredJoke={featuredJoke}
          />
        </Grid>

        {/* Main content */}
        <Grid size={{ xs: 12, md: 9 }}>
          {/* Category header banner */}
          <CategoryBanner category={category} />

          {/* Filter tabs, search & counter */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 1.5 }}>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {FILTER_TABS.map((tab) => (
                <Chip
                  key={tab.label}
                  label={`${tab.icon} ${tab.label}`}
                  clickable
                  onClick={() => setActiveFilter(tab.label)}
                  sx={{
                    fontWeight: activeFilter === tab.label ? 700 : 500,
                    bgcolor: activeFilter === tab.label ? 'primary.main' : 'background.paper',
                    color: activeFilter === tab.label ? 'primary.contrastText' : 'text.secondary',
                    border: '1px solid',
                    borderColor: activeFilter === tab.label ? 'primary.main' : 'divider',
                    '&:hover': {
                      bgcolor: activeFilter === tab.label ? 'primary.dark' : 'primary.main' + '18',
                    },
                  }}
                />
              ))}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, width: { xs: '100%', sm: 'auto' } }}>
              <TextField
                size="small"
                placeholder="Cari di kategori ini..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchState({ categoryId, query: e.target.value })
                  setVisibleState({ categoryId, count: 3 })
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search fontSize="small" color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: searchQuery ? (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          aria-label="Hapus pencarian"
                          onClick={() => {
                            setSearchState({ categoryId, query: '' })
                            setVisibleState({ categoryId, count: 3 })
                          }}
                        >
                          <Close fontSize="small" />
                        </IconButton>
                      </InputAdornment>
                    ) : null,
                  },
                }}
                sx={{
                  width: { xs: '100%', sm: 220 },
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '10px',
                    bgcolor: 'background.paper',
                  },
                }}
              />
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}
              >
                {searchQuery.trim()
                  ? `${jokes.length} / ${rawJokes.length} jokes`
                  : `${jokes.length} jokes`}
              </Typography>
            </Box>
          </Box>

          {/* Joke cards */}
          {jokes.length === 0 ? (
            <EmptyState
              icon={searchQuery.trim() ? '🔍' : '😅'}
              title={
                searchQuery.trim()
                  ? 'Jokes tidak ditemukan'
                  : 'Belum ada jokes di kategori ini'
              }
              description={
                searchQuery.trim()
                  ? `Tidak ada jokes yang cocok dengan kata kunci "${searchQuery.trim()}".`
                  : 'Coba pilih kategori lainnya dulu ya!'
              }
              actionLabel={searchQuery.trim() ? 'Reset Pencarian' : undefined}
              onAction={
                searchQuery.trim()
                  ? () => {
                      setSearchState({ categoryId, query: '' })
                      setVisibleState({ categoryId, count: 3 })
                    }
                  : undefined
              }
            />
          ) : (
            <motion.div variants={staggerContainer} initial="initial" animate="animate">
              {visibleJokes.map((joke, index) => (
                <JokeListCard
                  key={joke.id}
                  joke={joke}
                  isFavorite={isFavorite(joke.id)}
                  onToggleFavorite={() => handleToggleFavorite(joke)}
                  index={index}
                />
              ))}
            </motion.div>
          )}

          {/* Load more */}
          {visibleCount < jokes.length && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Button
                variant="outlined"
                size="large"
                onClick={() =>
                  setVisibleState({ categoryId, count: visibleCount + 3 })
                }
                sx={{
                  px: 5, py: 1.5, borderRadius: '14px', fontWeight: 700,
                  borderColor: 'divider', borderWidth: 2, color: 'text.primary',
                  '&:hover': { borderColor: 'primary.main', bgcolor: 'primary.main' + '10', borderWidth: 2 },
                }}
              >
                Muat Lebih Banyak Jokes
              </Button>
            </Box>
          )}
        </Grid>
      </Grid>
    </PageContainer>
  )
}

/* ── Sub-components ───────────────────────────────────────────── */

function SidebarContent({ category, otherCategories, currentId, featuredJoke }: {
  category: Category
  otherCategories: readonly Category[]
  currentId: string
  featuredJoke: FeaturedCategoryJoke | null
}) {
  return (
    <Box sx={{ position: { md: 'sticky' }, top: { md: 80 } }}>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'text.secondary' }}>
            Kategori Lainnya
          </Typography>
          {otherCategories.map((cat) => (
            <Box
              key={cat.id}
              component={Link}
              to={`/categories/${cat.id}`}
              sx={{
                display: 'flex', alignItems: 'center', gap: 1.5,
                py: 1.2, px: 1.5, borderRadius: '10px', mb: 0.5,
                textDecoration: 'none', color: 'text.primary',
                bgcolor: cat.id === currentId ? `${cat.color}22` : 'transparent',
                transition: 'all 0.2s ease',
                '&:hover': { bgcolor: `${cat.color}18` },
              }}
            >
              <Box sx={{
                width: 32, height: 32, borderRadius: '8px',
                bgcolor: `${cat.color}22`, display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: '1rem',
              }}>
                {cat.icon}
              </Box>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{cat.name}</Typography>
            </Box>
          ))}
        </CardContent>
      </Card>

      {/* Daily / top trending joke card */}
      {featuredJoke && (
        <Card sx={{
          background: `linear-gradient(135deg, ${category.color}26 0%, ${category.color}0D 100%)`,
          borderColor: `${category.color}55`,
        }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{
                width: 8, height: 8, borderRadius: '50%',
                bgcolor: category.color, flexShrink: 0,
              }} />
              <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 700 }}>
                {featuredJoke.isTrending
                  ? `🔥 Populer Hari Ini · ${category.name}`
                  : `✨ Daily ${category.name}`}
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{ mt: 1.25, lineHeight: 1.6, fontStyle: 'italic', color: 'text.primary' }}
            >
              "{featuredJoke.joke.text}"
            </Typography>
            <Box sx={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              mt: 1.5, pt: 1, borderTop: '1px solid', borderColor: 'divider',
            }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                {featuredJoke.isTrending && featuredJoke.score !== undefined
                  ? `⭐ ${Math.floor(featuredJoke.score)}`
                  : 'Pilihan hari ini'}
              </Typography>
              <Box sx={{ display: 'flex', gap: 0.5 }}>
                <Tooltip title="Salin">
                  <IconButton size="small" onClick={() => copyJokeText(featuredJoke.joke.text)}>
                    <ContentCopy fontSize="inherit" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Bagikan">
                  <IconButton size="small" onClick={() => shareJoke(featuredJoke.joke.text)}>
                    <Share fontSize="inherit" />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  )
}

function CategoryBanner({ category }: { category: Category }) {
  return (
    <motion.div variants={fadeInUp} initial="initial" animate="animate">
      <Card sx={{
        mb: 3,
        background: `linear-gradient(135deg, ${category.color}20 0%, #F5A62315 100%)`,
        borderColor: `${category.color}33`,
      }}>
        <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3, py: 3 }}>
          <Box sx={{
            width: { xs: 72, md: 96 }, height: { xs: 72, md: 96 },
            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: { xs: '2.5rem', md: '3.5rem' },
            bgcolor: `${category.color}25`,
            flexShrink: 0,
          }}>
            {category.icon}
          </Box>
          <Box>
            <Typography variant="overline" sx={{
              fontWeight: 700, letterSpacing: '0.12em',
              color: category.color, border: '1px solid', borderColor: `${category.color}44`,
              px: 1.5, py: 0.3, borderRadius: '6px', bgcolor: `${category.color}10`,
            }}>
              KATEGORI
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 800, mt: 1 }}>
              Jokes {category.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {category.description}. Siapkan mental sebelum membaca.
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function JokeListCard({ joke, isFavorite: isFav, onToggleFavorite, index }: {
  joke: Joke
  isFavorite: boolean
  onToggleFavorite: () => void
  index: number
}) {
  return (
    <motion.div variants={fadeInUp} transition={{ delay: index * 0.06 }}>
      <Card sx={{ mb: 2 }} component={motion.div} variants={jokeCardVariants} whileHover="hover">
        <CardContent>
          <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8, fontSize: '1.05rem' }}>
            {joke.text}
          </Typography>
          <Box sx={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            pt: 1.5, borderTop: '1px solid', borderColor: 'divider',
          }}>
            <Typography variant="caption" color="text.secondary">
              {joke.createdAt
                ? formatDistanceToNow(new Date(joke.createdAt), { addSuffix: true, locale: idLocale })
                : ''}
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Tooltip title="Salin">
                <IconButton size="small" onClick={() => copyJokeText(joke.text)}>
                  <ContentCopy fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Share">
                <IconButton size="small" onClick={() => shareJoke(joke.text)}>
                  <Share fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title={isFav ? 'Hapus favorit' : 'Tambah favorit'}>
                <IconButton size="small" onClick={onToggleFavorite}>
                  {isFav ? <Favorite fontSize="small" color="error" /> : <FavoriteBorder fontSize="small" />}
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  )
}
