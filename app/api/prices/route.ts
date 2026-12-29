const COINGECKO_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,ripple,cardano,dogecoin&vs_currencies=usd,eur&include_24hr_change=true'

export async function GET() {
  try {
    const res = await fetch(COINGECKO_URL, {
      headers: { accept: 'application/json' },
      next: { revalidate: 60 },
    })
    if (!res.ok) {
      return Response.json({ error: 'Price service unavailable' }, { status: 502 })
    }
    const prices = await res.json()
    return Response.json(
      { prices, updatedAt: new Date().toISOString() },
      { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' } },
    )
  } catch {
    return Response.json({ error: 'Price service unavailable' }, { status: 502 })
  }
}
