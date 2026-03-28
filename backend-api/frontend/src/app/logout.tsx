import { useAuth } from '../lib/useAuth';

export default function LogoutButton() {
  const { logout, loading } = useAuth();
  return (
    <button onClick={logout} disabled={loading}>
      Logout
    </button>
  );
}

