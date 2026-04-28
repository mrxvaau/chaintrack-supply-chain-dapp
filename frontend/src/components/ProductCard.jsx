import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { Copy, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { productQrValue, shortenAddress } from "../utils/blockchain";
import { copyToClipboard } from "../utils/format";

export default function ProductCard({ product }) {
  async function copyProductId() {
    await copyToClipboard(product.id);
    toast.success("Product ID copied");
  }

  return (
    <motion.article
      whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className="glass rounded-lg p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-cyan-200">Product #{product.id}</p>
          <h3 className="mt-2 text-xl font-bold text-white">{product.name}</h3>
          <p className="mt-3 text-sm text-slate-400">Owner {shortenAddress(product.currentOwner)}</p>
        </div>
        <div className="rounded-lg bg-white p-2">
          <QRCodeSVG value={productQrValue(product.id)} size={72} />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button onClick={copyProductId} className="neon-button px-3 py-2 text-sm">
          <Copy className="h-4 w-4" />
          ID
        </button>
        <Link to={`/verify?productId=${product.id}`} className="neon-button px-3 py-2 text-sm">
          <ExternalLink className="h-4 w-4" />
          Verify
        </Link>
      </div>
    </motion.article>
  );
}
