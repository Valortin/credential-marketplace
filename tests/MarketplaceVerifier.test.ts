import { expect } from "chai";
import { ethers } from "hardhat";

describe("MarketplaceVerifier", () => {
  it("verifies a proof", async () => {
    const MarketplaceVerifier = await ethers.getContractFactory("MarketplaceVerifier");
    const verifier = await MarketplaceVerifier.deploy("0xOracleAddress");
    // Add verification test logic
  });
});