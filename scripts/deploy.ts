import { ethers } from "hardhat";

async function main() {
  const CredentialIssuer = await ethers.getContractFactory("CredentialIssuer");
  const issuer = await CredentialIssuer.deploy();
  await issuer.deployed();
  console.log("CredentialIssuer deployed to:", issuer.address);

  const MarketplaceVerifier = await ethers.getContractFactory("MarketplaceVerifier");
  const verifier = await MarketplaceVerifier.deploy("0xOracleAddress"); // Replace with actual oracle address
  await verifier.deployed();
  console.log("MarketplaceVerifier deployed to:", verifier.address);

  const Marketplace = await ethers.getContractFactory("Marketplace");
  const marketplace = await Marketplace.deploy();
  await marketplace.deployed();
  console.log("Marketplace deployed to:", marketplace.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});