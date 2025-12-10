export default async function (taskArguments, hre) {
  const { provider } = await hre.network.connect();

  const accounts = await provider.request({ method: "eth_accounts" });
  const address = accounts[0];

  const balanceHex = await provider.request({
    method: "eth_getBalance",
    params: [address, "latest"]
  });

  const balance = BigInt(balanceHex);

  console.log("Address:", address);
  console.log("Balance (wei):", balance.toString());
  console.log("Balance (ETH):", (Number(balance) / 1e18).toFixed(18));
}
