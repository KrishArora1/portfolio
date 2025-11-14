'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useTheme } from './ThemeProvider'

export default function Navigation() {
  const pathname = usePathname()
  const [activeSection, setActiveSection] = useState('')
  const { darkMode, toggleDarkMode } = useTheme()

  useEffect(() => {
    // Check hash on mount and when pathname changes
    const hash = window.location.hash.substring(1)
    if (hash) {
      setActiveSection(hash)
    } else if (pathname === '/') {
      setActiveSection('home')
    }

    // Listen for hash changes
    const handleHashChange = () => {
      const newHash = window.location.hash.substring(1)
      setActiveSection(newHash || 'home')
    }

    window.addEventListener('hashchange', handleHashChange)

    // If on home page, detect scroll position to update active section
    if (pathname === '/') {
      // Wait for DOM to be ready
      const timeoutId = setTimeout(() => {
        const sections = ['home', 'education', 'experience', 'projects', 'skills']
        const observerOptions = {
          root: null,
          rootMargin: '-100px 0px -60% 0px',
          threshold: [0, 0.25, 0.5, 0.75, 1]
        }

        let currentSection = window.location.hash.substring(1) || 'home'

        const observerCallback = (entries) => {
          // Find the section that's most visible
          let maxVisible = 0
          let mostVisibleSection = currentSection

          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio > maxVisible) {
              maxVisible = entry.intersectionRatio
              mostVisibleSection = entry.target.id
            }
          })

          // Also check all sections to see which one is in view
          sections.forEach((sectionId) => {
            const element = document.getElementById(sectionId)
            if (element) {
              const rect = element.getBoundingClientRect()
              const isInView = rect.top <= 150 && rect.bottom >= 150
              if (isInView) {
                mostVisibleSection = sectionId
              }
            }
          })

          if (mostVisibleSection && mostVisibleSection !== currentSection) {
            currentSection = mostVisibleSection
            setActiveSection(mostVisibleSection)
            // Update URL hash without scrolling
            if (window.location.hash !== `#${mostVisibleSection}`) {
              window.history.replaceState(null, '', `#${mostVisibleSection}`)
            }
          }
        }

        const observer = new IntersectionObserver(observerCallback, observerOptions)

        sections.forEach((sectionId) => {
          const element = document.getElementById(sectionId)
          if (element) {
            observer.observe(element)
          }
        })

        // Also listen to scroll events as a fallback
        const handleScroll = () => {
          const scrollPos = window.scrollY + 150
          let foundSection = 'home'

          sections.forEach((sectionId) => {
            const element = document.getElementById(sectionId)
            if (element) {
              const offsetTop = element.offsetTop
              const offsetHeight = element.offsetHeight
              if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
                foundSection = sectionId
              }
            }
          })

          if (foundSection !== currentSection) {
            currentSection = foundSection
            setActiveSection(foundSection)
            if (window.location.hash !== `#${foundSection}`) {
              window.history.replaceState(null, '', `#${foundSection}`)
            }
          }
        }

        window.addEventListener('scroll', handleScroll, { passive: true })

        return () => {
          window.removeEventListener('hashchange', handleHashChange)
          window.removeEventListener('scroll', handleScroll)
          observer.disconnect()
        }
      }, 100)

      return () => {
        clearTimeout(timeoutId)
        window.removeEventListener('hashchange', handleHashChange)
      }
    }

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [pathname])

  const isActive = (sectionId) => {
    if (pathname === '/') {
      return activeSection === sectionId || (sectionId === 'home' && !activeSection)
    }
    // For separate pages
    if (sectionId === 'education') return pathname === '/education'
    if (sectionId === 'experience') return pathname === '/experience'
    if (sectionId === 'projects') return pathname === '/projects'
    return false
  }

  const scrollToSection = (sectionId) => {
    if (pathname === '/') {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setActiveSection(sectionId)
      }
    } else {
      // Navigate to home page first, then scroll
      window.location.href = `/#${sectionId}`
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-bg-primary/95 dark:bg-gray-900/95 backdrop-blur-xl border-b border-accent-primary/30 dark:border-gray-700/30 shadow-md">
      {/* Tech accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent opacity-50" />
      
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold text-accent-primary dark:text-accent-primary hover:text-accent-secondary transition-all duration-300 text-glow relative group"
          >
            <span className="relative z-10">Krish Arora</span>
            <span className="absolute inset-0 bg-accent-primary/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </Link>
          <div className="flex items-center gap-8">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                if (pathname === '/') {
                  scrollToSection('home')
                } else {
                  window.location.href = '/'
                }
              }}
              className={`transition-all duration-300 font-semibold text-sm relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-accent-secondary after:transition-all after:duration-300 ${
                isActive('home')
                  ? 'text-accent-primary after:w-full hover:text-accent-secondary'
                  : 'text-text-secondary dark:text-gray-300 hover:text-accent-secondary hover:after:w-full after:w-0'
              }`}
            >
              Home
            </a>
            <a
              href="/#education"
              onClick={(e) => {
                e.preventDefault()
                if (pathname === '/') {
                  scrollToSection('education')
                } else {
                  window.location.href = '/#education'
                }
              }}
              className={`transition-all duration-300 font-semibold text-sm relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-accent-secondary after:transition-all after:duration-300 ${
                isActive('education')
                  ? 'text-accent-primary after:w-full hover:text-accent-secondary'
                  : 'text-text-secondary dark:text-gray-300 hover:text-accent-secondary hover:after:w-full after:w-0'
              }`}
            >
              Education
            </a>
            <a
              href="/#experience"
              onClick={(e) => {
                e.preventDefault()
                if (pathname === '/') {
                  scrollToSection('experience')
                } else {
                  window.location.href = '/#experience'
                }
              }}
              className={`transition-all duration-300 font-semibold text-sm relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-accent-secondary after:transition-all after:duration-300 ${
                isActive('experience')
                  ? 'text-accent-primary after:w-full hover:text-accent-secondary'
                  : 'text-text-secondary dark:text-gray-300 hover:text-accent-secondary hover:after:w-full after:w-0'
              }`}
            >
              Experience
            </a>
            <a
              href="/#projects"
              onClick={(e) => {
                e.preventDefault()
                if (pathname === '/') {
                  scrollToSection('projects')
                } else {
                  window.location.href = '/#projects'
                }
              }}
              className={`transition-all duration-300 font-semibold text-sm relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-accent-secondary after:transition-all after:duration-300 ${
                isActive('projects')
                  ? 'text-accent-primary after:w-full hover:text-accent-secondary'
                  : 'text-text-secondary dark:text-gray-300 hover:text-accent-secondary hover:after:w-full after:w-0'
              }`}
            >
              Projects
            </a>
            <a
              href="/#skills"
              onClick={(e) => {
                e.preventDefault()
                if (pathname === '/') {
                  scrollToSection('skills')
                } else {
                  window.location.href = '/#skills'
                }
              }}
              className={`transition-all duration-300 font-semibold text-sm relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-accent-secondary after:transition-all after:duration-300 ${
                isActive('skills')
                  ? 'text-accent-primary after:w-full hover:text-accent-secondary'
                  : 'text-text-secondary dark:text-gray-300 hover:text-accent-secondary hover:after:w-full after:w-0'
              }`}
            >
              Skills
            </a>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-accent-primary/10 dark:bg-gray-800 hover:bg-accent-primary/20 dark:hover:bg-gray-700 transition-colors duration-300"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <svg className="w-5 h-5 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

