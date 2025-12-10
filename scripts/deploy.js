async function main() {
  console.log("Deploying aboki2025 contract...");

  // Import ethers dynamically from hardhat context
  const hre = await import("hardhat");
  const ethers = hre.default.ethers;

  // Get the deployer's address
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", balance.toString());

  // Constructor parameters
  const treasury = deployer.address; // Using deployer address as treasury
  const protocolFeePercent = 100; // 1% fee (100 basis points)

  console.log("\nConstructor parameters:");
  console.log("Treasury address:", treasury);
  console.log("Protocol fee:", protocolFeePercent, "basis points (1%)");

  // Deploy the contract
  const Aboki2025 = await ethers.getContractFactory("aboki2025");
  const aboki = await Aboki2025.deploy(treasury, protocolFeePercent);

  await aboki.waitForDeployment();

  const contractAddress = await aboki.getAddress();

  console.log("\n✅ Contract deployed successfully!");
  console.log("Contract address:", contractAddress);
  console.log("\n📝 Verify with:");
  console.log(`npx hardhat verify --network base ${contractAddress} "${treasury}" "${protocolFeePercent}"`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
