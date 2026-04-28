import { motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";

export default function TxStatus({ status }) {
  if (!status) return null;

  const pending = status === "Waiting for wallet confirmation" || status === "Transaction mining";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass mt-5 flex items-center gap-3 rounded-lg p-4 text-sm text-slate-200"
    >
      {pending ? <Loader2 className="h-5 w-5 animate-spin text-cyan-200" /> : <Sparkles className="h-5 w-5 text-violet-200" />}
      <span>{status}</span>
    </motion.div>
  );
}
