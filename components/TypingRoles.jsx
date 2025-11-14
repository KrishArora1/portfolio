'use client'

import { useState, useEffect } from 'react'

export default function TypingRoles() {
  const roles = ['Software Engineer', 'Computer Scientist', 'Innovator', 'AI Engineer', 'Machine Learning Engineer', 'Full-Stack Engineer', 'Builder']
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[currentRoleIndex]
    let timeout

    if (!isDeleting && displayText.length < currentRole.length) {
      // Typing
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length + 1))
      }, 100)
    } else if (!isDeleting && displayText.length === currentRole.length) {
      // Pause after typing
      timeout = setTimeout(() => {
        setIsDeleting(true)
      }, 2000)
    } else if (isDeleting && displayText.length > 0) {
      // Deleting
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length - 1))
      }, 50)
    } else if (isDeleting && displayText.length === 0) {
      // Move to next role
      setIsDeleting(false)
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentRoleIndex, roles])

  return (
    <span className="text-accent-primary font-semibold">
      {displayText}
      <span className="text-accent-secondary animate-pulse">|</span>
    </span>
  )
}

