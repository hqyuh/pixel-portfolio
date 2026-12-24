import { motion } from 'motion/react'
import { tools } from '../../content'

const pop = { off: { y: 14 }, on: { y: 0 } }

export default function Tools() {
  return (
    <motion.ul
      className="flex flex-wrap gap-[9px]"
      initial="off"
      whileInView="on"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.035 }}
    >
      {tools.map((t) => (
        <motion.li
          key={t}
          className="border-2 border-[#f7cfa880] rounded-full py-[5px] px-3.5 cursor-default"
          variants={pop}
          whileHover={{ y: -4, rotate: -3 }}
        >
          {t}
        </motion.li>
      ))}
    </motion.ul>
  )
}
