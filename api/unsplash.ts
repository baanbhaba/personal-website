export default async function handler(req: any, res: any) {
  const { slug, type } = req.query || {};
  const targetUrl =
    type === 'photos'
      ? 'https://unsplash.com/napi/users/baanbhaba/photos?per_page=10&order_by=latest'
      : slug
        ? `https://unsplash.com/napi/photos/${encodeURIComponent(String(slug))}/statistics`
        : 'https://unsplash.com/napi/users/baanbhaba/statistics';

  try {
    const upstream = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PortfolioBot/1.0)',
        Accept: 'application/json',
      },
    });

    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: 'Upstream Unsplash error' });
    }

    const data = await upstream.json();
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json(data);
  } catch {
    return res.status(500).json({ error: 'Failed to fetch Unsplash statistics' });
  }
}
