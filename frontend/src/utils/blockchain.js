import { BrowserProvider, Contract, JsonRpcProvider, isAddress } from "ethers";
import { SUPPLY_CHAIN_ABI, SUPPLY_CHAIN_ADDRESS } from "../config/contract";

const SEPOLIA_CHAIN_ID = "0xaa36a7";

export function hasContractAddress() {
  return Boolean(SUPPLY_CHAIN_ADDRESS && isAddress(SUPPLY_CHAIN_ADDRESS));
}

export function ensureContractAddress() {
  if (!hasContractAddress()) {
    throw new Error("Missing VITE_SUPPLY_CHAIN_ADDRESS. Add your deployed Sepolia contract address to frontend/.env.");
  }
}

export async function connectWallet() {
  if (!window.ethereum) {
    throw new Error("MetaMask is required to use ChainTrack.");
  }

  const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });

  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: SEPOLIA_CHAIN_ID }]
    });
  } catch (error) {
    if (error.code !== 4902) {
      throw error;
    }

    await window.ethereum.request({
      method: "wallet_addEthereumChain",
      params: [
        {
          chainId: SEPOLIA_CHAIN_ID,
          chainName: "Sepolia",
          nativeCurrency: { name: "Sepolia Ether", symbol: "ETH", decimals: 18 },
          rpcUrls: ["https://rpc.sepolia.org"],
          blockExplorerUrls: ["https://sepolia.etherscan.io"]
        }
      ]
    });
  }

  return accounts[0];
}

export async function getSignerContract() {
  ensureContractAddress();
  if (!window.ethereum) {
    throw new Error("MetaMask is required.");
  }
  const provider = new BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  return new Contract(SUPPLY_CHAIN_ADDRESS, SUPPLY_CHAIN_ABI, signer);
}

export function getReadContract() {
  ensureContractAddress();

  if (window.ethereum) {
    const provider = new BrowserProvider(window.ethereum);
    return new Contract(SUPPLY_CHAIN_ADDRESS, SUPPLY_CHAIN_ABI, provider);
  }

  const rpcUrl = import.meta.env.VITE_SEPOLIA_RPC_URL || "https://rpc.sepolia.org";
  return new Contract(SUPPLY_CHAIN_ADDRESS, SUPPLY_CHAIN_ABI, new JsonRpcProvider(rpcUrl));
}

export async function fetchProduct(productId) {
  const contract = getReadContract();
  const [id, name, currentOwner] = await contract.getProduct(productId);
  const history = await contract.getProductHistory(productId);

  return {
    id: Number(id),
    name,
    currentOwner,
    history
  };
}

export async function fetchAllProducts() {
  const contract = getReadContract();
  const ids = await contract.getAllProductIds();
  return Promise.all(ids.map((id) => fetchProduct(Number(id))));
}

export function shortenAddress(address) {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function productQrValue(productId) {
  return `${window.location.origin}${window.location.pathname}#/verify?productId=${productId}`;
}
