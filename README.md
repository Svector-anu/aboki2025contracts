# aboki2025 Smart Contract

A Solidity smart contract for creating crypto exchange orders with Uniswap integration.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Deploy Contract
```bash
npx thirdweb deploy
```

### 3. Fill in Constructor Parameters (on Thirdweb Dashboard)

When prompted, you'll need to fill in:

- **_treasury**: Your wallet address to receive fees (e.g., `0x1234...`)
- **_protocolFeePercent**: Fee in basis points (e.g., `100` = 1%, `250` = 2.5%)

### 4. Post-Deployment Configuration

After deployment, configure these settings in the contract:

1. **Set Uniswap Router** - Call `setUniswapRouter(address)`
2. **Set WETH Address** - Call `setWETH(address)`
3. **Add Supported Tokens** - Call `setTokenSupport(address, true)` for each token

## Full Documentation

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for complete deployment instructions, network addresses, and configuration details.

## Project Structure

```
.
├── contracts/
│   └── aboki2025.sol       # Main contract
├── hardhat.config.js        # Hardhat configuration
├── package.json             # Dependencies
├── .env.example             # Environment variables template
├── DEPLOYMENT_GUIDE.md      # Detailed deployment guide
└── README.md                # This file
```

## Features

- ✅ Create orders with supported ERC20 tokens
- ✅ Swap unsupported tokens to supported ones via Uniswap
- ✅ Custom swap paths for complex token exchanges
- ✅ Protocol fee management
- ✅ Order tracking and management

## Security

- Never commit `.env` file
- Test on testnets before mainnet deployment
- Verify all addresses before configuration

## License

MIT
