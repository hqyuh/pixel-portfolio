import { motion } from 'motion/react'
import { useState } from 'react'
import Ink from './Ink'
import { rise } from './rise'

/* ---- A: circus tent ---- */
export default function Tent({ i }: { i: number }) {
  const [k, set] = useState(0)
  return (
    <g {...rise(i)}>
      <motion.g
        key={k}
        className="cursor-pointer [-webkit-tap-highlight-color:transparent]"
        onClick={() => set(k + 1)}
        style={{ originY: 1 }}
        initial={false}
        animate={k ? { scaleY: [1, 0.8, 1.1, 0.97, 1] } : {}}
        transition={{ duration: 0.7 }}
      >
        <path d="M477-745V-985" stroke="var(--ink)" strokeWidth="16" strokeLinecap="round" />
        <path
          className="[transform-box:fill-box] origin-[0_50%] animate-flag"
          d="M483-980C560-1020 600-930 690-968 660-925 665-895 690-862 600-835 560-915 483-872z"
          fill="var(--orange)"
        />
        {/* tent walls */}
        <Ink d="M150-330H804L850 0H104z" f="var(--paper)" />
        <path
          d="M150-330H238L206 0H104zM330-330H420L410 0H308zM534-330H624L646 0H544zM716-330H804L850 0H748z"
          fill="var(--berry)"
        />
        <path d="M477-300C420-190 388-90 372 0H582C566-90 534-190 477-300z" fill="var(--ink-d)" />
        <path
          d="M477-300C440-180 420-80 372 0M477-300C514-180 534-80 582 0"
          fill="none"
          stroke="var(--orange)"
          strokeWidth="18"
        />
        {/* tent roof */}
        <Ink d="M477-770C430-600 270-440 78-350V-312H876V-350C684-440 524-600 477-770z" f="var(--berry)" />
        <path
          d="M477-770C452-600 372-440 262-312H398C442-440 470-600 477-770zM477-770C502-600 582-440 692-312H556C512-440 484-600 477-770z"
          fill="var(--paper)"
        />
        <path d={'M78-316' + Array.from({ length: 7 }, () => 'q57 116 114 0').join('') + 'z'} fill="var(--orange)" />
        <path d={'M78-316' + Array.from({ length: 7 }, () => 'q57 116 114 0').join('') + 'z'} fill="url(#speck)" />
      </motion.g>
    </g>
  )
}
