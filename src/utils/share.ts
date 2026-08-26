import { toast } from 'sonner'

export async function shareJoke(text: string): Promise<void> {
  try {
    if (navigator.share) {
      await navigator.share({ title: 'Jokes4Bapak', text })
    } else {
      await navigator.clipboard.writeText(text)
      toast.success('Jokes berhasil disalin untuk dibagikan! 📤')
    }
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') return
    toast.error('Gagal membagikan jokes')
  }
}
