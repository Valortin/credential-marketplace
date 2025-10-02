pragma solidity ^0.8.0;

contract Marketplace {
  mapping(uint => Job) public jobs;
  uint public jobCount;

  struct Job {
    string title;
    string requirements;
    address recruiter;
  }

  function postJob(string memory title, string memory requirements) public {
    jobCount++;
    jobs[jobCount] = Job(title, requirements, msg.sender);
  }
}