import process from 'node:process'
import { URL } from 'node:url'
import { requestRawg } from '../../server/rawgProxy.js'

export default async function handler(request) {
  const url = new URL(request.url)

  const pathname = url.pathname.slice('/api/rawg'.length)

  const { status, body } = await requestRawg({
    method: request.method,
    pathname,
    searchParams: url.searchParams,
    apiKey: process.env.RAWG_API_KEY
  })

  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    }
  })
}

export const config = {
  path: '/api/rawg/*',

  rateLimit: {
    windowLimit: 60,
    windowSize: 60,
    aggregateBy: ['ip', 'domain']
  }
}