import { Card, Statistic, Row, Col } from 'antd';

export default function Home() {
  return (
    <Card title="Next.js SSR App" style={{ maxWidth: 600 }}>
      <p>This app is rendered server-side by <b>Next.js</b> (port 3001) and composed via <b>SSC</b> (port 3004).</p>
      <Row gutter={16}>
        <Col span={8}><Statistic title="Users" value={1128} /></Col>
        <Col span={8}><Statistic title="Revenue" value={9280} prefix="$" /></Col>
        <Col span={8}><Statistic title="Growth" value={12.5} suffix="%" /></Col>
      </Row>
    </Card>
  );
}
