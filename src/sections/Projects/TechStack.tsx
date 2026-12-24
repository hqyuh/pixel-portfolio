import { motion } from 'motion/react'

export default function TechStack({ label, items }: { label: string; items: string }) {
  return (
    <div className="flex items-start gap-3">
      <b className="shrink-0 w-9 mt-1 rounded-md bg-(--k) text-paper text-center text-[13px] leading-[22px] night:text-[#1d252e]">
        {label}
      </b>
      <motion.ul
        className="flex flex-wrap gap-1.5"
        initial="off"
        whileInView="on"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.03 }}
      >
        {items.split(', ').map((t) => (
          <motion.li
            key={t}
            className="rounded-full border-[1.5px] border-(--k)/45 px-3 py-0.5 text-[14px] font-semibold"
            variants={{ off: { y: 8 }, on: { y: 0 } }}
            whileHover={{ y: -3, rotate: -3 }}
          >
            {t}
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}
