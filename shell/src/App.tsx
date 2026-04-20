import { Layout, Menu, Typography, Spin, Alert, Switch, Descriptions, ConfigProvider, theme as antTheme } from 'antd';
import { mountRootParcel, type ParcelConfig } from 'single-spa';
import { useEffect, useRef, useState } from 'react';
import { useSharedStore } from '../../shared/store';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

type Route = 'home' | 'spa' | 'webcomp' | 'next';

export default function App() {
  const [current, setCurrent] = useState<Route>('home');
  const spaRef = useRef<HTMLDivElement>(null);
  const webcompRef = useRef<HTMLDivElement>(null);
  const [nextHtml, setNextHtml] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const user = useSharedStore((s) => s.user);
  const theme = useSharedStore((s) => s.theme);
  const lastTask = useSharedStore((s) => s.lastTask);
  const setTheme = useSharedStore((s) => s.setTheme);
  const isDark = theme === 'dark';

  // Single-SPA parcel
  useEffect(() => {
    if (current !== 'spa' || !spaRef.current) return;
    let parcel: ReturnType<typeof mountRootParcel> | null = null;
    import(/* @vite-ignore */ 'http://localhost:3002/src/main.tsx').then((mod) => {
      if (spaRef.current) {
        parcel = mountRootParcel(mod as ParcelConfig, { domElement: spaRef.current });
      }
    });
    return () => { parcel?.unmount(); };
  }, [current]);

  // Web Component
  useEffect(() => {
    if (current !== 'webcomp' || !webcompRef.current) return;
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'http://localhost:3003/src/main.tsx';
    script.onload = () => {
      if (webcompRef.current && !webcompRef.current.querySelector('app-webcomp')) {
        webcompRef.current.appendChild(document.createElement('app-webcomp'));
      }
    };
    document.head.appendChild(script);
  }, [current]);

  // SSC
  useEffect(() => {
    if (current !== 'next') return;
    setLoading(true);
    setError('');
    fetch('http://localhost:3004/compose')
      .then(r => r.text())
      .then(html => setNextHtml(html))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [current]);

  const menuItems = [
    { key: 'home', label: 'Home' },
    { key: 'spa', label: 'Single-SPA App' },
    { key: 'webcomp', label: 'Web Component App' },
    { key: 'next', label: 'Next.js (SSC)' },
  ];

  return (
    <ConfigProvider theme={{ algorithm: isDark ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm }}>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Title level={4} style={{ color: '#fff', margin: 0 }}>Micro Frontend Demo</Title>
          <Menu theme="dark" mode="horizontal" selectedKeys={[current]} items={menuItems} onClick={({ key }) => setCurrent(key as Route)} style={{ flex: 1 }} />
          <Switch checkedChildren="🌙" unCheckedChildren="☀️" checked={isDark} onChange={(v) => setTheme(v ? 'dark' : 'light')} />
        </Header>
        <Content style={{ padding: 24 }}>
          <Descriptions size="small" bordered style={{ marginBottom: 16 }} title="Zustand Shared Store">
            <Descriptions.Item label="User">{user.name}</Descriptions.Item>
            <Descriptions.Item label="Role">{user.role}</Descriptions.Item>
            <Descriptions.Item label="Theme">{theme}</Descriptions.Item>
            <Descriptions.Item label="Last Task">
              {lastTask ? `${lastTask.name} (${lastTask.status})` : 'None — click a task in Single-SPA App'}
            </Descriptions.Item>
          </Descriptions>

          {current === 'home' && (
            <div>
              <Title level={2}>Welcome</Title>
              <p>This shell uses a <b>Zustand store</b> on <code>window.__MFE_STORE__</code> shared across all micro apps.</p>
              <ul>
                <li>Toggle 🌙/☀️ → all apps react to theme change</li>
                <li>Click a task in Single-SPA App → Shell & Web Component App see it instantly</li>
              </ul>
            </div>
          )}
          {current === 'spa' && <div ref={spaRef} />}
          {current === 'webcomp' && <div ref={webcompRef} />}
          {current === 'next' && (
            loading ? <Spin size="large" /> :
            error ? <Alert type="error" message={error} /> :
            <div dangerouslySetInnerHTML={{ __html: nextHtml }} />
          )}
        </Content>
        <Footer style={{ textAlign: 'center' }}>Micro Frontend Demo ©2026</Footer>
      </Layout>
    </ConfigProvider>
  );
}
