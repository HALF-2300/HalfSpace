import type { Metadata } from 'next'
import { Fraunces, IBM_Plex_Sans_Arabic, Inter } from 'next/font/google'
import './globals.css'
import '../styles/a11y.css'
import '../styles/game-animations.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PortalTransition from '@/components/PortalTransition'
import ThemeToggle from '@/components/ThemeToggle'
import { AudioProvider } from '@/lib/audioContext'
import StarfieldCanvas from '@/components/StarfieldCanvas'
import StarfieldBackground from '@/components/StarfieldBackground'
import TwinVerseSignature from '@/components/TwinVerseSignature'
import { EasterEggStarModeProvider } from '@/components/EasterEggStarMode'
import RelatedTools from '@/components/seo/RelatedTools'
import StructuredData from '@/components/StructuredData'
import BackToTop from '@/components/BackToTop'
import PageNavigation from '@/components/PageNavigation'
import { ShortcutManager } from '@/components/keyboard'
import { Onboarding } from '@/components/onboarding'
import GlobalSearch from '@/components/search/GlobalSearch'
import { pageMetadata } from '@/utils/pageMetadata'
import GameHUD from '@/components/game/GameHUD'
import SetLocaleFromPath from '@/components/SetLocaleFromPath'
import ClerkProvider from '@/components/ClerkProvider'
import SkipLink from '@/components/SkipLink'
import ThreePathFooter from '@/components/platform/ThreePathFooter'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap', adjustFontFallback: false })
// No adjusted local fallbacks: they are Arial and Times New Roman, which hold Arabic letters and would
// be used for Arabic text before the Arabic typeface below gets its turn.
/** Headlines. A serif with some character, so the site does not read like every other dark space page. */
const display = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap', adjustFontFallback: false })
/** Arabic text, body and headlines. Without it Arabic falls back to whatever the device has. */
const arabic = IBM_Plex_Sans_Arabic({ subsets: ['arabic'], weight: ['400', '500', '600', '700'], variable: '--font-arabic', display: 'swap', adjustFontFallback: false })

export const metadata: Metadata = {
  ...pageMetadata('/'),
  icons: {
    icon: '/space-icon.svg',
    shortcut: '/space-icon.svg',
    apple: '/space-icon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${display.variable} ${arabic.variable} font-sans`} style={{ position: 'relative' }}>
        <SetLocaleFromPath />
        <SkipLink />
        <ClerkProvider>
        <StructuredData />
        <StarfieldCanvas />
        {/* Light starfield available: <StarfieldBackground intensity="very-light" /> */}
        <AudioProvider>
          <EasterEggStarModeProvider>
            <ShortcutManager>
              <div className="relative min-h-screen" style={{ position: 'relative', zIndex: 1 }}>
                <PortalTransition />
                <div data-site-chrome>
                  <Navbar />
                </div>
                <main id="main-content" className="relative z-10" tabIndex={-1}>
                  {children}
                  <div data-site-chrome>
                    <RelatedTools />
                    <ThreePathFooter />
                  </div>
                  <div data-site-chrome className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <PageNavigation position="bottom" showLabels={true} />
                  </div>
                </main>
                <div data-site-chrome>
                  <Footer />
                </div>
                {/* Floating widgets step aside in full-screen experiences (html[data-immersive]). */}
                <div data-site-widgets>
                  <BackToTop />
                  <ThemeToggle />
                  <TwinVerseSignature position="bottom-right" minimal={true} />
                  <GameHUD />
                </div>
                <GlobalSearch />
              </div>
              <div data-site-widgets>
                <Onboarding />
              </div>
            </ShortcutManager>
          </EasterEggStarModeProvider>
        </AudioProvider>
        </ClerkProvider>
      </body>
    </html>
  )
}

