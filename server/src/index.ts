import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

app.get('/compose', async (_req, res) => {
  try {
    const fragment = await fetch('http://localhost:3001/fragment').then(r => r.text());
    const html = `
      <div style="padding:16px">
        <h3>Server-Side Composition</h3>
        <p>The SSC server (port 3004) fetched this fragment from Next.js (port 3001):</p>
        <div style="border:1px dashed #ccc;padding:16px;border-radius:8px">${fragment}</div>
      </div>
    `;
    res.type('html').send(html);
  } catch (e) {
    res.status(502).send('<div style="color:red">Failed to fetch Next.js fragment. Is app-next running on port 3001?</div>');
  }
});

app.listen(3004, () => console.log('SSC server running on http://localhost:3004'));
