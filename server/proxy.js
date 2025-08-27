// server/proxy.js
require('dotenv').config();

const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const app = express();

const CWA_API_KEY = process.env.CWA_API_KEY;

app.use(cors());

app.get('/api/cwa', async (req, res) => {
  const params = new URLSearchParams(req.query).toString();
  const url = `https://opendata.cwa.gov.tw/api/v1/rest/datastore/C-B0025-001?${params}`;
  try {
    const response = await fetch(url, {
      headers: { Authorization: CWA_API_KEY }
    });
    const data = await response.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: '代理 API 失敗', detail: e.toString() });
  }
});

app.listen(3000, () => console.log('Proxy server on http://localhost:3000'));
