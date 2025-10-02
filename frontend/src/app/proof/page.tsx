'use client';
import { useState } from 'react';
import { generateProof } from '../../lib/zkProof';
import { useWallet } from '../../lib/useWallet';

export default function ProofPage() {
  const { airId } = useWallet();
  const [credential, setCredential] = useState(null);
  const [status, setStatus] = useState('');

  const handleGenerateProof = async () => {
    if (!credential) return;
    const proofData = await generateProof(credential);
    setStatus('Proof generated! Submitting to chain...');
   
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Generate Proof</h1>
      <button
        onClick={handleGenerateProof}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        disabled={!credential}
      >
        Generate zkProof
      </button>
      {status && <p className="mt-2">{status}</p>}
    </div>
  );
}