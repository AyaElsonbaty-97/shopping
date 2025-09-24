'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { verifyToken } from '@/auth';
import { Button } from '@/components/ui/button';

export default function TokenVerification() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleVerifyToken = async () => {
    setLoading(true);
    setMessage(null);
    setError(null);

    if (!session?.token) {
      setError('No authentication token found. Please log in again.');
      setLoading(false);
      return;
    }

    try {
      const result = await verifyToken(session.token);

      if ('status' in result && result.status === 'success') {
        setMessage('Token is valid! ' + result.message);
      } else {
        setError(result.message || 'Token verification failed');
      }
    } catch (err) {
      setError('An error occurred while verifying token');
      console.error('Token verification error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Token Verification</h2>

      {message && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-md">
          {message}
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
          {error}
        </div>
      )}

      <Button
        onClick={handleVerifyToken}
        disabled={loading}
        className="w-full"
      >
        {loading ? 'Verifying Token...' : 'Verify Token'}
      </Button>
    </div>
  );
}
