import { ethers } from 'ethers';

export const payVerificationFee = async (amount: string, contractAddress: string) => {
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const tokenContract = new ethers.Contract(
    '0xMOCA_TESTNET_ADDRESS', // 
    ['function transfer(address to, uint256 amount) returns (bool)'],
    signer
  );
  const tx = await tokenContract.transfer(contractAddress, ethers.parseEther(amount));
  await tx.wait();
};