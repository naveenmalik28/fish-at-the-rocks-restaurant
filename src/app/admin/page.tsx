import AdminPanel from '@/components/AdminPanel';

export const metadata = {
  title: 'Admin Control Panel',
  description: 'Manage website records, table reservations, newsletter subscribers, and edit menu specials at Fish At The Rocks.',
};

export default function AdminPage() {
  return <AdminPanel />;
}
