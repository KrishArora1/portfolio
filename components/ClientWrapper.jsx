'use client'

import { ThemeProvider } from './ThemeProvider'
import AnimatedBG from './AnimatedBG'

export default function ClientWrapper({ children }) {
  return (
    <ThemeProvider>
      <AnimatedBG />
      {children}
    </ThemeProvider>
  )
}

