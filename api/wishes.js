// Shared wishes: GET returns the newest 5, POST adds one. Stored in Upstash Redis
// (Vercel → Storage → Upstash Redis; the env vars below are added automatically).
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
const KEY = 'aleena-ashwin:wishes'
const SHOWN = 5
const KEPT = 500
const PER_MINUTE = 10

async function redis(...cmd) {
  const r = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd),
  })
  const body = await r.json()
  if (!r.ok || body.error) throw new Error(body.error || `Redis ${r.status}`)
  return body.result
}

const latest = async () => (await redis('LRANGE', KEY, 0, SHOWN - 1)).map((x) => JSON.parse(x))

const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (!URL_ || !TOKEN) return res.status(503).json({ error: 'Wishes storage is not set up' })
  try {
    if (req.method === 'GET') return res.status(200).json({ wishes: await latest() })
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

    const name = clean(req.body?.name, 60)
    const msg = clean(req.body?.msg, 240)
    if (!name || !msg) return res.status(400).json({ error: 'Name and wish are required' })

    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
    const rateKey = `${KEY}:rate:${ip}`
    const count = await redis('INCR', rateKey)
    if (count === 1) await redis('EXPIRE', rateKey, 60)
    if (count > PER_MINUTE) return res.status(429).json({ error: 'Too many wishes, try again shortly' })

    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    await redis('LPUSH', KEY, JSON.stringify({ id, name, msg }))
    await redis('LTRIM', KEY, 0, KEPT - 1)
    return res.status(201).json({ wishes: await latest() })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: 'Could not reach wishes storage' })
  }
}
