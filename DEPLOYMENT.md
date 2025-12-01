# Deployment Guide: Git Push & Vercel Setup

## Step-by-Step Instructions

### 1. Git Setup & Push

#### Initial Setup
```bash
# Navigate to project root
cd smart-deposit-mvp

# Check git status
git status

# Add all files (excluding .gitignore items)
git add .

# Commit changes
git commit -m "Initial commit: SmartDeposit MVP with frontend and contracts"

# Add remote (if not already added)
git remote add origin https://github.com/tylermalin/securitydeposit.git

# Push to GitHub
git push -u origin main
```

**If you get an error about branch name:**
```bash
# Check current branch
git branch

# Rename to main if needed
git branch -M main

# Push again
git push -u origin main
```

### 2. Vercel Deployment

#### Option A: Via Vercel Dashboard (Recommended)

1. **Go to Vercel**: https://vercel.com
2. **Sign in** with GitHub
3. **Click "Add New Project"**
4. **Import** your `securitydeposit` repository
5. **Configure Project**:
   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build` (or leave default)
   - **Output Directory**: `.next` (or leave default)
   - **Install Command**: `npm install`

6. **Set Environment Variables** in Vercel:
   - `NEXT_PUBLIC_CONTRACT_ADDRESS` = `0x113b640BC70ABA1b2C0ed77F3aA90ebFcEF86cBb`
   - `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` = `f4c29f394f852dd6c37acd6f79df0e55`
   - `NEXT_PUBLIC_USDC_ADDRESS` = `0x036CbD53842c5426634e7929541eC2318f3dCF7e`
   - `NEXT_PUBLIC_NETWORK` = `base-sepolia` (optional)

7. **Click "Deploy"**

#### Option B: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to frontend directory
cd frontend

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No (first time)
# - Project name? smart-deposit (or your choice)
# - Directory? ./
# - Override settings? No
```

### 3. Post-Deployment Checklist

- [ ] Verify site loads at Vercel URL
- [ ] Test wallet connection
- [ ] Verify contract addresses are correct
- [ ] Test on Base Sepolia network
- [ ] Share preview URL with team

### 4. Environment Variables Reference

**Required for Frontend:**
- `NEXT_PUBLIC_CONTRACT_ADDRESS` - Deployed SmartDeposit contract
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` - WalletConnect project ID
- `NEXT_PUBLIC_USDC_ADDRESS` - USDC token address

**Optional:**
- `NEXT_PUBLIC_NETWORK` - Network identifier (base-sepolia or base)

**Never commit these:**
- `PRIVATE_KEY` - Keep in local `.env` only
- Any secrets or API keys

### 5. Troubleshooting

**Git Push Issues:**
- If remote already exists: `git remote set-url origin https://github.com/tylermalin/securitydeposit.git`
- If branch mismatch: `git push -u origin main --force` (use with caution)

**Vercel Build Issues:**
- Check build logs in Vercel dashboard
- Ensure `frontend` is set as root directory
- Verify all environment variables are set
- Check Node.js version (should be 18+)

**Frontend Issues:**
- Clear browser cache
- Check network is set to Base Sepolia
- Verify WalletConnect Project ID is correct
- Check browser console for errors

### 6. Team Review Checklist

Before sharing with team:
- [ ] All contracts deployed and verified
- [ ] Frontend deployed to Vercel
- [ ] Environment variables configured
- [ ] GitHub repository is public/accessible
- [ ] README.md is complete
- [ ] Contract addresses are documented
- [ ] Testnet USDC faucet link provided (if needed)

### 7. Sharing with Team

**Share these links:**
- **Live Site**: Your Vercel deployment URL
- **GitHub Repo**: https://github.com/tylermalin/securitydeposit
- **Contract Explorer**: 
  - SmartDeposit: https://sepolia.basescan.org/address/0x113b640BC70ABA1b2C0ed77F3aA90ebFcEF86cBb
  - MockPool: https://sepolia.basescan.org/address/0x8A3c21c69246048E09D435B681780EcB2379f9f0

**Testing Instructions:**
1. Connect wallet (MetaMask recommended)
2. Switch to Base Sepolia network
3. Get testnet USDC from faucet
4. Approve USDC spending
5. Deposit 1 USDC
6. Check balance updates

