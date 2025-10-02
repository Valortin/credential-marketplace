import { expect } from "chai";
import { ethers } from "hardhat";

describe("CredentialIssuer", () => {
  it("issues a degree", async () => {
    const CredentialIssuer = await ethers.getContractFactory("CredentialIssuer");
    const issuer = await CredentialIssuer.deploy();
    await issuer.issueDegree("0x123...", "CS", 2023);
  });
});