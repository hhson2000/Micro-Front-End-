# Micro Frontend Demo

Dự án demo kiến trúc micro frontend sử dụng nhiều cách tiếp cận khác nhau.

## Kiến trúc

| App | Port | Công nghệ | Vai trò |
|-----|------|-----------|---------|
| **shell** | 3000 | Vite + React + Single-SPA + Antd | App Shell / Orchestrator |
| **app-next** | 3001 | Next.js + Antd | SSR micro app |
| **app-spa** | 3002 | Vite + React + single-spa-react + Antd | Single-SPA parcel |
| **app-webcomp** | 3003 | Vite + React + Antd | Web Component |
| **server** | 3004 | Express | Server-Side Composition |

## Cài đặt

```bash
pnpm install
```

## Chạy tất cả

```bash
pnpm dev
```

Hoặc chạy từng app:

```bash
pnpm dev:shell     # http://localhost:3000
pnpm dev:next      # http://localhost:3001
pnpm dev:spa       # http://localhost:3002
pnpm dev:webcomp   # http://localhost:3003
pnpm dev:server    # http://localhost:3004
```

## Cách hoạt động

1. **Shell** (port 3000) là app chính, dùng Single-SPA làm orchestrator
2. Click **Single-SPA App** → shell load module từ port 3002 qua Single-SPA
3. Click **Web Component App** → shell load script từ port 3003, tạo custom element `<app-webcomp>`
4. Click **Next.js (SSC)** → shell gọi SSC server (3004), server fetch HTML fragment từ Next.js (3001) rồi trả về
