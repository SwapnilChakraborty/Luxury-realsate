import { Playfair_Display, Inter, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-heading',
    weight: ['400', '500', '600', '700'],
    display: 'swap',
})

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-body',
    weight: ['300', '400', '500', '600', '700'],
    display: 'swap',
})

const cormorant = Cormorant_Garamond({
    subsets: ['latin'],
    variable: '--font-display',
    weight: ['300', '400', '500', '600', '700'],
    style: ['normal', 'italic'],
    display: 'swap',
})

export const metadata = {
    title: 'Luxury Real Estate - Gourmet Properties in Gurgaon',
    description: 'Find your dream luxury home with the most trusted real estate agency in Gurgaon. Exclusive listings from DLF Camellias, Magnolias, and more.',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${playfair.variable} ${inter.variable} ${cormorant.variable}`}>
            <body>{children}</body>
        </html>
    )
}
