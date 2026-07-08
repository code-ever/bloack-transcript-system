require("@nomiclabs/hardhat-ethers");

module.exports = {
  solidity: "0.8.20",

  networks: {
    ganache: {
      url: "http://127.0.0.1:7545",

      // Replace with your Ganache private key
      accounts: [
        "YOUR_GANACHE_PRIVATE_KEY"
      ]
    }
  }
};