'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { logout } from '../../lib/auth';

export default function LogoutPage() {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(true);

  useEffect(() => {
    const performLogout = async () => {
      await logout();
      setLoggingOut(false);
      // Redirect to login page after a brief delay
      setTimeout(() => {
        router.replace('/login');
      }, 1500);
    };

    performLogout();
  }, [router]);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="text-center">
        {loggingOut ? (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
            <p className="text-lg">Logging out...</p>
          </>
        ) : (
          <>
            <div className="text-green-600 text-2xl mb-4">✓</div>
            <p className="text-lg">Successfully logged out</p>
            <p className="text-sm text-gray-600 mt-2">Redirecting to login page...</p>
          </>
        )}
      </div>
    </div>
  );
}