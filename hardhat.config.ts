import * as dotenv from "dotenv";
import { HardhatUserConfig } from "hardhat/config";

import "@nomicfoundation/hardhat-chai-matchers";
import "@nomicfoundation/hardhat-toolbox";
import "@nomiclabs/hardhat-ethers";
import "@nomiclabs/hardhat-etherscan";
import "@openzeppelin/hardhat-upgrades";
import "@typechain/hardhat";

import "hardhat-deploy";
import "hardhat-gas-reporter";
import "solidity-coverage";
import "solidity-docgen";
dotenv.config();

const config: HardhatUserConfig = {
  gasReporter: {
    enabled: false
  },
  solidity: {
    compilers: [
      { version: "0.8.20" },
      { version: "0.8.13" },
      { version: "0.4.18" },
      { version: "0.6.6" },
    ],
    settings: {
      optimizer: {
        enabled: true,
      }
    }
  },
  networks: {
    hardhat: {
      allowUnlimitedContractSize: true,
      loggingEnabled: false,
      saveDeployments: false,
      live: false,
    },
    bobamainnet: {
      url: "https://replica.boba.network",
      chainId: 288,
      live: true,
      accounts: process.env.DEPLOYER_PRIVATE_KEY ? [`0x${process.env.DEPLOYER_PRIVATE_KEY}`] : [],
    },
  },
  // Hardhat deploy
  namedAccounts: {
    deployer: 0,
    acc1: 1,
    acc2: 2,
    proxyAdmin: 3,
    acc3: 4,
    SwapRouter: 5
  },
  mocha: {
    timeout: 20000,
  },
}

export default config;