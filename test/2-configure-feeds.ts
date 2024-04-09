import { deployments, ethers, getNamedAccounts, network } from "hardhat";
import { assets, getOraclesData } from "../helpers/deploymentConfig";

describe("configure token price feeds", () => {
  before(async function () {
    this.deploy = deployments.deploy;
    this.deployer = (await getNamedAccounts()).deployer;
    this.networkName = network.name === "hardhat" ? "bobamainnet" : network.name;
  });

  it("deploy tokens and configure resilient oracle", async function () {
    const resilientOracle = await ethers.getContract("ResilientOracle");
    const oraclesData = await getOraclesData();
    for (const asset of assets[this.networkName]) {
      const { oracle } = asset;
      console.log(`Configuring ${asset.token}`);

      await this.deploy(`Mock${asset.token}`, {
        from: this.deployer,
        log: true,
        deterministicDeployment: false,
        args: [`Mock${asset.token}`, `Mock${asset.token}`, 18],
        autoMine: true,
        contract: "BEP20Harness",
      });

      const mock = await ethers.getContract(`Mock${asset.token}`);

      console.log(`Configuring resilient oracle for ${asset.token}`);
      let tx = await resilientOracle.setTokenConfig({
        asset: mock.address,
        oracles: oraclesData[oracle].oracles,
        enableFlagsForOracles: oraclesData[oracle].enableFlagsForOracles,
      });
      await tx.wait(1);

      if (!network.live) {
        console.log(`Configuring ${oracle} oracle for ${asset.token}`);
        tx = await oraclesData[oracle].underlyingOracle?.setPrice(mock.address, asset.price);
        await tx.wait(1);
      }
    }
  })
})