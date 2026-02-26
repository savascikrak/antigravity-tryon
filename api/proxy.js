export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const { path } = req.query;
  const apiPath = Array.isArray(path) ? path.join('/') : path || '';
  const url = `https://api.replicate.com/v1/${apiPath}`;

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': req.headers.authorization,
  };

  const response = await fetch(url, {
    method: req.method,
    headers,
    body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined,
  });

  const data = await response.json();
  res.status(response.status).json(data);
}
