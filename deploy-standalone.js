import { ethers } from 'ethers';
import { readFileSync } from 'fs';
import 'dotenv/config';

async function main() {
  console.log("Deploying AbokiV2Contract to Base...\n");

  // Setup provider and wallet
  const provider = new ethers.JsonRpcProvider("https://mainnet.base.org");
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

  console.log("Deploying with account:", wallet.address);
  const balance = await provider.getBalance(wallet.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH\n");

  // Read compiled contract
  const artifact = JSON.parse(
    readFileSync('./artifacts/contracts/AbokiV2Contract.sol/AbokiV2Contract.json', 'utf8')
  );

  // Create contract factory
  const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, wallet);

  // Deploy
  console.log("Deploying contract...");
  const contract = await factory.deploy(wallet.address);

  console.log("Waiting for deployment...");
  await contract.waitForDeployment();

  const address = await contract.getAddress();

  console.log("\n✅ Contract deployed successfully!");
  console.log("Contract address:", address);
  console.log("\n📝 Verify with:");
  console.log(`npx hardhat verify etherscan --network base ${address} "${wallet.address}"`);
  console.log("\n📋 Base Network Addresses:");
  console.log("Uniswap V2 Router: 0x4752ba5dbc23f44d87826276bf6fd6b1c372ad24");
  console.log("Uniswap V3 Router: 0x2626664c2603336E57B271c5C0b26F421741e481");
  console.log("Uniswap V3 Quoter: 0x3d4e44Eb1374240CE5F1B871ab261CD16335B76a");
  console.log("WETH: 0x4200000000000000000000000000000000000006");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
