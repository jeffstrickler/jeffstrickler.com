'use client'

import { useSyncExternalStore } from 'react'

const BUILD_YEAR = new Date().getFullYear()
const noop = () => () => {}

/** The year as of the visitor's clock. A static build would otherwise freeze
 *  the © year at whenever the site was last deployed. The static HTML carries
 *  the build year; the browser swaps in its own after hydration. */
export function CurrentYear() {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  )
  return <>{year}</>
}
