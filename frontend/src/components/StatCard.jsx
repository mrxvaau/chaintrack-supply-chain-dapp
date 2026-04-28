import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

export default function StatCard({ icon: Icon, label, value, tone = "cyan" }) {
  const spring = useSpring(0, { stiffness: 70, damping: 18 });
  const display = useTransform(spring, (latest) => Math.round(latest));

  useEffect(() => {
    spring.set(Number(value) || 0);
  }, [spring, value]);

  return (
    <motion.div whileHover={{ y: -5, rotateX: 5 }} className="glass rounded-lg p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className={`grid h-11 w-11 place-items-center rounded-lg ${tone === "violet" ? "bg-violet-400/15 text-violet-200" : "bg-cyan-300/15 text-cyan-200"}`}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <motion.div className="text-3xl font-extrabold text-white">{display}</motion.div>
      <div className="mt-1 text-sm font-medium text-slate-400">{label}</div>
    </motion.div>
  );
}
