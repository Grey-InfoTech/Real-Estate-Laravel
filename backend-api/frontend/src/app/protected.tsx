import { useAuth } from '../lib/useAuth';

export default function ProtectedPage() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>You must be logged in to view this page.</div>;

  return (
    <div>
      <h2>Welcome, {user.name}!</h2>
      <p>Your email: {user.email}</p>
      {/* Add role-based UI here */}
    </div>
  );
}

