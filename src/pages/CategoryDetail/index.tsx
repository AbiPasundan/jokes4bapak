import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Box, Typography, Card, CardContent, Chip, IconButton,
  Tooltip, Button, Grid,
} from '@mui/material'
import { motion } from 'framer-motion'
import { Share, Favorite, FavoriteBorder } from '@mui/icons-material'
import { PageContainer } from '@/components/layout/PageContainer'
import { useFavorites } from '@/hooks/useRandomJoke'
import { CATEGORIES } from '@/constants'
import { fadeInUp, jokeCardVariants, staggerContainer } from '@/animations'
import type { Category } from '@/types'

// Fake jokes per category for demo
const CATEGORY_JOKES: Record<string, { id: string; text: string }[]> = {
  receh: [
    { id: 'r1', text: '"Kenapa ayam menyeberang jalan? Karena mau ke seberang."' },
    { id: 'r2', text: '"Apa bedanya tukang bakso sama tukang sate? Kalau tukang bakso mangkal, tukang sate nusuk."' },
    { id: 'r3', text: '"Kopi apa yang bikin sedih? Kopi-sah, karena nikahnya batal."' },
    { id: 'r4', text: '"Hewan apa yang namanya dua huruf? U-lar."' },
    { id: 'r5', text: '"Kenapa sepeda nggak bisa berdiri sendiri? Karena kecapekan (two-tired)."' },
  ],
  absurd: [
    { id: 'a1', text: '"Kenapa astronot kalau tidur miring? Karena kalau telentang jadinya astrotelentang."' },
    { id: 'a2', text: '"Tau gak kenapa ikan nggak bisa main komputer? Karena takut jaring-annya lambat."' },
    { id: 'a3', text: '"Kopi apa yang bikin bingung? Kopi-kiran kamu terus."' },
    { id: 'a4', text: '"Kenapa matahari nggak sekolah? Karena sudah bintang."' },
    { id: 'a5', text: '"Apa yang lebih dingin dari es? Mantan, soalnya nggak ada angetnya."' },
  ],
  sekolah: [
    { id: 's1', text: '"Guru: Siapa yang bisa kasih contoh kalimat menggunakan kata \'sebenarnya\'? Murid: Saya sebenarnya tidak tahu, Bu."' },
    { id: 's2', text: '"Kenapa murid bawa tangga ke sekolah? Karena mau masuk SMA (Sekolah Menengah Atas)."' },
    { id: 's3', text: '"Bu Guru: Apa bahasa Inggrisnya nasi goreng? Murid: Fried rice, Bu. Bu Guru: Kalau mie goreng? Murid: Goodfried mie."' },
    { id: 's4', text: '"Murid: Bu, saya izin ke toilet. Guru: Kamu sudah besar, harusnya bisa tahan. Murid: Memang besar, Bu, makanya harus dikeluarin."' },
  ],
  keluarga: [
    { id: 'k1', text: '"Bapak ke dokter: Dok, saya sering lupa. Dokter: Sudah berapa lama? Bapak: Sudah berapa lama apa?"' },
    { id: 'k2', text: '"Ibu: Nak, jangan lupa sarapan! Anak: Kenapa Bu? Ibu: Karena makan siang masih lama."' },
    { id: 'k3', text: '"Anak: Pak, aku mau uang jajan. Bapak: Mau jajan apa? Anak: Jajan. Bapak: Ya udah jajan aja, nggak usah pake uang."' },
    { id: 'k4', text: '"Mama: Kamu mau apa buat ultah? Anak: Aku mau dunia damai. Mama: Yang realistis dong. Anak: Aku mau nilai bagus. Mama: Dunia damai ya, Nak."' },
  ],
  kerja: [
    { id: 'w1', text: '"Boss: Kamu kenapa telat? Karyawan: Soalnya ada tulisan School Ahead, Go Slow. Boss: Lalu? Karyawan: Saya jalan kaki, Pak."' },
    { id: 'w2', text: '"Kenapa programmer suka gelap? Karena kalau terang banyak bug yang kelihatan."' },
    { id: 'w3', text: '"Meeting jam 9 pagi itu sebenernya bisa jadi email. Tapi ya sudahlah, kopi gratis."' },
    { id: 'w4', text: '"Karyawan: Pak, saya mau naik gaji. Boss: Kenapa? Karyawan: Ada 3 perusahaan yang ngejar saya. Boss: Perusahaan apa? Karyawan: PLN, PDAM, sama leasing."' },
  ],
  random: [
    { id: 'x1', text: '"Apa persamaan uang dan password? Sama-sama bisa ilang kalau salah simpan."' },
    { id: 'x2', text: '"WiFi itu seperti cinta. Nggak kelihatan tapi kalau hilang rasanya hampa."' },
    { id: 'x3', text: '"Apa bedanya kamu sama kalender? Kalender selalu punya tanggal, kamu nggak."' },
    { id: 'x4', text: '"Kenapa kucing nggak suka online? Karena takut kena mouse."' },
    { id: 'x5', text: '"Handphone apa yang bisa terbang? Nokia, karena connecting people... ke awan."' },
  ],
}

