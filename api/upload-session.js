import crypto from 'node:crypto';

const DEFAULT_FOLDER_ID = '1GsG3Q6JpJxcvgEoXCiqNafz2mLF1bhn5';

function base64UrlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8');
  return buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

async function getAccessToken(clientEmail, privateKey) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64UrlEncode(JSON.stringify({
    iss: clientEmail,
    scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/drive',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now
  }));

  const unsigned = `${header}.${claim}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsigned);
  signer.end();
  const signature = base64UrlEncode(signer.sign(privateKey));
  const assertion = `${unsigned}.${signature}`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    })
  });

  if (!tokenRes.ok) {
    const text = await tokenRes.text();
    throw new Error(`Google OAuth error (${tokenRes.status}): ${text}`);
  }
  const tokenJson = await tokenRes.json();
  return tokenJson.access_token;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method Not Allowed' });
    return;
  }

  try {
    const rawJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
    if (!rawJson) {
      res.status(500).json({
        ok: false,
        error: '尚未在 Vercel 設定環境變數 GOOGLE_SERVICE_ACCOUNT_JSON'
      });
      return;
    }

    const creds = JSON.parse(rawJson);
    const clientEmail = creds.client_email;
    const privateKey = (creds.private_key || '').replace(/\\n/g, '\n');
    const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID || DEFAULT_FOLDER_ID;

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const filename = String(body.filename || '922_upload').slice(0, 180);
    const mimeType = String(body.mimeType || 'application/octet-stream');
    const description = [
      body.seat ? `Seat: ${body.seat}` : '',
      body.category ? `Category: ${body.category}` : '',
      body.caption ? `Caption: ${body.caption}` : ''
    ].filter(Boolean).join(' | ');

    const accessToken = await getAccessToken(clientEmail, privateKey);

    const headers = {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json; charset=UTF-8',
      'X-Upload-Content-Type': mimeType
    };
    if (req.headers.origin) {
      headers['Origin'] = req.headers.origin;
    }

    const initRes = await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&supportsAllDrives=true',
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name: filename,
          parents: [folderId],
          description
        })
      }
    );

    if (!initRes.ok) {
      const errText = await initRes.text();
      res.status(initRes.status).json({ ok: false, error: `Drive init failed: ${errText}` });
      return;
    }

    const uploadUrl = initRes.headers.get('location');
    if (!uploadUrl) {
      res.status(502).json({ ok: false, error: 'Google Drive 未回傳 uploadUrl' });
      return;
    }

    res.status(200).json({ ok: true, uploadUrl });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message || String(err) });
  }
}
