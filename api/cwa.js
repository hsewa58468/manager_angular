// api/cwa.js (Vercel 部屬用的 serverlessCall)
export default async function handler(req, res) {
  const CWA_API_KEY = process.env.CWA_API_KEY;
  // Vercel: req.query，Node: req.query or req.url
  const params = new URLSearchParams(req.query || req.query || {}).toString();
  const url = `https://opendata.cwa.gov.tw/api/v1/rest/datastore/C-B0025-001?${params}`;
  try {
    const response = await fetch(url, {
      headers: { Authorization: CWA_API_KEY }
    });
    const data = await response.json();
    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: '代理 API 失敗', detail: e.toString() });
  }
}
