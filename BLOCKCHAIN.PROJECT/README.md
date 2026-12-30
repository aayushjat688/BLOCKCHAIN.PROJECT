# CSA - E: Innovation Reward Token (IRT)

**Blockchain Centre of Excellence • Bansal Group of Institutes, Indore**  
**Instructor:** Ravindra Kumar Nayak  
**Type:** Educational testnet-only ERC-20 prototype

> **Disclaimer:** This is an educational test-only prototype using dedicated test wallets and test ETH only. It does **not** collect personal data, handle real money, or claim to verify offline activities, identity, attendance, eligibility, ownership, intellectual property, or actual rankings. Prototype labels in the interface are strictly UI-only metadata.

---

## 1. Project Overview & Features

**Innovation Reward Token (IRT)** is a fixed-supply ERC-20 token (`1,000,000 IRT`, `18` decimals) minted once to the deployer. It has **no external mint**, **no burn**, **no payable checkout**, and **no custom ownership** (`Ownable`).

### Core Capabilities
- **Project Cards (`#showcase`)** — Three fictional innovation showcase cards (*AeroPulse Grid Monitor*, *CivicLoop Waste Router*, *PulseNote Study Synth*) with UI-only labels.
- **Credit Award Console (`#award`)** — Select a prototype card, choose Direct (`transfer`) or Delegated (`transferFrom`) mode, preview live before/after recipient balances and gas estimate, then **Confirm & Sign** or **Cancel** (zero transactions broadcast on cancel).
- **Wallet & Contract Dashboard (`#wallet`)** — Live token metadata (`name`, `symbol`, `totalSupply`, `decimals`) and connected balance read straight from the deployed contract, address balance lookup, direct transfer form, stale contract bytecode detection, and optional address override.
- **Reviewer Allowance (`#allowance`)** — Grant spending allowance (`approve`), check remaining allowance (`allowance`), execute delegated transfers (`transferFrom`), and revoke remaining permission (`approve(spender, 0)`).
- **Verified Receipts (`#receipts`)** — Filterable transaction history showing `CONFIRMED`, `PENDING`, `REJECTED`, and `CANCELLED` states, copyable tx hashes, Sepolia Etherscan links (chain `11155111`), block number, gas estimate/used, actual fee in ETH, and before/after state deltas.
- **Futuristic Responsive UI** — Charcoal, violet, and electric cyan interface built in vanilla HTML/CSS/JS with no separate backend or database required.

---

## 2. Technology Stack & Prerequisites

| Component | Version / Requirement |
| --- | --- |
| Solidity | `0.8.20` |
| OpenZeppelin Contracts | `5.2.0` |
| Hardhat | `2.26.3` |
| ethers.js | `6.13.5` (vendored locally to `frontend/vendor/ethers.umd.min.js`) |
| Node.js | `22.x` recommended (`>=22.0.0`) — verified running on local `v26.13.1` |
| Wallet | MetaMask browser extension |
| Frontend | Static HTML / CSS / JavaScript |
| Hosting | Vercel (static `frontend/` output configured via `vercel.json`) |

---

## 3. Repository Structure

```text
├── contracts/
│   └── InnovationRewardToken.sol      # Fixed-supply OpenZeppelin 5.2.0 ERC-20
├── scripts/
│   ├── deploy.js                      # Deploys contract & updates public frontend ABI/address config
│   ├── demo.js                        # Runs full acceptance walkthrough (A, B, C + award/cancel)
│   ├── copy-vendor.js                 # Copies ethers.umd.min.js to frontend/vendor/
│   └── serve.js                       # Zero-dependency local static HTTP server for frontend/
├── test/
│   └── InnovationRewardToken.test.js  # 8 automated Hardhat tests
├── frontend/
│   ├── config/contract-config.json    # Public ABI + deployed addresses per chain ID
│   ├── css/styles.css                 # Responsive charcoal / violet / electric cyan theme
│   ├── js/contract-config.js          # Browser-safe global config (auto-updated by deploy.js)
│   ├── js/app.js                      # MetaMask & ethers.js v6 contract integration
│   ├── vendor/ethers.umd.min.js       # Vendored ethers.js v6.13.5
│   └── index.html                     # Single-page static app
├── hardhat.config.js                  # Hardhat local (31337) & Sepolia (11155111) config
├── package.json & package-lock.json   # Pinned dependencies & lockfile
├── .env.example                       # Safe environment variable template
├── .gitignore                         # Ignores node_modules, .env, artifacts, cache
├── vercel.json                        # Static Vercel deployment config
└── README.md
```

---

## 4. Clean-PC Setup & Dependency Restoration

1. **Install Node.js 22.x LTS** (includes `npm`) and the **MetaMask** browser extension.
2. **Clone or extract this project folder** and open a terminal inside it.
3. **Restore exact locked dependencies:**
   ```bash
   npm ci
   ```
   *(If `package-lock.json` is unavailable or you are adding updates, run `npm install`.)*
   The `postinstall` script automatically copies `ethers.umd.min.js` into `frontend/vendor/ethers.umd.min.js` so the frontend works even offline.
