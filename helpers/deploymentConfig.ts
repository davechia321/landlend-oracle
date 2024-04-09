import { Contract } from "ethers";
import { ethers } from "hardhat";

const testnetDeployments = {
  contracts: {
    vBNB: { address: "0xd7308b14BF4008e7C7196eC35610B1427C5702EA" },
    WBNB: { address: "0xd7308b14BF4008e7C7196eC35610B1427C5702EA" },
    VAI: { address: "0xd7308b14BF4008e7C7196eC35610B1427C5702EA" },
    AccessControlManager: { address: "0xd7308b14BF4008e7C7196eC35610B1427C5702EA" },
    NormalTimelock: { address: "0xd7308b14BF4008e7C7196eC35610B1427C5702EA" },
  }
};

export interface Feed {
  [key: string]: string;
}

export interface Config {
  [key: string]: Feed;
}

export interface Asset {
  token: string;
  address: string;
  oracle: string;
  price?: string;
  stalePeriod?: number;
}

export interface Assets {
  [key: string]: Asset[];
}

export interface NetworkAddress {
  [key: string]: string;
}

export interface PreconfiguredAddresses {
  [key: string]: NetworkAddress;
}

export interface AccessControlEntry {
  caller: string;
  target: string;
  method: string;
}

export interface Oracle {
  oracles: [string, string, string];
  enableFlagsForOracles: [boolean, boolean, boolean];
  underlyingOracle: Contract;
  getTokenConfig?: (asset: Asset, networkName: string) => void;
  getDirectPriceConfig?: (asset: Asset) => void;
  getStalePeriodConfig?: (asset: Asset) => string[];
}

export interface Oracles {
  [key: string]: Oracle;
}

export const addr0000 = "0x0000000000000000000000000000000000000000";
export const DEFAULT_STALE_PERIOD = 24 * 60 * 60; // 24 hrs
const STALE_PERIOD_100M = 60 * 100; // 100 minutes (for pricefeeds with heartbeat of 1 hr)
const STALE_PERIOD_26H = 60 * 60 * 26; // 26 hours (pricefeeds with heartbeat of 24 hr)
export const ANY_CONTRACT = ethers.constants.AddressZero;

export const ADDRESSES: PreconfiguredAddresses = {
  bobamainnet: {
    vBNBAddress: testnetDeployments.contracts.vBNB.address,
    WBNBAddress: testnetDeployments.contracts.WBNB.address,
    VAIAddress: testnetDeployments.contracts.VAI.address,
    pythOracleAddress: "0x4374e5a8b9C22271E9EB878A2AA31DE97DF15DAF",
    sidRegistryAddress: "0xfFB52185b56603e0fd71De9de4F6f902f05EEA23",
    acm: testnetDeployments.contracts.AccessControlManager.address,
    timelock: testnetDeployments.contracts.NormalTimelock.address,
  }
};

export const chainlinkFeed: Config = {
  ethereum: {
    WBTC: "0xF4030086522a5bEEa4988F8cA5B36dbC97BeE88c",
    WETH: "0x5f4eC3Df9cbd43714FE2740f5E3616155c5b8419",
    USDT: "0x3E7d1eAB13ad0104d2750B8863b489D65364e32D",
    USDC: "0x8fFfFfd4AfB6115b954Bd326cbe7B4BA576818f6",
    XVS: "0xa2a8507DEb233ceE4F5594044C259DD0582339CC",
    CRV: "0xCd627aA160A6fA45Eb793D19Ef54f5062F20f33f",
    crvUSD: "0xEEf0C605546958c1f899b6fB336C20671f9cD49F",
    stETH: "0xCfE54B5cD566aB89272946F602D76Ea879CAb4a8",
  },
};

export const redstoneFeed: Config = {
  sepolia: {
    XVS: "0x0d7697a15bce933cE8671Ba3D60ab062dA216C60",
  },
};

export const pythID: Config = {
  bobamainnet: {
    AAVE: "0x2b9ab1e972a281585084148ba1389800799bd4be63b957507db1349314e47445",
    USDT: "0x2b89b9dc8fdf9f34709a5b106b472f0f39bb6ca9ce04b0fd7f2e971688e2e53b",
    USDC: "0xeaa020c61cc479712813461ce153894a96a6c00b21ed0cfc2798d1f9a9e9c94a",
    AUTO: "0xc7c60099c12805bea1ae4df2243d6fe72b63be3adeb2208195e844734219967b",
    BNX: "0x59671f59d12dc81bae078754b7469c7434528a66d3fa91193cf204460c198f9b",
    ETH: "0xff61491a931112ddf1bd8147cd1b641375f79f5825126d665480874634fd0ace",
    BTC: "0xe62df6c8b4a85fe1a67db44dc12de5db330f7ac66b72dc658afedf0f4a415b43",
    CAKE: "0x2356af9529a1064d41e32d617e2ce1dca5733afa901daba9e2b68dee5d53ecf9",
  },
};

