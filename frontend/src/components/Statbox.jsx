import { motion } from "motion/react"

function Statbox({ label, value, sub, subHighlight, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: index * 0.06 }}
      whileHover={{ y: -2 }}
      className="flex min-w-0 flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_3px_14px_rgba(22,34,60,.04)] transition hover:border-slate-400 hover:shadow-[0_8px_22px_rgba(22,34,60,.07)] md:p-5"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[.11em] text-slate-500">{label}</p>
      <p className="truncate text-2xl font-semibold tracking-tight text-slate-950 md:text-[28px]">{value}</p>
      {(sub || subHighlight) && (
        <div className="flex min-w-0 flex-wrap items-center gap-1.5 pt-1">
          {subHighlight && <span className="rounded-md bg-neutral-100 px-2 py-1 text-[10px] font-semibold text-neutral-700">{subHighlight}</span>}
          {sub && <span className="text-xs text-slate-500">{sub}</span>}
        </div>
      )}
    </motion.div>
  )
}

export default Statbox
