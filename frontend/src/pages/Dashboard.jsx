import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Boxes, UsersRound } from "lucide-react";
import toast from "react-hot-toast";
import ProductCard from "../components/ProductCard";
import StatCard from "../components/StatCard";
import { fetchAllProducts } from "../utils/blockchain";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadProducts() {
    setLoading(true);
    try {
      setProducts(await fetchAllProducts());
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const uniqueOwners = useMemo(() => new Set(products.map((product) => product.currentOwner.toLowerCase())).size, [products]);
  const transfers = useMemo(() => products.reduce((sum, product) => sum + Math.max(product.history.length - 1, 0), 0), [products]);

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">Live contract data</p>
          <h1 className="mt-3 text-4xl font-extrabold text-white">Dashboard</h1>
        </div>
        <button onClick={loadProducts} className="neon-button self-start sm:self-auto">
          Refresh Chain
        </button>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <StatCard icon={Boxes} label="Products" value={products.length} />
        <StatCard icon={UsersRound} label="Unique Owners" value={uniqueOwners} tone="violet" />
        <StatCard icon={Activity} label="Transfers" value={transfers} />
      </div>

      {loading ? (
        <div className="glass rounded-lg p-8 text-center text-slate-300">Reading products from Ethereum...</div>
      ) : products.length ? (
        <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      ) : (
        <div className="glass rounded-lg p-8 text-center text-slate-300">No products exist on this contract yet.</div>
      )}
    </div>
  );
}
