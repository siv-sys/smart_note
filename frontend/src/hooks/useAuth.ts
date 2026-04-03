import { useState, useEffect } from 'react';

export const useAuth = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Placeholder for auth check logic
    setTimeout(() => {
      setUser({ id: '1', name: 'Admin User' });
      setLoading(false);
    }, 1000);
  }, []);

  return { user, loading };
};
