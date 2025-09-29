'use client'

import { useState, useEffect } from 'react'

// Component to prevent hydration issues by only rendering children on client-side
export default function NoSSR({ children, fallback = null }) {
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  if (!hasMounted) {
    return fallback
  }

  return children
}