# SmartDeposit MVP

A decentralized protocol for managing rental security deposits with yield generation on Base blockchain.

## 🚀 Features

- **Automated Deposit Management**: Smart contract-driven flows for secure deposit handling
- **Yield Generation**: Deposits are staked on Aave, earning ~3.5% APY while locked
- **Dispute Resolution**: Built-in arbitration services for handling damage claims
- **Transparent & Verifiable**: All contracts are open source and verifiable on Basescan

## 📁 Project Structure

```
smart-deposit-mvp/
├── contracts/          # Solidity smart contracts
│   ├── SmartDeposit.sol
│   └── mocks/
│       └── MockAave.sol
├── scripts/            # Deployment scripts
│   ├── deploy.ts
│   └── simulateYield.ts
├── frontend/           # Next.js frontend application
│   ├── src/
│   │   ├── pages/
│   │   ├── abis/
│   │   └── wagmi.ts
│   └── package.json
└── hardhat.config.ts   # Hardhat configuration
```

## 🛠️ Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- Hardhat
- A wallet with Base Sepolia ETH for testing

### Installation

1. Clone the repository:
```bash
git clone https://github.com/tylermalin/securitydeposit.git
cd securitydeposit
```

2. Install dependencies:
```bash
npm install
cd frontend && npm install && cd ..
```

3. Set up environment variables:
```bash
# Root .env file
PRIVATE_KEY=your_private_key_here

# Frontend .env.local file
NEXT_PUBLIC_CONTRACT_ADDRESS=0x113b640BC70ABA1b2C0ed77F3aA90ebFcEF86cBb
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
NEXT_PUBLIC_USDC_ADDRESS=0x036CbD53842c5426634e7929541eC2318f3dCF7e
```

## 📝 Deployment

### Smart Contracts

Deploy to Base Sepolia (testnet):
```bash
npx hardhat run scripts/deploy.ts --network baseSepolia
```

Deploy to Base Mainnet:
```bash
npx hardhat run scripts/deploy.ts --network baseMainnet
```

### Frontend (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

## 🔗 Deployed Contracts (Base Sepolia)

- **SmartDeposit**: `0x113b640BC70ABA1b2C0ed77F3aA90ebFcEF86cBb`
- **MockPool**: `0x8A3c21c69246048E09D435B681780EcB2379f9f0`
- **USDC**: `0x036CbD53842c5426634e7929541eC2318f3dCF7e`

View on [Basescan](https://sepolia.basescan.org)

## ⚠️ Security Notice

This is an MVP version. Smart contracts have not been audited yet. Use at your own risk.

## 📄 License

MIT

