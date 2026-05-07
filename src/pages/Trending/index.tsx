import { useState } from 'react'
import { Box, Grid, Chip, Typography, CircularProgress } from '@mui/material'

import { PageContainer } from '@/components/layout/PageContainer'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { TrendingCard } from '@/components/ui/TrendingCard'

import { useFavorites } from '@/hooks/useRandomJoke'
import { useTrendingJokes } from '@/hooks/useTrendingJokes'

import type { TrendingType } from '@/services/api/trending'
import type { TrendingJoke } from '@/types'
import { useCategoriesJokesApi } from '@/hooks/useCategoriesJokesApi'

const timeFilters: {
  id: TrendingType,
  label: string,
}[] = [
    { id: 'all', label: 'Semua Waktu' },
    { id: 'daily', label: 'Hari Ini' },
    { id: 'weekly', label: 'Minggu Ini' },
    { id: 'monthly', label: 'Bulan Ini' },
  ]

export function Trending() {
  const [timeFilter, setTimeFilter] = useState<TrendingType>('daily')

  const { data: jokes = [], isLoading, error, } = useTrendingJokes(timeFilter)
  const { categories, isLoading: loadingCategory, error: errorCategory } = useCategoriesJokesApi()

  // console.log(jokes)
  console.log(categories)
  // console.log(jokes[0])

  const { addFavorite, removeFavorite, isFavorite, } = useFavorites()

  const handleToggleFavorite = (joke: TrendingJoke) => {
    if (isFavorite(joke.konten)) {
      removeFavorite(joke.konten)
    } else {
      addFavorite({
        id: joke.konten,
        text: joke.konten,
      })
    }
  }

  if (isLoading || loadingCategory) {
    return (
      <PageContainer>
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8, }} >
          <CircularProgress />
        </Box>
      </PageContainer>
    )
  }

  if (error || errorCategory) {
    return (
      <PageContainer>
        <Typography color="error">
          Gagal memuat trending jokes.
        </Typography>
      </PageContainer>
    )
  }

  return (
    <PageContainer>
      <SectionHeader title="🔥 Trending" subtitle="Jokes paling populer" />
      <Typography variant="subtitle1" color="text.secondary" sx={{
        mb: 1,
        fontWeight: 'medium',
      }} >
        Waktu:
      </Typography>

      <Box
        sx={{
          display: 'flex',
          gap: 1,
          flexWrap: 'wrap',
          mb: 4,
        }} >
        {timeFilters.map((t) => (
          <Chip
            key={t.id}
            label={t.label}
            onClick={() => setTimeFilter(t.id)}
            clickable
            sx={{
              bgcolor:
                timeFilter === t.id
                  ? 'primary.main'
                  : 'background.paper',

              color:
                timeFilter === t.id
                  ? 'primary.contrastText'
                  : 'text.secondary',

              fontWeight:
                timeFilter === t.id
                  ? 700
                  : 500,

              border: '1px solid',

              borderColor:
                timeFilter === t.id
                  ? 'primary.main'
                  : 'divider',

              '&:hover': {
                bgcolor:
                  timeFilter === t.id
                    ? 'primary.dark'
                    : 'primary.main' + '18',
              },
            }}
          />
        ))}
      </Box>

      <Grid container spacing={3}>
        {jokes.map((joke, index) => (
          <Grid
            key={joke.id}
            size={{ xs: 12, md: 6 }} >
            <TrendingCard
              joke={joke}
              isFavorite={isFavorite(joke.konten)}
              onToggleFavorite={() =>
                handleToggleFavorite(joke)
              }
              index={index}
            />
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  )
}
// import { useState } from 'react'
// import { Box, Grid, Chip, Typography } from '@mui/material'
// import { PageContainer } from '@/components/layout/PageContainer'
// import { SectionHeader } from '@/components/ui/SectionHeader'
// import { TrendingCard } from '@/components/ui/TrendingCard'
// import { useFavorites } from '@/hooks/useRandomJoke'
// import type { TrendingJoke } from '@/types'
// import { useTrendingJokes } from '@/hooks/useTrendingJokes'

// const fakeTrendingJokes: TrendingJoke[] = [
//   {
//     id: 't1',
//     text: 'Kenapa programmer suka gelap? Karena kalau terang banyak bug yang kelihatan.',
//     score: 98,
//     views: 15234,
//     shares: 892,
//     category: 'Kerja',
//     popularityBadge: 'hot',
//     createdAt: '2026-04-28T10:00:00Z',
//   },
//   {
//     id: 't2',
//     text: 'Bapak-bapak ke dokter, "Dok, saya sering lupa." Dokter: "Sudah berapa lama?" Bapak: "Sudah berapa lama apa?"',
//     score: 95,
//     views: 12876,
//     shares: 756,
//     category: 'Keluarga',
//     popularityBadge: 'hot',
//     createdAt: '2026-04-27T14:30:00Z',
//   },
//   {
//     id: 't3',
//     text: 'Apa persamaan uang dan password? Sama-sama bisa ilang kalau salah simpan.',
//     score: 89,
//     views: 10432,
//     shares: 543,
//     category: 'Receh',
//     popularityBadge: 'trending',
//     createdAt: '2026-04-26T09:15:00Z',
//   },
//   {
//     id: 't4',
//     text: "Guru: \"Siapa yang bisa kasih contoh kalimat menggunakan kata 'sebenarnya'?\" Murid: \"Saya sebenarnya tidak tahu, Bu.\"",
//     score: 87,
//     views: 9876,
//     shares: 489,
//     category: 'Sekolah',
//     popularityBadge: 'trending',
//     createdAt: '2026-04-25T16:45:00Z',
//   },
//   {
//     id: 't5',
//     text: 'Bapak-bapak naik motor, kena razia. Polisi: "SIM-nya mana?" Bapak: "Oh, saya belum punya, tapi saya sudah punya Xiaomi."',
//     score: 84,
//     views: 8765,
//     shares: 432,
//     category: 'Absurd',
//     popularityBadge: 'rising',
//     createdAt: '2026-04-24T11:20:00Z',
//   },
//   {
//     id: 't6',
//     text: 'Kenapa ikan tidak bisa main komputer? Karena takut kena virus laut.',
//     score: 82,
//     views: 7654,
//     shares: 387,
//     category: 'Receh',
//     popularityBadge: 'rising',
//     createdAt: '2026-04-23T08:00:00Z',
//   },
//   {
//     id: 't7',
//     text: 'Ibu: "Nak, jangan lupa sarapan!" Anak: "Kenapa Bu?" Ibu: "Karena makan siang masih lama."',
//     score: 79,
//     views: 6543,
//     shares: 321,
//     category: 'Keluarga',
//     popularityBadge: 'classic',
//     createdAt: '2026-04-20T07:30:00Z',
//   },
//   {
//     id: 't8',
//     text: "Boss: \"Kamu kenapa telat?\" Karyawan: \"Soalnya ada tulisan 'School Ahead, Go Slow'.\" Boss: \"Lalu?\" Karyawan: \"Saya jalan kaki, Pak.\"",
//     score: 76,
//     views: 5432,
//     shares: 298,
//     category: 'Kerja',
//     popularityBadge: 'classic',
//     createdAt: '2026-04-18T13:00:00Z',
//   },
// ]

// export function Trending() {
//   const {
//     data: jokes,
//     isLoading,
//     error,
//   } = useTrendingJokes('daily')
//   console.log(jokes)
//   const { addFavorite, removeFavorite, isFavorite } = useFavorites()
//   const [filter, setFilter] = useState<string>('all')
//   const [timeFilter, setTimeFilter] = useState<string>('all')

//   const filteredJokes = fakeTrendingJokes.filter((j) => {
//     // Category filter
//     const matchCategory = filter === 'all' || j.category.toLowerCase() === filter.toLowerCase()
//     if (!matchCategory) return false

//     // Time filter
//     if (timeFilter === 'all') return true

//     const jokeDate = new Date(j.createdAt).getTime()
//     const diffDays = (Date.now() - jokeDate) / (1000 * 60 * 60 * 24)

//     if (timeFilter === 'daily') return diffDays <= 1
//     if (timeFilter === 'weekly') return diffDays <= 7
//     if (timeFilter === 'monthly') return diffDays <= 30

//     return true
//   })

//   const categories = ['all', ...Array.from(new Set(fakeTrendingJokes.map((j) => j.category)))]
//   const timeFilters = [
//     { id: 'all', label: 'Semua Waktu' },
//     { id: 'daily', label: 'Hari Ini' },
//     { id: 'weekly', label: 'Minggu Ini' },
//     { id: 'monthly', label: 'Bulan Ini' },
//   ]

//   const handleToggleFavorite = (joke: TrendingJoke) => {
//     if (isFavorite(joke.id)) {
//       removeFavorite(joke.id)
//     } else {
//       addFavorite({ id: joke.id, text: joke.text })
//     }
//   }

//   return (
//     <PageContainer>
//       <SectionHeader
//         title="🔥 Trending"
//         subtitle="Jokes yang paling banyak dibaca minggu ini"
//       />

//       <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 1, fontWeight: 'medium' }}>
//         Waktu:
//       </Typography>
//       <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
//         {timeFilters.map((t) => (
//           <Chip
//             key={t.id}
//             label={t.label}
//             onClick={() => setTimeFilter(t.id)}
//             clickable
//             sx={{
//               bgcolor: timeFilter === t.id ? 'primary.main' : 'background.paper',
//               color: timeFilter === t.id ? 'primary.contrastText' : 'text.secondary',
//               fontWeight: timeFilter === t.id ? 700 : 500,
//               border: '1px solid',
//               borderColor: timeFilter === t.id ? 'primary.main' : 'divider',
//               '&:hover': {
//                 bgcolor: timeFilter === t.id ? 'primary.dark' : 'primary.main' + '18',
//               },
//             }}
//           />
//         ))}
//       </Box>

//       <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 1, fontWeight: 'medium' }}>
//         Kategori:
//       </Typography>
//       <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 4 }}>
//         {categories.map((cat) => (
//           <Chip
//             key={cat}
//             label={cat === 'all' ? 'Semua' : cat}
//             onClick={() => setFilter(cat)}
//             clickable
//             sx={{
//               bgcolor: filter === cat ? 'primary.main' : 'background.paper',
//               color: filter === cat ? 'primary.contrastText' : 'text.secondary',
//               fontWeight: filter === cat ? 700 : 500,
//               border: '1px solid',
//               borderColor: filter === cat ? 'primary.main' : 'divider',
//               '&:hover': {
//                 bgcolor: filter === cat ? 'primary.dark' : 'primary.main' + '18',
//               },
//             }}
//           />
//         ))}
//       </Box>

//       <Grid container spacing={3}>
//         {filteredJokes.map((joke, index) => (
//           <Grid key={joke.id} size={{ xs: 12, md: 6 }}>
//             <TrendingCard
//               joke={joke}
//               isFavorite={isFavorite(joke.id)}
//               onToggleFavorite={() => handleToggleFavorite(joke)}
//               index={index}
//             />
//           </Grid>
//         ))}
//       </Grid>
//     </PageContainer>
//   )
// }
