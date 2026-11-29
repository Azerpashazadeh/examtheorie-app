#!/usr/bin/env node
/**
 * submit-indexnow.js — Pushes all canonical URLs from sitemap.xml + llms.txt
 * directly to IndexNow (api.indexnow.org -> Bing, Yandex, Seznam, Naver,
 * powering ChatGPT Search, Microsoft Copilot & Perplexity's search index).
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const KEY = 'c8e4a9b2f7d14e60a3c58b91d2f4e7a6';
const HOST = 'examtheorie.nl';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const sitemap = fs.readFileSync(path.join(__dirname, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urlList = Array.from(
  new Set([...locs, `https://${HOST}/llms.txt`, `https://${HOST}/llms-full.txt`])
);

const payload = JSON.stringify({
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
});

const req = https.request(
  {
    hostname: 'api.indexnow.org',
    path: '/indexnow',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload),
    },
  },
  (res) => {
    let body = '';
    res.on('data', (chunk) => (body += chunk));
    res.on('end', () => {
      console.log(`IndexNow HTTP ${res.statusCode} (${urlList.length} URLs submitted)`);
      if (body) console.log('Response:', body);
      if (res.statusCode !== 200 && res.statusCode !== 202) {
        process.exitCode = 1;
      }
    });
  }
);

req.on('error', (err) => {
  console.error('IndexNow error:', err.message);
  process.exitCode = 1;
});

req.write(payload);
req.end();
