import { deployments, ethers, getNamedAccounts, network } from "hardhat";
import { assets, getOraclesData } from "../helpers/deploymentConfig";

describe("check token prices", () => {
  before(async function () {
    this.deploy = deployments.deploy;
    this.deployer = (await getNamedAccounts()).deployer;
    this.networkName = network.name === "hardhat" ? "bobamainnet" : network.name;
  });

  it("check token price from resilient oracle", async function () {
    const resilientOracle = await ethers.getContract("ResilientOracle");
    for (const asset of assets[this.networkName]) {
      console.log(`check token price from resilient oracle for ${asset.token}`);
      const mock = await ethers.getContract(`Mock${asset.token}`);
      let price = await resilientOracle.getPrice(mock.address);
      console.log(`token ${asset.token} price is ${price}`);
    }
  })
})