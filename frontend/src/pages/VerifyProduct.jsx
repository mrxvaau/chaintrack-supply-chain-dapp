import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Copy, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import { QRCodeSVG } from "qrcode.react";
import { fetchProduct, productQrValue, shortenAddress } from "../utils/blockchain";
import { copyToClipboard } from "../utils/format";

export default function VerifyProduct() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [productId, setProductId] = useState(searchParams.get("productId") || "");
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  async function verify(id = productId) {
    if (!id.trim()) return toast.error("Product ID is required");
    setLoading(true);
    try {
      const result = await fetchProduct(id.trim());
      setProduct(result);
      setSearchParams({ productId: id.trim() });
      toast.success("Product verified");
    } catch (error) {
      setProduct(null);
      toast.error(error.shortMessage || error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const id = searchParams.get("productId");
    if (id) verify(id);
  }, []);

  async function copyId() {
    await copyToClipboard(product.id);
    toast.success("Product ID copied");
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">Customer verification</p>
        <h1 className="mt-3 text-4xl font-extrabold text-white">Verify Product</h1>
      </div>

      <form onSubmit={(event) => { event.preventDefault(); verify(); }} className="glass flex flex-col gap-3 rounded-lg p-3 sm:flex-row">
        <input className="field" inputMode="numeric" placeholder="Enter Product ID" value={productId} onChange={(event) => setProductId(event.target.value)} />
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} disabled={loading} className="neon-button shrink-0 disabled:opacity-60">
          <ShieldCheck className="h-4 w-4" />
          {loading ? "Checking..." : "Verify"}
        </motion.button>
      </form>

      {product && (
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="glass rounded-lg p-6">
            <div className="rounded-lg bg-white p-4">
              <QRCodeSVG value={productQrValue(product.id)} size={180} className="mx-auto" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-white">{product.name}</h2>
            <p className="mt-2 text-cyan-200">Product #{product.id}</p>
            <p className="mt-4 break-all text-sm text-slate-400">Current owner: {shortenAddress(product.currentOwner)}</p>
            <button onClick={copyId} className="neon-button mt-5 px-3 py-2 text-sm">
              <Copy className="h-4 w-4" />
              Copy Product ID
            </button>
          </div>

          <div className="glass rounded-lg p-6">
            <h3 className="mb-6 text-xl font-bold text-white">Ownership History</h3>
            <div className="relative pl-8">
              <div className="timeline-line absolute left-[10px] top-2 h-[calc(100%-1rem)] w-[2px]" />
              <div className="space-y-5">
                {product.history.map((entry, index) => (
                  <motion.div
                    key={`${entry}-${index}`}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="relative rounded-lg border border-white/10 bg-white/[0.04] p-4"
                  >
                    <span className="absolute -left-[33px] top-5 h-5 w-5 rounded-full border-2 border-cyan-200 bg-void shadow-glow" />
                    <p className="text-sm font-semibold text-cyan-200">Step {index + 1}</p>
                    <p className="mt-2 break-words text-sm leading-6 text-slate-300">{entry}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      )}
    </div>
  );
}
