const path = require("path");
require("dotenv").config({
  path: path.join(__dirname, "../.env"),
});

const { ethers } = require("ethers");

// Debug (remove after it works)
console.log("=================================");
console.log("ALCHEMY_RPC_URL:", process.env.ALCHEMY_RPC_URL);
console.log("CONTRACT_ADDRESS:", process.env.CONTRACT_ADDRESS);
console.log("PRIVATE_KEY Loaded:", process.env.PRIVATE_KEY ? "YES" : "NO");
console.log("Private Key Length:", process.env.PRIVATE_KEY?.length);
console.log("Starts with 0x:", process.env.PRIVATE_KEY?.startsWith("0x"));
console.log("=================================");

const abi = [
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "hash",
        "type": "string"
      }
    ],
    "name": "storeHash",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": false,
        "internalType": "string",
        "name": "hash",
        "type": "string"
      },
      {
        "indexed": false,
        "internalType": "address",
        "name": "uploader",
        "type": "address"
      }
    ],
    "name": "TranscriptStored",
    "type": "event"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "hash",
        "type": "string"
      }
    ],
    "name": "verifyHash",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

const provider = new ethers.JsonRpcProvider(
  process.env.ALCHEMY_RPC_URL
);

const wallet = new ethers.Wallet(
  process.env.PRIVATE_KEY,
  provider
);

const contract = new ethers.Contract(
  process.env.CONTRACT_ADDRESS,
  abi,
  wallet
);

module.exports = contract;