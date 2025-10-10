import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface DemoUser {
  id: string;
  email: string;
}

export function useAuthGuard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<DemoUser | null>(null);

  useEffect(() => {
    // Check for demo session in sessionStorage
    const checkSession = () => {
      try {
        const sessionData = sessionStorage.getItem('demo-session');
        
        if (!sessionData) {
          router.replace('/login');
          setLoading(false);
          return;
        }
        
        const session = JSON.parse(sessionData);
        if (session.user) {
          setUser(session.user);
        } else {
          router.replace('/login');
        }
      } catch (error) {
        console.error('Error checking session:', error);
        router.replace('/login');
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, [router]);

  return { user, loading };
}
