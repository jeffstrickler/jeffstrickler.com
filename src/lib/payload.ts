import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Config } from '@/payload-types'

export const getPayloadClient = async () => {
  const resolvedConfig = await config
  return getPayload({ config: resolvedConfig })
}

type GlobalSlug = keyof Config['globals']

/** Fetch a Payload global with relationships populated two levels deep. */
export const getGlobal = async <T = unknown>(slug: GlobalSlug): Promise<T> => {
  const payload = await getPayloadClient()
  const data = await payload.findGlobal({ slug, depth: 2 })
  return data as T
}
