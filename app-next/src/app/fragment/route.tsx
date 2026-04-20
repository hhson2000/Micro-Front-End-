import { NextResponse } from 'next/server';

export async function GET() {
  const html = `
    <div style="max-width:600px;font-family:sans-serif">
      <div style="background:#fafafa;border:1px solid #d9d9d9;border-radius:8px;padding:24px">
        <h3 style="margin-top:0">Next.js SSR Fragment</h3>
        <p>This HTML fragment was <b>server-side rendered</b> by Next.js and composed by the SSC server.</p>
        <div style="display:flex;gap:32px">
          <div><div style="color:#999;font-size:14px">Users</div><div style="font-size:24px">1,128</div></div>
          <div><div style="color:#999;font-size:14px">Revenue</div><div style="font-size:24px">$9,280</div></div>
          <div><div style="color:#999;font-size:14px">Growth</div><div style="font-size:24px">12.5%</div></div>
        </div>
      </div>
    </div>
  `;
  return new NextResponse(html, { headers: { 'Content-Type': 'text/html' } });
}