4. **Optional (only for Sepolia deployment):** copy `.env.example` to `.env`:
   - Windows PowerShell: `Copy-Item .env.example .env`
   - macOS / Linux: `cp .env.example .env`

### Environment Variables (`.env`)
| Variable | Purpose | Safety Rule |
| --- | --- | --- |
| `SEPOLIA_RPC_URL` | Sepolia RPC endpoint (e.g., Alchemy / Infura) | Never commit or expose in frontend |
| `DEPLOYER_PRIVATE_KEY` | Dedicated Sepolia **testnet-only** wallet private key | Never commit, screenshot, or reuse local Hardhat keys |

> Keep `.env` untracked (already listed in `.gitignore`). Local Hardhat development requires **no** `.env` file.

---

## 5. Exact Local Run Commands

### A. Compile the Smart Contract
```bash
npm run compile
```

### B. Run Automated Hardhat Tests
```bash
npm test
```

### C. Run the Acceptance Criteria Demo (Ephemeral Network)
```bash
npm run demo
```

### D. Start a Persistent Local Hardhat Node + Deploy + Launch Frontend

Open **three terminals** in the project root:

**Terminal 1 — Local Blockchain Node (`http://127.0.0.1:8545`, Chain ID `31337`):**
```bash
npm run node
```

**Terminal 2 — Deploy `InnovationRewardToken` & Regenerate Public Frontend Config:**
```bash
npm run deploy:local
```
This deploys the contract to the running local node and updates both:
- `frontend/config/contract-config.json`
- `frontend/js/contract-config.js`

*(Optional: run the acceptance walkthrough against the live local node with `npm run demo:local`.)*

**Terminal 3 — Serve the Static Frontend:**
```bash
npm run start:frontend
```
Open **http://localhost:5173** in your browser.

---

## 6. Local MetaMask Configuration (Hardhat Local)

1. Open MetaMask → **Networks** → **Add a network manually**:
   - **Network Name:** `Hardhat Local`
   - **New RPC URL:** `http://127.0.0.1:8545`
   - **Chain ID:** `31337`
   - **Currency Symbol:** `ETH`
2. Import **only temporary local test accounts** printed by `npm run node`:
   - **Account A (Treasury / Coordinator):** first printed account (`0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`)
   - **Account B (Innovator / Reviewer Delegate):** second printed account (`0x70997970C51812dc3A010C7d01b50e0d17dc79C8`)
   - **Account C (Second Recipient):** third printed account (`0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC`)
   > Never send real funds to Hardhat test accounts and never reuse their private keys on Sepolia or Mainnet.
3. If you restart `npm run node`, **reset your MetaMask account nonce** (Settings → Advanced → Clear activity tab data) and re-run `npm run deploy:local` so the frontend config stays fresh.

---

## 7. Sepolia Testnet Deployment & Vercel Hosting

### Sepolia Deployment Steps
1. Create a dedicated testnet-only wallet in MetaMask and fund it with **Sepolia test ETH** from a faucet.
2. Fill `.env` with `SEPOLIA_RPC_URL` and `DEPLOYER_PRIVATE_KEY` (never commit `.env`).
3. Deploy:
   ```bash
   npm run deploy:sepolia
   ```
4. Note the printed contract address, tx hash, block number, and Sepolia Etherscan URL.
5. `scripts/deploy.js` automatically saves the Sepolia address and ABI under chain ID `"11155111"` in `frontend/config/contract-config.json` and `frontend/js/contract-config.js` **while preserving** the local `"31337"` config.
6. Commit the updated public config files (confirming zero secrets are included).

### Vercel Static Hosting Settings
- **Framework Preset:** `Other`
- **Build Command:** *(leave empty — static frontend)*
- **Output Directory:** `frontend` (pre-configured in `vercel.json`)
- **Environment Variables:** None required (the frontend only reads public ABI/address metadata).

### Public Deployment Links *(update after publishing)*
- **Live Vercel URL:** `<add after deploying to Vercel>`
- **GitHub Repository URL:** `<add after pushing to GitHub>`
- **Sepolia Contract Address:** `<add after running npm run deploy:sepolia>`
- **Sepolia Explorer Link:** `https://sepolia.etherscan.io/address/<contract-address>`

---

## 8. Usage Walkthrough (Acceptance Scenario)