const REACTION_SETS = [
  [
    { emoji: '🤣', label: 'Ngakak', count: 124 },
    { emoji: '😑', label: 'Receh', count: 42 },
    { emoji: '😍', label: 'Approved', count: 0 },
  ],
  [
    { emoji: '🤣', label: 'Ngakak', count: 89 },
    { emoji: '😑', label: 'Receh', count: 12 },
  ],
  [
    { emoji: '🤣', label: 'Ngakak', count: 67 },
    { emoji: '😑', label: 'Receh', count: 31 },
    { emoji: '😍', label: 'Approved', count: 0 },
  ],
]

const FILTER_TABS = [
  { label: 'Terbaru', icon: '✨' },
  { label: 'Ter-Receh', icon: '😑' },
  { label: 'Paling Garing', icon: '🍞' },
]

export function CategoryDetail() {
  const { categoryId } = useParams<{ categoryId: string }>()
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const [activeFilter, setActiveFilter] = useState('Terbaru')
  const [visibleCount, setVisibleCount] = useState(3)

  const category = CATEGORIES.find((c) => c.id === categoryId)
  const otherCategories = CATEGORIES.filter((c) => c.id !== categoryId)
  const jokes = categoryId ? CATEGORY_JOKES[categoryId] ?? [] : []
  const visibleJokes = jokes.slice(0, visibleCount)

  if (!category) {
    return (
      <PageContainer>
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <Typography variant="h4">Kategori tidak ditemukan 😅</Typography>
        </Box>
      </PageContainer>
    )
  }

  const handleToggleFavorite = (joke: { id: string; text: string }) => {
    if (isFavorite(joke.id)) {
      removeFavorite(joke.id)
    } else {
      addFavorite({ id: joke.id, text: joke.text })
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
          />
        </Grid>

        {/* Main content */}
        <Grid size={{ xs: 12, md: 9 }}>
          {/* Category header banner */}
          <CategoryBanner category={category} />

          {/* Filter tabs */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 1 }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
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
          </Box>

          {/* Joke cards */}
          <motion.div variants={staggerContainer} initial="initial" animate="animate">
            {visibleJokes.map((joke, index) => (
              <JokeListCard
                key={joke.id}
                joke={joke}
                reactions={REACTION_SETS[index % REACTION_SETS.length]}
                isFavorite={isFavorite(joke.id)}
                onToggleFavorite={() => handleToggleFavorite(joke)}
                index={index}
              />
            ))}
          </motion.div>

          {/* Load more */}
          {visibleCount < jokes.length && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Button
                variant="outlined"
                size="large"
                onClick={() => setVisibleCount((prev) => prev + 3)}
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

function SidebarContent({ category, otherCategories, currentId }: {
  category: Category
  otherCategories: readonly Category[]
  currentId: string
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

      {/* Daily joke card */}
      <Card sx={{
        background: `linear-gradient(135deg, ${category.color}30 0%, ${category.color}10 100%)`,
        borderColor: `${category.color}44`,
      }}>
        <CardContent>
          <Typography variant="caption" sx={{ color: category.color, fontWeight: 700 }}>
            Daily {category.name}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, lineHeight: 1.6, fontStyle: 'italic', color: 'text.secondary' }}>
            "Kopi apa yang bikin bingung? Kopi-kiran kamu terus."
          </Typography>
        </CardContent>
      </Card>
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

function JokeListCard({ joke, reactions, isFavorite: isFav, onToggleFavorite, index }: {
  joke: { id: string; text: string }
  reactions: { emoji: string; label: string; count: number }[]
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
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {reactions.map((r) => (
                <Chip
                  key={r.label}
                  label={`${r.emoji} ${r.label}${r.count ? ` (${r.count})` : ''}`}
                  size="small"
                  sx={{
                    fontWeight: 600, bgcolor: 'background.default',
                    border: '1px solid', borderColor: 'divider',
                  }}
                />
              ))}
            </Box>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Tooltip title="Share">
                <IconButton size="small"><Share fontSize="small" /></IconButton>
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
