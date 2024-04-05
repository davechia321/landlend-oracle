import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "dotenv/config";

const config: HardhatUserConfig = {
  gasReporter: {
    enabled: false
  },
  solidity: {
    compilers: [
      { version: "0.8.13" },
      { version: "0.4.18" }
    ],
    settings: {
      optimizer: {
        enabled: true,
      }
    }
  },
  networks: {

  },
  sourcify: {
    enabled: true,
  },
  mocha: {
    timeout: 20000,
  },
}

export default config;