# Quick Start: Push to Git & Deploy to Vercel

## 🚀 Quick Commands

### 1. Push to GitHub
```bash
cd /Users/tylermalin/smart-deposit-mvp
git add .
git commit -m "Initial commit: SmartDeposit MVP"
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel

**Via Dashboard (Easiest):**
1. Go to https://vercel.com
2. Click "Add New Project"
3. Import `tylermalin/securitydeposit`
4. Set **Root Directory** to `frontend`
5. Add environment variables (see below)
6. Click Deploy

**Environment Variables for Vercel:**
```
NEXT_PUBLIC_CONTRACT_ADDRESS=0x113b640BC70ABA1b2C0ed77F3aA90ebFcEF86cBb
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=f4c29f394f852dd6c37acd6f79df0e55
NEXT_PUBLIC_USDC_ADDRESS=0x036CbD53842c5426634e7929541eC2318f3dCF7e
```

## ⚠️ Important Notes

1. **Never commit `.env` files** - They're already in `.gitignore`
2. **Set Root Directory** in Vercel to `frontend` (not root)
3. **Environment variables** must start with `NEXT_PUBLIC_` to be accessible in browser
4. **Test on Base Sepolia** network before sharing

## 📋 Pre-Push Checklist

- [x] `.env` files are in `.gitignore`
- [x] GitHub link updated in frontend
- [x] README.md created
- [x] Contract addresses documented
- [ ] Ready to push!

## 🔗 Important Links

- **GitHub Repo**: https://github.com/tylermalin/securitydeposit
- **SmartDeposit Contract**: https://sepolia.basescan.org/address/0x113b640BC70ABA1b2C0ed77F3aA90ebFcEF86cBb
- **MockPool Contract**: https://sepolia.basescan.org/address/0x8A3c21c69246048E09D435B681780EcB2379f9f0

