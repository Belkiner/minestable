require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.20",
  networks: {
    opnet: {
      url: "https://rpc.opnet.network", // заміни на актуальний RPC
      accounts: [process.env.PRIVATE_KEY]
    }
  }
};
