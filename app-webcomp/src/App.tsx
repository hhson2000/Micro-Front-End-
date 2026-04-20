import { Card, Progress, Space, Alert, ConfigProvider, theme as antTheme } from 'antd';
import { useSharedStore } from '../../shared/store';

export default function App() {
  const user = useSharedStore((s) => s.user);
  const theme = useSharedStore((s) => s.theme);
  const lastTask = useSharedStore((s) => s.lastTask);

  return (
    <ConfigProvider theme={{ algorithm: theme === 'dark' ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm }}>
      <Card title="Web Component App" style={{ maxWidth: 600 }}>
        <p>Hello <b>{user.name}</b> — from Zustand Store</p>

        {lastTask && (
          <Alert
            type="info"
            showIcon
            style={{ marginBottom: 16 }}
            message={`Task selected: "${lastTask.name}" (${lastTask.status})`}
            description="Updated via Zustand shared store from Single-SPA App"
          />
        )}

        <Space direction="vertical" style={{ width: '100%' }}>
          <div>Project Alpha <Progress percent={80} /></div>
          <div>Project Beta <Progress percent={45} status="active" /></div>
          <div>Project Gamma <Progress percent={100} /></div>
        </Space>
      </Card>
    </ConfigProvider>
  );
}
