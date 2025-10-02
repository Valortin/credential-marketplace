'use client';
import { useWallet } from '../lib/useWallet';

export default function Header() {
  const { airId, connect } = useWallet();

  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Credential Marketplace</h1>
        <button
          onClick={connect}
          className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-200"
        >
          {airId ? 'Connected' : 'Connect Wallet'}
        </button>
      </div>
    </header>
  );
}