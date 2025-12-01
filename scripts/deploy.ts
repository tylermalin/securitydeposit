import { ethers, network } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // Configuration
  let usdcAddress: string;
  let aavePoolAddress: string;
  
  // 1. Check Network
  if (network.name === "baseSepolia" || network.name === "hardhat") {
    console.log("--- Detected Testnet ---");
    
    // A. Deploy a Mock USDC first (if you don't have one, or just use Circle's faucet address)
    // For this example, let's assume you used Circle's faucet for USDC:
    // Base Sepolia USDC: 0x036CbD53842c5426634e7929541eC2318f3dCF7e
    usdcAddress = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";

    // B. Deploy Mock Pool
    console.log("Deploying MockPool...");
    const MockPool = await ethers.getContractFactory("MockPool");
    const mockPool = await MockPool.deploy(usdcAddress);
    await mockPool.waitForDeployment();
    aavePoolAddress = await mockPool.getAddress();
    console.log("MockPool deployed to:", aavePoolAddress);

  } else {
    // Base Mainnet (Real Addresses)
    console.log("--- Detected Mainnet ---");
    usdcAddress = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
    aavePoolAddress = "0xA238Dd80C259a72e81d7e4664a9801593F98d1c5";
  }

  // 2. Deploy SmartDeposit
  console.log("Deploying SmartDeposit...");
  
  // Arguments: Landlord, Tenant, USDC, AavePool, LeaseDuration (e.g., 365 days)
  // For testing, set Landlord = Deployer, Tenant = Deployer (so you can test both sides)
  const leaseTime = 60 * 60 * 24 * 365; // 1 year
  
  const SmartDeposit = await ethers.getContractFactory("SmartDeposit");
  const smartDeposit = await SmartDeposit.deploy(
    deployer.address, // Landlord (You)
    deployer.address, // Tenant (You, for testing)
    usdcAddress,
    aavePoolAddress,
    leaseTime
  );

  await smartDeposit.waitForDeployment();

  console.log("SmartDeposit deployed to:", await smartDeposit.getAddress());
  console.log("------------------------------------------------");
  console.log("Keep these addresses for your Frontend!");
  console.log("USDC:", usdcAddress);
  console.log("Aave Pool:", aavePoolAddress);
  console.log("SmartDeposit:", await smartDeposit.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

