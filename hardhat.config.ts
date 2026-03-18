import "dotenv/config";
import hardhatToolboxMochaEthers from "@nomicfoundation/hardhat-toolbox-mocha-ethers";
import { defineConfig } from "hardhat/config";

export default defineConfig({
  // Load the official Hardhat toolbox that includes ethers support.
  plugins: [hardhatToolboxMochaEthers],

  // Solidity compiler version used for this project.
  solidity: {
    version: "0.8.28",
  },

  // Sepolia network configuration.
  // The RPC URL and private key are read from .env.
  networks: {
    sepolia: {
      type: "http",
      chainType: "l1",
      url: process.env.SEPOLIA_RPC_URL!,
      accounts: [process.env.SEPOLIA_PRIVATE_KEY!],
    },
  },
});