export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const apiKey = req.headers['authorization'];
  const { action, request_id } = req.query;

  try {
    let url, method, body;

    if (action === 'run') {
      url = 'https://cloud.higgsfield.ai/api/v1/run';
      method = 'POST';
      body = JSON.stringify(req.body);
    } else if (action === 'status') {
      url = `https://cloud.higgsfield.ai/api/v1/status/${request_id}`;
      method = 'GET';
    } else {
      return res.status(400).json({ error: 'Unknown action' });
    }

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': apiKey,
      },
      ...(body ? { body } : {}),
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
