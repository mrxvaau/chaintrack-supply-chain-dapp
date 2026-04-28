# ChainTrack

ChainTrack is a full-stack decentralized supply-chain tracker. It uses Ethereum as the only data store: products, current ownership, and transfer history are read from the `SupplyChain` smart contract.

## Project Structure

```text
contracts/SupplyChain.sol      Solidity contract for product ownership tracking
scripts/deploy.js              Hardhat deployment helper
frontend/                      Vite + React + Tailwind frontend
```

## Smart Contract Deployment

### Remix Sepolia Flow

1. Open Remix and create `SupplyChain.sol`.
2. Paste the contents of `contracts/SupplyChain.sol`.
3. Compile with Solidity `0.8.24`.
4. In the Deploy tab, choose `Injected Provider - MetaMask`.
5. Switch MetaMask to Sepolia and deploy `SupplyChain`.
6. Copy the deployed contract address.

### Optional Hardhat Flow

```bash
npm install
cp .env.example .env
npm run compile
npm run deploy:sepolia
```

Set `SEPOLIA_RPC_URL` and `PRIVATE_KEY` in `.env` before deploying.

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Set the deployed contract address:

```text
VITE_SUPPLY_CHAIN_ADDRESS=0xYourDeployedSepoliaContract
```

Optional read fallback when MetaMask is unavailable:

```text
VITE_SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
```

## Recommended Deployment If Vercel/Netlify Signup Is Blocked

Use GitHub Pages. ChainTrack is a static React app, so it does not need a backend server.

### GitHub Pages Flow

1. Create a GitHub repository and push this project.
2. In GitHub, open the repository settings.
3. Go to `Settings > Secrets and variables > Actions`.
4. Add this required repository secret:

```text
VITE_SUPPLY_CHAIN_ADDRESS=0xYourDeployedSepoliaContract
```

5. Optional: add this secret if you want a read-only RPC fallback:

```text
VITE_SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
```

6. Go to `Settings > Pages`.
7. Set `Source` to `GitHub Actions`.
8. Push to the `main` branch.
9. The workflow in `.github/workflows/deploy-frontend.yml` will build and publish the frontend.

Your deployed URL will look like:

```text
https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/
```

The app uses hash routing, so direct links and QR verification links work correctly on static hosts:

```text
https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/#/verify?productId=0
```

### Manual Static Hosting

You can also deploy the generated `dist` folder to any static host:

```bash
cd frontend
npm install
npm run build
```

Upload this folder:

```text
frontend/dist
```

Good alternatives:

- GitHub Pages
- Cloudflare Pages
- Firebase Hosting
- Surge
- Any cPanel/static file hosting

## Demo Flow

1. Connect MetaMask on Sepolia.
2. Add a product from `/add`.
3. Open `/dashboard` and confirm it appears from contract reads.
4. Transfer ownership from `/transfer` using the current owner wallet.
5. Verify the Product ID from `/verify` or the home page.
6. Use the generated QR code to deep-link to the verification screen.

## Notes

- There is no traditional database, local storage ledger, or backend persistence.
- The dashboard uses `getAllProductIds()` to discover contract products directly on-chain.
- Product history is stored as strings inside the contract to match the requested `Product` struct.
