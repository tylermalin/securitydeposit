import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  
  // Replace with your deployed MockPool address
  const MOCK_POOL_ADDRESS = process.env.MOCK_POOL_ADDRESS || "0xYourMockPoolAddress";
  const SMART_DEPOSIT_ADDRESS = process.env.SMART_DEPOSIT_ADDRESS || "0xYourSmartDepositAddress";
  const YIELD_AMOUNT = ethers.parseUnits("50", 6); // $50 USDC yield

  // Get the MockPool contract
  const MockPool = await ethers.getContractFactory("MockPool");
  const mockPool = MockPool.attach(MOCK_POOL_ADDRESS);

  // Get the aToken address
  const USDC_ADDRESS = process.env.USDC_ADDRESS || "0x036CbD53842c5426634e7929541eC2318f3dCF7e";
  const reserveData = await mockPool.getReserveData(USDC_ADDRESS);
  const aTokenAddress = reserveData.aTokenAddress;

  // Get the MockAToken contract
  const MockAToken = await ethers.getContractFactory("MockAToken");
  const aToken = MockAToken.attach(aTokenAddress);

  console.log("Simulating yield...");
  console.log("Target:", SMART_DEPOSIT_ADDRESS);
  console.log("Amount:", ethers.formatUnits(YIELD_AMOUNT, 6), "USDC");

  const tx = await aToken.simulateYield(SMART_DEPOSIT_ADDRESS, YIELD_AMOUNT);
  await tx.wait();

  console.log("✅ Yield simulated! Check your frontend dashboard.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

