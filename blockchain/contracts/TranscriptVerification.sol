// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract TranscriptVerification {

    mapping(string => string) private transcriptHashes;

    function storeTranscript(
        string memory matricNumber,
        string memory hash
    ) public {
        transcriptHashes[matricNumber] = hash;
    }

    function verifyTranscript(
        string memory matricNumber
    ) public view returns (string memory) {
        return transcriptHashes[matricNumber];
    }
}