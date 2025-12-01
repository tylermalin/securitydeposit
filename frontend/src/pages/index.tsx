import { useAccount, useReadContract, useWriteContract } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { parseUnits } from 'viem';
import type { NextPage } from 'next';
import Head from 'next/head';

// ABI from your Hardhat compilation artifacts
import SmartDepositABI from '../abis/SmartDeposit.json';

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0xYourDeployedContractAddress";
const USDC_ADDRESS = process.env.NEXT_PUBLIC_USDC_ADDRESS || "0x036CbD53842c5426634e7929541eC2318f3dCF7e"; // Base Sepolia (testnet)
const MOCK_POOL_ADDRESS = "0x8A3c21c69246048E09D435B681780EcB2379f9f0"; // MockPool deployed on Base Sepolia
const NETWORK = process.env.NEXT_PUBLIC_NETWORK || "base-sepolia"; // base-sepolia or base
const BASE_SCAN_URL = NETWORK === "base" ? "https://basescan.org" : "https://sepolia.basescan.org";

const Home: NextPage = () => {
  const { address } = useAccount();
  const { writeContract } = useWriteContract();

  // Read State
  const { data: balance } = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi: SmartDepositABI.abi,
    functionName: 'currentBalance',
  });

  // 1. Approve USDC Spending (First Step)
  const handleApprove = () => {
    writeContract({
      address: USDC_ADDRESS as `0x${string}`,
      abi: [
        {
          name: 'approve',
          type: 'function',
          stateMutability: 'nonpayable',
          inputs: [
            { name: 'spender', type: 'address' },
            { name: 'amount', type: 'uint256' },
          ],
          outputs: [{ type: 'bool' }],
        },
      ],
      functionName: 'approve',
      args: [CONTRACT_ADDRESS as `0x${string}`, parseUnits('1', 6)], // 1 USDC
    });
  };

  // 2. Deposit Funds
  const handleDeposit = () => {
    writeContract({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi: SmartDepositABI.abi,
      functionName: 'deposit',
      args: [parseUnits('1', 6)],
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Head>
        <title>SmartDeposit Protocol</title>
        <meta name="description" content="Smart Deposit Protocol - Secure rental deposits with yield" />
        <link href="/favicon.ico" rel="icon" />
      </Head>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">SmartDeposit Protocol</h1>
          <ConnectButton />
        </div>

        {/* Hero Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-200">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Don&apos;t Send Your Security Deposit Into the Void
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Instead of sending your security deposit into the void for the next 12-36 months, 
              stake with Smart Deposit Protocol instead. We create automated, smart contract-driven 
              flows to ease the release of your deposit after you move out and provide arbitration 
              services if there is a dispute.
            </p>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <div className="flex items-center gap-3">
                <div className="text-4xl">💰</div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Best of all</p>
                  <p className="text-2xl font-bold text-green-700">
                    Your deposit earns a projected <span className="text-green-600">3.5% yield</span> while you wait!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
            <div className="text-3xl mb-3">🤖</div>
            <h3 className="font-bold text-lg mb-2 text-gray-900">Automated Flow</h3>
            <p className="text-gray-600 text-sm">
              Smart contract-driven process ensures smooth deposit release when you move out
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
            <div className="text-3xl mb-3">⚖️</div>
            <h3 className="font-bold text-lg mb-2 text-gray-900">Arbitration Services</h3>
            <p className="text-gray-600 text-sm">
              Fair dispute resolution if there are any disagreements about damages
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
            <div className="text-3xl mb-3">📈</div>
            <h3 className="font-bold text-lg mb-2 text-gray-900">Earn Yield</h3>
            <p className="text-gray-600 text-sm">
              Your deposit is staked on Aave, earning interest while locked
            </p>
          </div>
        </div>

        {/* Deposit Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Deposit</h2>
          
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-6 border border-green-200">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Current Deposit Value</h3>
            <p className="text-5xl font-mono font-bold text-green-600 mb-1">
              {balance ? (Number(balance) / 1000000).toFixed(2) : '0.00'} USDC
            </p>
            <p className="text-sm text-gray-600">Includes staking yield from Aave</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleApprove}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 font-semibold text-lg transition-colors shadow-md hover:shadow-lg"
            >
              1. Approve USDC
            </button>
            <button
              onClick={handleDeposit}
              className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 font-semibold text-lg transition-colors shadow-md hover:shadow-lg"
            >
              2. Deposit 1 USDC
            </button>
          </div>
        </div>

        {/* Smart Contract Audit & Links Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Smart Contract Audit & Links</h2>
          <p className="text-gray-600 mb-6">
            Review all deployed contracts on Basescan. All contracts are open source and verifiable.
          </p>

          {/* Audit Status */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="text-2xl">⚠️</div>
              <div>
                <h3 className="font-semibold text-yellow-900 mb-1">Audit Status</h3>
                <p className="text-sm text-yellow-800">
                  This is an MVP version. Smart contracts have not been audited yet. 
                  Use at your own risk. A formal security audit is planned for the production release.
                </p>
              </div>
            </div>
          </div>

          {/* Contract Links */}
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">SmartDeposit Contract</h3>
                  <p className="text-sm text-gray-600 font-mono break-all">{CONTRACT_ADDRESS}</p>
                  <p className="text-xs text-gray-500 mt-1">Main protocol contract handling deposits and settlements</p>
                </div>
                <a
                  href={`${BASE_SCAN_URL}/address/${CONTRACT_ADDRESS}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  View on Basescan
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>

            {NETWORK === "base-sepolia" && (
              <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">MockPool Contract</h3>
                    <p className="text-sm text-gray-600 font-mono break-all">{MOCK_POOL_ADDRESS}</p>
                    <p className="text-xs text-gray-500 mt-1">Testnet mock contract simulating Aave Pool behavior</p>
                  </div>
                  <a
                    href={`${BASE_SCAN_URL}/address/${MOCK_POOL_ADDRESS}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 whitespace-nowrap"
                  >
                    View on Basescan
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            )}

            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">USDC Token</h3>
                  <p className="text-sm text-gray-600 font-mono break-all">{USDC_ADDRESS}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {NETWORK === "base-sepolia" 
                      ? "Base Sepolia testnet USDC token" 
                      : "Base Mainnet USDC token"}
                  </p>
                </div>
                <a
                  href={`${BASE_SCAN_URL}/address/${USDC_ADDRESS}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  View on Basescan
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Source Code Links */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-3">Source Code</h3>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/tylermalin/securitydeposit"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
