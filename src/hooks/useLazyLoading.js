'use client'

import { Suspense, lazy, useState, useEffect } from 'react'
import LoadingSpinner from '@/components/LoadingSpinner'

// Higher-order component for lazy loading
export function withLazyLoading(importFunction, fallback = <LoadingSpinner />) {
  const LazyComponent = lazy(importFunction)
  
  return function LazyLoadedComponent(props) {
    return (
      <Suspense fallback={fallback}>
        <LazyComponent {...props} />
      </Suspense>
    )
  }
}

// Hook for intersection observer (lazy loading on scroll)
export function useIntersectionObserver(
  elementRef,
  { threshold = 0.1, root = null, rootMargin = '0%' } = {}
) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [hasIntersected, setHasIntersected] = useState(false)

  useEffect(() => {
    const element = elementRef?.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting)
        if (entry.isIntersecting && !hasIntersected) {
          setHasIntersected(true)
        }
      },
      { threshold, root, rootMargin }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [elementRef, threshold, root, rootMargin, hasIntersected])

  return { isIntersecting, hasIntersected }
}

// Component for lazy loading content when it comes into view
export function LazyLoadOnScroll({ 
  children, 
  fallback = <LoadingSpinner />, 
  threshold = 0.1,
  rootMargin = '50px',
  className = ''
}) {
  const [elementRef, setElementRef] = useState(null)
  const { hasIntersected } = useIntersectionObserver(
    { current: elementRef },
    { threshold, rootMargin }
  )

  return (
    <div ref={setElementRef} className={className}>
      {hasIntersected ? children : fallback}
    </div>
  )
}

// Preload resources
export function usePreloadResource(href, as = 'script') {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const link = document.createElement('link')
      link.rel = 'preload'
      link.href = href
      link.as = as
      
      if (as === 'script') {
        link.crossOrigin = 'anonymous'
      }
      
      document.head.appendChild(link)
      
      return () => {
        if (document.head.contains(link)) {
          document.head.removeChild(link)
        }
      }
    }
  }, [href, as])
}

// Component for critical resource preloading
export function ResourcePreloader({ resources = [] }) {
  useEffect(() => {
    resources.forEach(({ href, as = 'script', crossOrigin = 'anonymous' }) => {
      const link = document.createElement('link')
      link.rel = 'preload'
      link.href = href
      link.as = as
      if (crossOrigin) link.crossOrigin = crossOrigin
      document.head.appendChild(link)
    })
  }, [resources])

  return null
}