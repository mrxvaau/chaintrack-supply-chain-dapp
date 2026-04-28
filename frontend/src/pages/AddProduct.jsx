import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { PackagePlus, Wallet } from "lucide-react";
import TxStatus from "../components/TxStatus";
import { connectWallet, getSignerContract } from "../utils/blockchain";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [account, setAccount] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleConnect() {
    try {
      setAccount(await connectWallet());
      toast.success("Wallet connected");
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) return toast.error("Product name is required");

    setBusy(true);
    try {
      setStatus("Waiting for wallet confirmation");
      const contract = await getSignerContract();
      const tx = await contract.addProduct(name.trim());
      setStatus("Transaction mining");
      await tx.wait();
      setName("");
      setStatus("Product stored on Ethereum");
      toast.success("Product added");
    } catch (error) {
      setStatus("");
      toast.error(error.shortMessage || error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">Manufacturer action</p>
        <h1 className="mt-3 text-4xl font-extrabold text-white">Add Product</h1>
      </div>

      <motion.form initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit} className="glass rounded-lg p-6 sm:p-8">
        <label className="mb-2 block text-sm font-semibold text-slate-300">Product name</label>
        <input className="field" placeholder="Example: NFC Luxury Watch Batch A-42" value={name} onChange={(event) => setName(event.target.value)} />

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <motion.button type="button" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} onClick={handleConnect} className="neon-button">
            <Wallet className="h-4 w-4" />
            {account ? "Wallet Connected" : "Connect Wallet"}
          </motion.button>
          <motion.button disabled={busy} whileHover={{ scale: busy ? 1 : 1.03 }} whileTap={{ scale: busy ? 1 : 0.98 }} className="neon-button disabled:cursor-not-allowed disabled:opacity-60">
            <PackagePlus className="h-4 w-4" />
            Create On-Chain
          </motion.button>
        </div>

        <TxStatus status={status} />
      </motion.form>
    </div>
  );
}
