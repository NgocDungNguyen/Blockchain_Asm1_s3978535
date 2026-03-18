import "dotenv/config";
import { network } from "hardhat";

// Connect to the selected network using Hardhat + ethers.
const { ethers } = await network.connect();

async function main() {
  // Read values from the .env file.
  // TOKEN_ADDRESS = deployed ERC-20 contract address
  // JEFF_ADDRESS  = Jeff's Sepolia wallet address (to be added later)
  // STUDENT_ID    = your student ID
  const tokenAddress = process.env.TOKEN_ADDRESS;
  const jeffAddress = process.env.JEFF_ADDRESS;
  const studentId = process.env.STUDENT_ID;

  // Stop immediately if any required value is missing.
  if (!tokenAddress || !jeffAddress || !studentId) {
    throw new Error("Missing TOKEN_ADDRESS, JEFF_ADDRESS, or STUDENT_ID in .env");
  }

  // Extract the last 3 digits of the student ID.
  // For 3978535, this becomes "535".
  const last3 = studentId.slice(-3);

  // Convert the token amount into ERC-20 base units.
  // OpenZeppelin ERC-20 uses 18 decimals by default.
  const amount = ethers.parseUnits(last3, 18);

  // Create the exact payload required by the assignment.
  // This string is ABI-encoded into the transaction calldata.
  const tag = `FINAL-${studentId}`;

  // Connect to the already deployed token contract.
  const token = await ethers.getContractAt("MyToken", tokenAddress);

  console.log("Token:", tokenAddress);
  console.log("To:", jeffAddress);
  console.log("Amount:", last3);
  console.log("Tag:", tag);

  // Execute the token transfer and include the FINAL-... tag in the same transaction.
  const tx = await token.transferWithTag(jeffAddress, amount, tag);

  console.log("Transaction submitted:", tx.hash);

  // Wait for the transaction to be confirmed on Sepolia.
  const receipt = await tx.wait();

  console.log("Confirmed in block:", receipt.blockNumber);
  console.log("Interaction tx hash:", receipt.hash);
}

// Catch errors so debugging is easier if JEFF_ADDRESS is missing or incorrect.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});