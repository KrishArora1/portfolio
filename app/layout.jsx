import './globals.css'
import ClientWrapper from '@/components/ClientWrapper'

export const metadata = {
  title: 'Portfolio',
  description: 'Personal portfolio website',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="relative min-h-screen overflow-x-hidden">
        <ClientWrapper>
          <main className="relative z-10">
            {children}
          </main>
        </ClientWrapper>
      </body>
    </html>
  )
}

