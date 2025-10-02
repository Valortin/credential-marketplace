'use client';
import { useWallet } from '../lib/useWallet';

export default function Home() {
  const { airId, connect, error } = useWallet();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="p-6 bg-white rounded shadow-md">
        <h1 className="text-2xl font-bold mb-4">Credential Marketplace</h1>
        {airId ? (
          <p>Connected as {airId.address}</p>
        ) : (
          <button
            onClick={connect}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Connect with AIR ID
          </button>
        )}
        {error && <p className="text-red-500">{error}</p>}
      </div>
    </div>
  );
}