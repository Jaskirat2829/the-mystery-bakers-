import type { Metadata } from 'next'
import { Lato } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-lato',
})

export const metadata: Metadata = {
  title: 'The Mystery Bakers | 100% Eggless Cakes in Calgary & Edmonton',
  description:
    'The Mystery Bakers by Bavleen Kaur — premium 100% eggless custom cakes in Calgary and Edmonton. Order birthday cakes, wedding cakes, and themed cakes. Gluten-free options available.',
  keywords: [
    'eggless cakes Calgary',
    'eggless cakes Edmonton',
    'custom cakes Calgary',
    'home bakery Calgary',
    'eggless birthday cake',
    'eggless wedding cake',
    'The Mystery Bakers',
    'Bavleen Kaur bakery',
  ],
  openGraph: {
    title: 'The Mystery Bakers | 100% Eggless Cakes',
    description: 'Premium eggless custom cakes in Calgary & Edmonton by Bavleen Kaur.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${lato.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
