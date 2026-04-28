import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Repeat2 } from "lucide-react";
import { isAddress } from "ethers";
import TxStatus from "../components/TxStatus";
import { getSignerContract } from "../utils/blockchain";

export default function TransferProduct() {
  const [productId, setProductId] = useState("");
  const [newOwner, setNewOwner] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!productId.trim()) return toast.error("Product ID is required");
    if (!isAddress(newOwner)) return toast.error("Enter a valid Ethereum address");

    setBusy(true);
    try {
      setStatus("Waiting for wallet confirmation");
      const contract = await getSignerContract();
      const tx = await contract.transferProduct(productId.trim(), newOwner);
      setStatus("Transaction mining");
      await tx.wait();
      setStatus("Ownership transfer confirmed");
      toast.success("Product transferred");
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
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-violet-200">Distributor and retailer flow</p>
        <h1 className="mt-3 text-4xl font-extrabold text-white">Transfer Product</h1>
      </div>

      <motion.form initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit} className="glass rounded-lg p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">Product ID</label>
            <input className="field" inputMode="numeric" placeholder="0" value={productId} onChange={(event) => setProductId(event.target.value)} />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">New owner address</label>
            <input className="field" placeholder="0x..." value={newOwner} onChange={(event) => setNewOwner(event.target.value)} />
          </div>
        </div>

        <motion.button disabled={busy} whileHover={{ scale: busy ? 1 : 1.03 }} whileTap={{ scale: busy ? 1 : 0.98 }} className="neon-button mt-6 disabled:cursor-not-allowed disabled:opacity-60">
          <Repeat2 className="h-4 w-4" />
          Transfer Ownership
        </motion.button>

        <TxStatus status={status} />
      </motion.form>
    </div>
  );
}