1. Connect **Account A** in MetaMask → confirm **Token Dashboard** displays `Innovation Reward Token (IRT)`, `1,000,000 IRT` supply, `18` decimals, and balance `1,000,000 IRT`.
2. In **Wallet → Direct Token Transfer**, send `100` IRT from **A → B**. Verify A = `999,900`, B = `100`.
3. In **Reviewer Allowance → Grant Reviewer Allowance**, approve **B** for `50` IRT from **A**. Verify balances are unchanged and allowance lookup `(A, B)` = `50 IRT`.
4. Switch MetaMask to **Account B**. In **Delegated Transfer (`transferFrom`)**, send `30` IRT from **A → C**. Verify A = `999,870`, B = `100`, C = `30`, allowance = `20 IRT`.
5. Still as **B**, attempt `21` IRT from **A → C** → rejected (`ERC20InsufficientAllowance`). Switch to **C** and attempt `31` IRT from **A → C** → rejected. Verify balances & allowance remain unchanged.
6. Switch back to **A** and click **Revoke (Set to 0)** for spender **B**. Verify allowance = `0 IRT` and total supply remains `1,000,000 IRT`.
7. **Group-Specific Feature Test:**
   - Select **PROTO-01 — AeroPulse Grid Monitor**, recipient **C**, amount `10` IRT → click **Preview Award** → click **Confirm & Sign Award**. Verify C increases by `+10 IRT` and receipt appears under **Receipts**.
   - Select **PROTO-02 — CivicLoop Waste Router**, recipient **C**, amount `10` IRT → click **Preview Award** → click **Cancel Award**. Verify receipt logs `CANCELLED` (0 tx sent) and balance is unchanged.

---

## 9. Verified Local Test & Demo Evidence

### Automated Hardhat Tests (`npm test`) — 8/8 Passing
- `1. Sets exact token metadata and mints fixed 1,000,000 IRT supply to deployer` — PASS
- `2. Transfers tokens directly and updates balances with Transfer event` — PASS
- `3. Grants allowance via approve without changing balances` — PASS
- `4. Executes delegated transferFrom and decrements remaining allowance` — PASS
- `5. Reverts on insufficient balance and preserves state` — PASS
- `6. Reverts when delegated transfer exceeds allowance or sender has none` — PASS
- `7. Revokes remaining allowance and rejects zero-address receiver or spender` — PASS
- `8. Passes full acceptance criteria workflow including 10 IRT prototype award` — PASS

### Expected vs Actual Validation Table (`npm run demo`, Chain ID `31337`)
- **Contract Deployed:** `0x5FbDB2315678afecb367f032d93F642f64180aa3` (Block `1`, Gas Used `559131`)

| Operation | Expected | Actual | Status |
| --- | --- | --- | --- |
| Initial deployment | `A=1,000,000; B=0; C=0` | `A=1000000.0; B=0.0; C=0.0` | PASS |
| A transfers `100` to B | `A=999,900; B=100` | `A=999900.0; B=100.0` (Block `2`, Gas `51632`) | PASS |
| A grants B allowance `50` | `Allow=50; balances unchanged` | `Allow=50.0; A=999900.0; B=100.0` (Block `3`, Gas `46383`) | PASS |
| B sends `30` from A to C | `A=999,870; B=100; C=30; Allow=20` | `A=999870.0; B=100.0; C=30.0; Allow=20.0` (Block `4`, Gas `57665`) | PASS |
| B tries `21`; C tries `31` | Both rejected; state unchanged | Both reverted with `ERC20InsufficientAllowance`; state unchanged | PASS |
| A revokes remaining allowance | `Allow=0; Supply=1,000,000` | `Allow=0.0; Supply=1000000.0` (Block `7`, Gas `24399`) | PASS |
| Group feature: confirm `10` & cancel | `C` increases `+10`; cancel unchanged | `C: 30.0 → 40.0 → 40.0` (Block `8`, Gas `34508`; cancel sent 0 tx) | PASS |

---

## 10. Known Limitations & Troubleshooting

### Known Limitations
- Prototype cards and activity labels live strictly in the browser UI; the smart contract only records ERC-20 balances, transfers, and allowances.
- Local receipts are stored in `localStorage` inside the user's browser and do not sync across devices.
- Educational testnet-only prototype; not audited for production or real-value assets.

### Troubleshooting
- **“Stale Contract Configuration Detected”:** You restarted `npm run node` without redeploying. Run `npm run deploy:local` and refresh the browser.
- **MetaMask nonce mismatch on Hardhat Local:** Open MetaMask → Settings → Advanced → **Clear activity tab data**.
- **“ethers.js Not Loaded”:** Run `npm run setup:vendor` (or `npm install`) to copy `ethers.umd.min.js` into `frontend/vendor/`.
- **Wrong network error:** Click the **Switch to Hardhat (31337)** or **Switch to Sepolia (11155111)** button inside the alert banner.

---

## 11. Team Member Responsibilities

| Name | Enrollment No. | Section | Contribution |
| --- | --- | --- | --- |
| `<Team Member 1>` | `<Enrollment>` | `CSA - E` | `<Smart contract & Hardhat tests>` |
| `<Team Member 2>` | `<Enrollment>` | `CSA - E` | `<Frontend UI, wallet & award console>` |
| `<Team Member 3>` | `<Enrollment>` | `CSA - E` | `<Deployment, evidence capture & documentation>` |
