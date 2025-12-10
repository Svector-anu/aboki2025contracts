# aboki2025 Contract - Thirdweb Deployment Guide

This guide will walk you through deploying the aboki2025 contract using Thirdweb.

## Prerequisites

- Node.js (v14 or higher)
- A wallet with funds for deployment (e.g., MetaMask)
- Basic understanding of smart contracts

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Deploy Using Thirdweb

Thirdweb makes deployment easy by providing an interactive dashboard:

```bash
npx thirdweb deploy
```

This command will:
1. Compile your contract
2. Open a browser window with the Thirdweb dashboard
3. Allow you to select your deployment network
4. Guide you through setting constructor parameters

## Step 3: Fill in Constructor Parameters

When deploying, you'll need to provide these constructor parameters:

### Required Parameters:

1. **_treasury** (address)
   - This is the wallet address that will receive protocol fees
   - Example: `0x1234567890123456789012345678901234567890`
   - **What to fill in**: Your own wallet address or a designated treasury wallet

2. **_protocolFeePercent** (uint256)
   - The fee percentage in basis points (100 = 1%, 1000 = 10%)
   - Example: `100` for 1% fee, `250` for 2.5% fee
   - Maximum allowed: `1000` (10%)
   - **What to fill in**: Your desired fee (e.g., `100` for 1%)

## Step 4: Post-Deployment Configuration

After deployment, you'll need to configure the contract by calling these functions:

### 1. Set Uniswap Router Address
Call `setUniswapRouter(address _router)` with the appropriate router address for your network:

**Common Router Addresses:**
- Ethereum Mainnet: `0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D`
- BSC Mainnet: `0x10ED43C718714eb63d5aA57B78B54704E256024E`
- Polygon Mainnet: `0xa5E0829CaCEd8fFDD4De3c43696c57F7D7A678ff` (QuickSwap)
- Base Mainnet: `0x4752ba5dbc23f44d87826276bf6fd6b1c372ad24`

### 2. Set WETH Address
Call `setWETH(address _weth)` with the appropriate WETH address for your network:

**Common WETH Addresses:**
- Ethereum Mainnet: `0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2`
- BSC Mainnet (WBNB): `0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c`
- Polygon Mainnet (WMATIC): `0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270`
- Base Mainnet: `0x4200000000000000000000000000000000000006`

### 3. Add Supported Tokens
Call `setTokenSupport(address _token, bool _isSupported)` for each token you want to support:

**Example: Supporting USDC**
```
_token: 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48 (Ethereum USDC)
_isSupported: true
```

**Common Token Addresses:**
- USDC Ethereum: `0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48`
- USDC BSC: `0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d`
- USDC Polygon: `0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174`
- USDC Base: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`

- USDT Ethereum: `0xdAC17F958D2ee523a2206206994597C13D831ec7`
- USDT BSC: `0x55d398326f99059fF775485246999027B3197955`
- USDT Polygon: `0xc2132D05D31c914a87C6611C10748AEb04B58e8F`

## Environment Variables (Optional)

If you want to use environment variables for deployment configuration:

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your details in `.env` file

**Note:** The Thirdweb dashboard handles wallet connection, so a private key in `.env` is optional.

## Networks Supported

You can deploy to any EVM-compatible network. Popular choices:
- Ethereum Mainnet
- Polygon
- Binance Smart Chain (BSC)
- Base
- Arbitrum
- Optimism
- Avalanche

## Verify Your Contract

Thirdweb automatically verifies your contract on the block explorer after deployment!

## Important Security Notes

1. **Never commit your `.env` file** - It contains sensitive information
2. **Keep your private keys secure**
3. **Test on testnets first** (Sepolia, Mumbai, BSC Testnet)
4. **Double-check all addresses** before configuration

## Testing on Testnet

Before deploying to mainnet, test on a testnet:

1. Get testnet tokens from faucets
2. Deploy using `npx thirdweb deploy` and select a testnet
3. Test all functions thoroughly
4. Once satisfied, deploy to mainnet

## Need Help?

- Thirdweb Docs: https://portal.thirdweb.com/
- Thirdweb Discord: https://discord.gg/thirdweb

## Contract Functions Overview

After deployment, your contract will have these main functions:

- `createOrder()` - Create order with supported tokens
- `createOrderWithSwap()` - Create order by swapping ETH to supported token
- `createOrderWithCustomPath()` - Create order with custom swap path
- `setUniswapRouter()` - Configure Uniswap router (owner only)
- `setWETH()` - Set WETH address (owner only)
- `setTokenSupport()` - Add/remove supported tokens (owner only)
- `setTreasury()` - Update treasury address (owner only)
- `setProtocolFeePercent()` - Update fee percentage (owner only)
