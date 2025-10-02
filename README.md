# Privacy-Preserving Professional Credential Marketplace

This project is a decentralized job board where users share **zkProof-verified credentials** (degrees, skills, certificates) with recruiters without revealing sensitive data like GPAs or references.

By leveraging **Moca Network’s AIR Credential Services** and **zkProofs**, it bridges Web2 hiring practices to Web3, reducing bias and enabling **data monetization via \$MOCA tokens**.

Developed with **Next.js, TypeScript, and Tailwind CSS**, the marketplace is a scalable foundation for **privacy-first recruitment** in the Web3 ecosystem.

---

## ✨ Features

* **Privacy-First Credential Sharing** – zk-SNARKs prove qualifications without exposing raw data.
* **Decentralized Job Board** – Recruiters post jobs; applicants submit AIR ID–verified credentials.
* **Monetization** – Applicants earn \$MOCA for credential sharing; recruiters pay verification fees.
* **Web2 ↔ Web3 Bridge** – zkTLS integration allows importing traditional transcripts into Moca Chain.
* **Responsive UI** – Tailwind CSS delivers a modern, mobile-first experience.

---

## 🛠 Tech Stack

* **Frontend:** Next.js, TypeScript, Tailwind CSS
* **Blockchain:** Solidity, Hardhat, Moca Chain Testnet, AIR Kit
* **Privacy:** circom, SnarkJS (zk-SNARKs)
* **Utilities:** ethers.js, IPFS, The Graph, Jest, Cypress
* **Deployment:** Vercel

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Valortin/credential-marketplace.git
cd credential-marketplace
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env.local` file:

```bash
NEXT_PUBLIC_MOCA_RPC_URL=https://testnet-rpc.moca.network
NEXT_PUBLIC_AIR_KIT_API_KEY=your-api-key-here
```

Obtain values via **Moca Academy** or **Buildathon Discord**.

### 4. Install Hardhat for Smart Contracts

```bash
npm install --save-dev hardhat
npx hardhat init
```

Update `hardhat.config.ts` with **Moca Testnet** network settings.

### 5. Run Locally

```bash
npm run dev
```

App runs at: [http://localhost:3000](http://localhost:3000)

---

## 🚀 Usage

1. **Connect Wallet** – Log in with AIR Kit and MetaMask.
2. **Issue Credentials** – Deploy `CredentialIssuer` contract and mint sample degrees.
3. **Generate zkProofs** – Create selective disclosures (e.g., *"Has Degree"*).
4. **Apply to Jobs** – Browse postings and apply with proofs; simulate \$MOCA payments.
5. **Recruiter Dashboard** – Post jobs and verify candidate proofs.

---

## 🎥 Demo

* **Live Testnet Demo:** \[Vercel Deployment URL – to be updated]
* **Video Walkthrough:** 2-min demo showing login, credential issuance, proof generation, and recruiter verification (upload to YouTube after recording).
* **Metrics:** Simulated 10 users; avg gas cost \~0.01 \$MOCA/tx (testnet faucet used).

---

## 🧩 Challenges & Solutions

* **zkProof Optimization:** Slow circuits → pre-computed proving keys with zkTLS guidance.
* **Testnet RPC Access:** Solved latency via Moca Discord fallback nodes.
* **Responsive UI:** Device tuning fixed via Chrome DevTools.
* **TypeScript Issues:** AIR Kit + ethers.js type mismatches resolved with strict typing.

---

## 🔮 What's Next

* **Mainnet Launch** – Target Q4 2025 after testnet stabilization.
* **Enterprise Features** – Batch verification + HR analytics dashboards.
* **VC Outreach** – Build partnerships via Animoca Brands’ 540+ network.
* **Data Marketplace** – Sell anonymized skill trend insights, rewarding contributors with \$MOCA.

---
