import { NavLink, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { Blocks, LayoutDashboard, PackagePlus, Repeat2, ShieldCheck, Wallet } from "lucide-react";
import toast from "react-hot-toast";
import { connectWallet, shortenAddress } from "../utils/blockchain";
import { useState } from "react";

const links = [
  { to: "/", label: "Home", icon: Blocks },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/add", label: "Add", icon: PackagePlus },
  { to: "/transfer", label: "Transfer", icon: Repeat2 },
  { to: "/verify", label: "Verify", icon: ShieldCheck }
];

export default function Layout() {
  const [account, setAccount] = useState("");

  async function handleConnect() {
    try {
      const wallet = await connectWallet();
      setAccount(wallet);
      toast.success("Wallet connected");
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <div className="min-h-screen text-ink">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-void/70 backdrop-blur-2xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <NavLink to="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 shadow-glow">
              <Blocks className="h-5 w-5 text-cyan-200" />
            </span>
            <span className="text-lg font-extrabold tracking-normal">ChainTrack</span>
          </NavLink>

          <div className="hidden items-center gap-1 md:flex">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    isActive ? "bg-white/10 text-cyan-100" : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </div>

          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={handleConnect} className="neon-button px-4 py-2">
            <Wallet className="h-4 w-4" />
            <span>{account ? shortenAddress(account) : "Connect"}</span>
          </motion.button>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        <Outlet context={{ account, setAccount }} />
      </main>

      <footer className="mx-auto max-w-7xl px-4 pb-8 text-sm text-slate-500 sm:px-6">
        No database. Product state is read directly from Ethereum Sepolia.
      </footer>
    </div>
  );
}
