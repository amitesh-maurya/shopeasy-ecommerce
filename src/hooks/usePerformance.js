'use client'

import { useEffect, useCallback } from 'react'

export function usePerformanceMonitoring() {
  const logPerformanceMetrics = useCallback(() => {
    if (typeof window !== 'undefined' && 'performance' in window) {
      // Get navigation timing
      const navTiming = performance.getEntriesByType('navigation')[0]
      
      if (navTiming) {
        const metrics = {
          // Core Web Vitals
          domContentLoaded: navTiming.domContentLoadedEventEnd - navTiming.domContentLoadedEventStart,
          loadComplete: navTiming.loadEventEnd - navTiming.loadEventStart,
          firstContentfulPaint: 0,
          largestContentfulPaint: 0,
          cumulativeLayoutShift: 0,
          firstInputDelay: 0,
          
          // Additional metrics
          dnsLookup: navTiming.domainLookupEnd - navTiming.domainLookupStart,
          tcpConnection: navTiming.connectEnd - navTiming.connectStart,
          serverResponse: navTiming.responseStart - navTiming.requestStart,
          domProcessing: navTiming.domComplete - navTiming.domLoading,
          resourceLoad: navTiming.loadEventEnd - navTiming.domContentLoadedEventEnd,
        }

        // Get paint metrics
        const paintEntries = performance.getEntriesByType('paint')
        paintEntries.forEach((entry) => {
          if (entry.name === 'first-contentful-paint') {
            metrics.firstContentfulPaint = entry.startTime
          }
        })

        // Get LCP
        if ('PerformanceObserver' in window) {
          const lcpObserver = new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries()
            if (entries.length > 0) {
              metrics.largestContentfulPaint = entries[entries.length - 1].startTime
            }
          })
          
          try {
            lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] })
          } catch (e) {
            console.warn('LCP observer not supported')
          }

          // Get CLS
          const clsObserver = new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries()
            entries.forEach((entry) => {
              if (!entry.hadRecentInput) {
                metrics.cumulativeLayoutShift += entry.value
              }
            })
          })
          
          try {
            clsObserver.observe({ entryTypes: ['layout-shift'] })
          } catch (e) {
            console.warn('CLS observer not supported')
          }

          // Get FID
          const fidObserver = new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries()
            entries.forEach((entry) => {
              metrics.firstInputDelay = entry.processingStart - entry.startTime
            })
          })
          
          try {
            fidObserver.observe({ entryTypes: ['first-input'] })
          } catch (e) {
            console.warn('FID observer not supported')
          }
        }

        // Log metrics in development
        if (process.env.NODE_ENV === 'development') {
          console.group('🚀 Performance Metrics')
          console.table(metrics)
          console.groupEnd()
        }

        // Send to analytics in production
        if (process.env.NODE_ENV === 'production') {
          // Send to your analytics service
          // analytics.track('performance_metrics', metrics)
        }

        return metrics
      }
    }
  }, [])

  useEffect(() => {
    // Wait for page load to complete
    if (document.readyState === 'complete') {
      logPerformanceMetrics()
    } else {
      window.addEventListener('load', logPerformanceMetrics)
      return () => window.removeEventListener('load', logPerformanceMetrics)
    }
  }, [logPerformanceMetrics])

  return { logPerformanceMetrics }
}

// Web Vitals tracking hook
export function useWebVitals() {
  useEffect(() => {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      // Track Core Web Vitals
      const vitals = {
        FCP: 0,
        LCP: 0,
        FID: 0,
        CLS: 0,
        TTFB: 0,
      }

      // First Contentful Paint
      const paintObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries()
        entries.forEach((entry) => {
          if (entry.name === 'first-contentful-paint') {
            vitals.FCP = entry.startTime
          }
        })
      })

      // Largest Contentful Paint
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries()
        if (entries.length > 0) {
          vitals.LCP = entries[entries.length - 1].startTime
        }
      })

      // First Input Delay
      const fidObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries()
        entries.forEach((entry) => {
          vitals.FID = entry.processingStart - entry.startTime
        })
      })

      // Cumulative Layout Shift
      const clsObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries()
        entries.forEach((entry) => {
          if (!entry.hadRecentInput) {
            vitals.CLS += entry.value
          }
        })
      })

      // Time to First Byte
      const navObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntriesByType('navigation')
        if (entries.length > 0) {
          vitals.TTFB = entries[0].responseStart - entries[0].requestStart
        }
      })

      try {
        paintObserver.observe({ entryTypes: ['paint'] })
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] })
        fidObserver.observe({ entryTypes: ['first-input'] })
        clsObserver.observe({ entryTypes: ['layout-shift'] })
        navObserver.observe({ entryTypes: ['navigation'] })
      } catch (e) {
        console.warn('Performance observers not fully supported')
      }

      // Cleanup function
      return () => {
        try {
          paintObserver.disconnect()
          lcpObserver.disconnect()
          fidObserver.disconnect()
          clsObserver.disconnect()
          navObserver.disconnect()
        } catch (e) {
          // Ignore cleanup errors
        }
      }
    }
  }, [])
}