export const assets: Assets = {
  bobamainnet: [
    {
      token: "BNX",
      address: "0xa8062D2bd49D1D2C6376B444bde19402B38938d0",
      oracle: "pyth",
      price: "159990000000000000000",
      stalePeriod: STALE_PERIOD_100M,
    },
    {
      token: "AUTO",
      address: "0xD9FAc4092e795c26f5F23803FA855A975bfC9973",
      oracle: "pyth",
      price: "9990000000000000000",
      stalePeriod: STALE_PERIOD_100M,
    },
    {
      token: "USDT",
      address: "0xA11c8D9DC9b66E209Ef60F0C8D969D3CD988782c",
      oracle: "pyth",
      price: "10000000000000000",
      stalePeriod: STALE_PERIOD_100M,
    },
    {
      token: "USDC",
      address: "0x16227D60f7a0e586C66B005219dfc887D13C9531",
      oracle: "pyth",
      price: "10000000000000000",
      stalePeriod: STALE_PERIOD_100M,
    }
  ]
};

export const getOraclesData = async (): Promise<Oracles> => {
  const chainlinkOracle = await ethers.getContractOrNull("ChainlinkOracle");
  const redstoneOracle = await ethers.getContractOrNull("RedStoneOracle");
  const binanceOracle = await ethers.getContractOrNull("BinanceOracle");
  const pythOracle = await ethers.getContractOrNull("PythOracle");

  const oraclesData: Oracles = {
    ...(chainlinkOracle
      ? {
        chainlink: {
          oracles: [chainlinkOracle.address, addr0000, addr0000],
          enableFlagsForOracles: [true, false, false],
          underlyingOracle: chainlinkOracle,
          getTokenConfig: (asset: Asset, name: string) => ({
            asset: asset.address,
            feed: chainlinkFeed[name][asset.token],
            maxStalePeriod: asset.stalePeriod ? asset.stalePeriod : DEFAULT_STALE_PERIOD,
          }),
        },
        chainlinkFixed: {
          oracles: [chainlinkOracle.address, addr0000, addr0000],
          enableFlagsForOracles: [true, false, false],
          underlyingOracle: chainlinkOracle,
          getDirectPriceConfig: (asset: Asset) => ({
            asset: asset.address,
            price: asset.price,
          }),
        },
      }
      : {}),
    ...(redstoneOracle
      ? {
        redstone: {
          oracles: [redstoneOracle.address, addr0000, addr0000],
          enableFlagsForOracles: [true, false, false],
          underlyingOracle: redstoneOracle,
          getTokenConfig: (asset: Asset, name: string) => ({
            asset: asset.address,
            feed: redstoneFeed[name][asset.token],
            maxStalePeriod: asset.stalePeriod ? asset.stalePeriod : DEFAULT_STALE_PERIOD,
          }),
        },
      }
      : {}),
    ...(binanceOracle
      ? {
        binance: {
          oracles: [binanceOracle.address, addr0000, addr0000],
          enableFlagsForOracles: [true, false, false],
          underlyingOracle: binanceOracle,
          getStalePeriodConfig: (asset: Asset) => [
            asset.token,
            asset.stalePeriod ? asset.stalePeriod.toString() : DEFAULT_STALE_PERIOD.toString(),
          ],
        },
      }
      : {}),
    ...(pythOracle
      ? {
        pyth: {
          oracles: [pythOracle.address, addr0000, addr0000],
          enableFlagsForOracles: [true, false, false],
          underlyingOracle: pythOracle,
          getTokenConfig: (asset: Asset, name: string) => ({
            pythId: pythID[name][asset.token],
            asset: asset.address,
            maxStalePeriod: asset.stalePeriod ? asset.stalePeriod : DEFAULT_STALE_PERIOD,
          }),
        },
      }
      : {}),
  };

  return oraclesData;
};

export const getOraclesToDeploy = async (network: string): Promise<Record<string, boolean>> => {
  const oracles: Record<string, boolean> = {};

  assets[network].forEach(asset => {
    oracles[asset.oracle] = true;
  });

  return oracles;
};
