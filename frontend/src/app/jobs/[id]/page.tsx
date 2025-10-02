'use client';
import { useRouter } from 'next/navigation';
import { useWallet } from '../../../lib/useWallet';
import { generateProof } from '../../../lib/zkProof';

export default function JobApplication({ params }: { params: { id: string } }) {
  const { airId } = useWallet();
  const router = useRouter();

  const handleApply = async () => {
    const proof = await generateProof({ vcHash: 'mock-hash', type: 'Degree', issuer: 'mock-issuer' });
    router.push('/jobs?applied=true');
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Apply for Job #{params.id}</h1>
      <button
        onClick={handleApply}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        disabled={!airId}
      >
        Apply with zkProof
      </button>
    </div>
  );
}