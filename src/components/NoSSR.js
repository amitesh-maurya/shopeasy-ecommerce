'use client'

import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

// Renders the fallback on the server and during hydration, then the children.
export default function NoSSR({ children, fallback = null }) {
  const hasMounted = useSyncExternalStore(subscribe, () => true, () => false)

  return hasMounted ? children : fallback
}
