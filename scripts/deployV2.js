export default async function (taskArguments, hre) {
  console.log("Deploying AbokiV2Contract...");

  const { provider } = await hre.network.connect();

  // Get signers
  const accounts = await provider.request({ method: "eth_accounts" });
  const deployerAddress = accounts[0];

  console.log("Deploying with account:", deployerAddress);

  // Get balance
  const balanceHex = await provider.request({
    method: "eth_getBalance",
    params: [deployerAddress, "latest"]
  });
  const balance = BigInt(balanceHex);
  console.log("Account balance:", (Number(balance) / 1e18).toFixed(6), "ETH");

  // Deploy using hre.ethers
  const AbokiV2Contract = await hre.ethers.getContractFactory("AbokiV2Contract");
  const abokiV2 = await AbokiV2Contract.deploy(deployerAddress);

  await abokiV2.waitForDeployment();

  const contractAddress = await abokiV2.getAddress();

  console.log("\n✅ Contract deployed successfully!");
  console.log("Contract address:", contractAddress);
  console.log("\n📝 Verify with:");
  console.log(`npx hardhat verify etherscan --network base ${contractAddress} "${deployerAddress}"`);
  console.log("\n📋 Next steps:");
  console.log("1. Set Uniswap V2 Router: setUniswapV2Router(0x4752ba5dbc23f44d87826276bf6fd6b1c372ad24)");
  console.log("2. Set Uniswap V3 Router: setUniswapV3Router(0x2626664c2603336E57B271c5C0b26F421741e481)");
  console.log("3. Set Uniswap V3 Quoter: setUniswapV3Quoter(0x3d4e44Eb1374240CE5F1B871ab261CD16335B76a)");
  console.log("4. Set WETH address: setWETH(0x4200000000000000000000000000000000000006)");
  console.log("5. Add supported tokens: batchSetTokenSupport()");
}
