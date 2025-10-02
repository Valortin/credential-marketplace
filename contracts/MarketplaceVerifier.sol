pragma solidity ^0.8.0;
import "@moca/air-oracle/contracts/IdentityOracle.sol";

contract MarketplaceVerifier {
  address public oracle;

  constructor(address _oracle) {
    oracle = _oracle;
  }

  function verifyProof(bytes calldata proof, uint[2] calldata publicSignals, address applicant) external view returns (bool) {
    require(IdentityOracle(oracle).verifyProof(proof, publicSignals), "Invalid ZKP");
    return true;
  }
}