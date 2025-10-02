import { groth16 } from 'snarkjs';
import { Credential, Proof } from './types';

export const generateProof = async (credential: Credential): Promise<Proof> => {
  const input = { hasDegree: 1, issuerHash: credential.vcHash };
  const { proof, publicSignals } = await groth16.fullProve(
    input,
    'degreeProof.wasm',
    'degreeProof.zkey'
  );
  return { proof, publicSignals };
};