import { deployments, ethers, getNamedAccounts, network } from "hardhat";
import { ADDRESSES } from "../helpers/deploymentConfig";

describe("deploy oracles", () => {
  before(async function () {
    this.deploy = deployments.deploy;
    this.deployer = (await getNamedAccounts()).deployer;
    const networkName: string = network.name === "hardhat" ? "bobamainnet" : network.name;
    this.vBNBAddress = ADDRESSES[networkName].vBNBAddress;
    this.VAIAddress = ADDRESSES[networkName].VAIAddress;
    this.pythOracleAddress = ADDRESSES[networkName].pythOracleAddress;
  });

  it("AccessControlManager deployment", async function () {
    console.log("this.deployer", this.deployer);
    await this.deploy("AccessControlManager", {
      from: this.deployer,
      contract: "AccessControlManager",
      args: [],
      log: true,
      autoMine: true,
    });
    let accessControlManager = await ethers.getContract("AccessControlManager");
    this.accessControlManagerAddress = accessControlManager?.address;
  })

  it("BoundValidator deployment", async function () {
    await this.deploy("BoundValidator", {
      from: this.deployer,
      log: true,
      deterministicDeployment: false,
      args: [],
      proxy: {
        owner: this.deployer,
        proxyContract: "OptimizedTransparentProxy",
        execute: {
          methodName: "initialize",
          args: [this.accessControlManagerAddress],
        },
      },
    });
  })

  it("ResilientOracle deployment", async function () {
    const boundValidator = await ethers.getContract("BoundValidator");
    await this.deploy("ResilientOracle", {
      from: this.deployer,
      log: true,
      deterministicDeployment: false,
      args: [this.vBNBAddress, this.VAIAddress, boundValidator.address],
      proxy: {
        owner: this.proxyOwnerAddress,
        proxyContract: "OptimizedTransparentProxy",
        execute: {
          methodName: "initialize",
          args: [this.accessControlManagerAddress],
        },
      },
    });
    let accessControlManager = await ethers.getContract("AccessControlManager");
    let resilientOracle = await ethers.getContract("ResilientOracle");
    await accessControlManager?.giveCallPermission(resilientOracle.address, "setTokenConfig(TokenConfig)", this.deployer);
  })

  it("PythOracle deployment", async function () {
    await this.deploy("PythOracle", {
      contract: network.live ? "PythOracle" : "MockPythOracle",
      from: this.deployer,
      log: true,
      deterministicDeployment: false,
      args: [],
      proxy: {
        owner: this.proxyOwnerAddress,
        proxyContract: "OptimizedTransparentProxy",
        execute: {
          methodName: "initialize",
          args: network.live ? [this.pythOracleAddress, this.accessControlManagerAddress] : [this.pythOracleAddress],
        },
      },
    });

    let accessControlManager = await ethers.getContract("AccessControlManager");
    let pythOracle = await ethers.getContract("PythOracle");
    await accessControlManager?.giveCallPermission(pythOracle.address, "setTokenConfig(TokenConfig)", this.deployer);

  })
})