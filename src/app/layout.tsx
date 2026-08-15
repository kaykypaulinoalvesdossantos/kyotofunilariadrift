import type { Metadata } from 'next'
import { Barlow, Barlow_Condensed } from 'next/font/google'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { siteConfig } from '@/config/site'
import './globals.css'

const bodyFont = Barlow({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})
const displayFont = Barlow_Condensed({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'Kyoto Funilaria e Pintura | Da Chapa à Pista',
    template: '%s | Kyoto',
  },
  description:
    'Funilaria, pintura automotiva, martelinho de ouro e polimento técnico em Cotia. Precisão de oficina, atitude de pista.',
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: siteConfig.name,
    title: 'Kyoto Funilaria e Pintura | Da Chapa à Pista',
    description: 'Precisão de oficina, atitude de pista.',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Kyoto Funilaria & Pintura — Da chapa à pista.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kyoto Funilaria e Pintura',
    description: 'Da chapa à pista.',
    images: ['/og.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){document.documentElement.dataset.motionPreference='full';document.documentElement.dataset.motion='full'})();`,
          }}
        />
      </head>
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
