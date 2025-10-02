pragma solidity ^0.8.0;
import "@moca/air-credentials/contracts/VC.sol";

contract CredentialIssuer is VC {
  function issueDegree(address holder, string memory field, uint256 date) public {
    bytes32 vcHash = keccak256(abi.encodePacked(holder, field, date));
    _mintCredential(holder, vcHash, "Degree");
  }
}