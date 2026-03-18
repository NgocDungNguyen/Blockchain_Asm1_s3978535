import { network } from "hardhat";

// Connect to the currently selected Hardhat network.
// This will be the local default network or Sepolia, depending on the command used.
const { ethers, networkName } = await network.connect();

async function main() {
  // Get the first signer from the configured wallet list.
  // On Sepolia, this will be your MetaMask account imported through .env.
  const [deployer] = await ethers.getSigners();

  console.log(`Deploying MyToken to ${networkName}...`);
  console.log(`Deployer: ${deployer.address}`);

  // Deploy the MyToken contract.
  // The constructor expects one argument: the initial owner address.
  const token = await ethers.deployContract("MyToken", [deployer.address]);

  console.log("Waiting for deployment confirmation...");

  // Wait until the deployment transaction is confirmed on-chain.
  await token.waitForDeployment();

  // Read and print the deployed contract address.
  const tokenAddress = await token.getAddress();
  console.log("Token address:", tokenAddress);

  // Read and print the deployment transaction hash.
  // This is required later for the PDF report.
  const deploymentTx = token.deploymentTransaction();
  if (deploymentTx) {
    console.log("Deployment tx hash:", deploymentTx.hash);
  }
}

// Catch errors so Hardhat exits cleanly if deployment fails.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});