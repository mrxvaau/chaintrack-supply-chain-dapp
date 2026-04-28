import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap } from "lucide-react";
import BlockchainScene from "../components/BlockchainScene";

export default function Home() {
  const [productId, setProductId] = useState("");
  const navigate = useNavigate();

  function handleVerify(event) {
    event.preventDefault();
    if (!productId.trim()) return;
    navigate(`/verify?productId=${productId.trim()}`);
  }

  return (
    <section className="grid min-h-[calc(100vh-160px)] items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
      <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
        <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-sm font-semibold text-cyan-100">
          <Zap className="h-4 w-4" />
          Ethereum-native supply verification
        </div>
        <h1 className="max-w-3xl text-5xl font-extrabold leading-tight text-white sm:text-6xl lg:text-7xl">
          ChainTrack
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          Trace product ownership from manufacturer to retailer using only smart-contract data on Sepolia. No server database, no hidden ledger.
        </p>

        <form onSubmit={handleVerify} className="glass mt-8 flex flex-col gap-3 rounded-lg p-3 sm:flex-row">
          <input
            className="field"
            inputMode="numeric"
            placeholder="Enter Product ID"
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
          />
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="neon-button shrink-0" type="submit">
            Verify
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </form>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            ["Authenticity", "Customers verify the current owner and transfer trail."],
            ["Ownership", "Every transfer emits events and updates on-chain state."]
          ].map(([title, text]) => (
            <div key={title} className="glass rounded-lg p-5">
              <ShieldCheck className="mb-3 h-5 w-5 text-cyan-200" />
              <h2 className="font-bold text-white">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="glass rounded-lg">
        <BlockchainScene />
      </motion.div>
    </section>
  );
}
