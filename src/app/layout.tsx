import type { Metadata, Viewport } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-montserrat',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://meatmaster.example'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Restaurant',
      '@id': `${siteUrl}/#restaurant`,
      name: 'Мастер Мяса',
      url: siteUrl,
      description: 'Мясной ресторан с блюдами из тандыра, доставкой и бронированием столиков.',
      servesCuisine: ['Кавказская', 'Грузинская', 'Европейская'],
      telephone: '+380669660366',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'ул. Ярославов вал, 24',
        addressLocality: 'Киев',
        addressCountry: 'UA',
      },
      openingHours: ['Mo-Fr 11:00-23:00', 'Sa-Su 10:00-23:00'],
      acceptsReservations: true,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Мастер Мяса | Ресторан',
      publisher: { '@id': `${siteUrl}/#restaurant` },
      inLanguage: 'ru',
    },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Мастер Мяса | Ресторан',
    template: '%s | Мастер Мяса',
  },
  description:
    'Мясной ресторан с блюдами из тандыра на дровах, доставкой по городу и бронированием столиков.',
  applicationName: 'Мастер Мяса',
  keywords: [
    'Мастер Мяса',
    'ресторан',
    'мясо',
    'тандыр',
    'шашлык',
    'шаурма',
    'доставка',
    'бронирование',
    'Киев',
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    siteName: 'Мастер Мяса',
    title: 'Мастер Мяса | Ресторан',
    description:
      'Мясной ресторан с блюдами из настоящего тандыра на дровах, доставкой и бронированием столиков.',
    url: siteUrl,
    locale: 'ru_RU',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Мастер Мяса | Ресторан',
    description: 'Мясной ресторан с блюдами из настоящего тандыра на дровах.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: { icon: '/icon.svg' },
}

export const viewport: Viewport = {
  themeColor: '#121212',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className={montserrat.variable}>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('reveal-ready')",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
