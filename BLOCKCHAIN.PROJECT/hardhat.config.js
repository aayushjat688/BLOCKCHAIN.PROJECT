require("dotenv").config();
require("@nomicfoundation/hardhat-ethers");
require("@nomicfoundation/hardhat-chai-matchers");

const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL || "";
const DEPLOYER_PRIVATE_KEY = process.env.DEPLOYER_PRIVATE_KEY || "";

const hasValidPrivateKey =
  DEPLOYER_PRIVATE_KEY.length > 0 &&
  /^(0x)?[0-9a-fA-F]{64}$/.test(DEPLOYER_PRIVATE_KEY.trim());

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  networks: {
    hardhat: {
      chainId: 31337
    },
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 31337
    },
    ...(SEPOLIA_RPC_URL && hasValidPrivateKey
      ? {
          sepolia: {
            url: SEPOLIA_RPC_URL,
            chainId: 11155111,
            accounts: [
              DEPLOYER_PRIVATE_KEY.trim().startsWith("0x")
                ? DEPLOYER_PRIVATE_KEY.trim()
                : `0x${DEPLOYER_PRIVATE_KEY.trim()}`
            ]
          }
        }
      : {})
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};
