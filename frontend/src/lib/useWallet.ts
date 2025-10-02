import { AIRKit } from '@moca/air-kit';
import { useState, useEffect } from 'react';
import { AIRID } from './types';

export const useWallet = () => {
  const [airId, setAirId] = useState<AIRID | null>(null);
  const [error, setError] = useState<string | null>(null);

  const connect = async () => {
    try {
      const air = new AIRKit({ chainId: 'moca-testnet' });
      const accounts = await air.connect();
      const id = await air.getAIRID(accounts[0]);
      setAirId({ address: accounts[0], id });
    } catch (err) {
      setError('Failed to connect wallet');
    }
  };

  return { airId, connect, error };
};