import { HardhatUserConfig } from "hardhat";

const config: HardhatUserConfig = {
  solidity: "0.8.0",
  networks: {
    mocatestnet: {
      url: process.env.MOCA_RPC_URL || "https://testnet-rpc.moca.network",
      accounts: ["your-private-key-here"], // Replace with testnet account
    },
  },
};

export default config;