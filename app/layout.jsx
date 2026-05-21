import './globals.css'

export const metadata = {
  title: 'Token API Analyzer — AI Token Cost Dashboard',
  description: 'Dashboard analisis token API key AI model dengan preset Xiaomi MiMo V2 Pro / Hunter Alpha, kalkulator input-output token, estimasi biaya USD & IDR, dan siap deploy ke Vercel.',
  keywords: ['AI token calculator', 'API key analyzer', 'LLM cost calculator', 'Xiaomi MiMo', 'Hunter Alpha', 'Next.js'],
  openGraph: {
    title: 'Token API Analyzer',
    description: 'Analisis penggunaan token API key AI model, hitung estimasi biaya USD dan IDR, dan simulasi traffic AI workflow.',
    type: 'website'
  }
}

export default function RootLayout({ children }){return <html lang="id"><body>{children}</body></html>}
