import { Card, Table, Tag, Typography } from 'antd';
import { useSharedStore, type TaskSelectedEvent } from '../../shared/store';

const { Text } = Typography;

const data = [
  { key: '1', name: 'Task A', status: 'done' },
  { key: '2', name: 'Task B', status: 'in-progress' },
  { key: '3', name: 'Task C', status: 'todo' },
];

const columns = [
  { title: 'Task', dataIndex: 'name', key: 'name' },
  {
    title: 'Status', dataIndex: 'status', key: 'status',
    render: (s: string) => (
      <Tag color={s === 'done' ? 'green' : s === 'in-progress' ? 'blue' : 'default'}>{s}</Tag>
    ),
  },
];

export default function App() {
  const user = useSharedStore((s) => s.user);
  const selectTask = useSharedStore((s) => s.selectTask);

  return (
    <Card title="Single-SPA Parcel App" style={{ maxWidth: 600 }}>
      <p>Hello <b>{user.name}</b> ({user.role}) — from Zustand Store</p>
      <p><Text type="secondary">Click a row to update shared store</Text></p>
      <Table
        dataSource={data}
        columns={columns}
        pagination={false}
        size="small"
        onRow={(record) => ({ onClick: () => selectTask(record as TaskSelectedEvent) })}
        style={{ cursor: 'pointer' }}
      />
    </Card>
  );
}
