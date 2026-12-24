import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import RocketArt from './Rockets/RocketArt'

// Appears after scrolling down; the rocket takes you back to the top
export default function BackToTop() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  const [going, setGoing] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => {
    setShow(y > 700)
    if (y < 10) setGoing(false)
  })
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          className="fixed z-10 right-5 bottom-5 w-14 h-[76px] grid place-items-center rounded-full bg-bg bg-paper-grain shadow-lg phone:right-3 phone:bottom-3"
          aria-label="Back to top"
          onClick={() => {
            setGoing(true)
            window.scrollTo({ top: 0 })
          }}
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -140, opacity: 0 }}
          whileHover={{ y: -6 }}
          whileTap={{ scale: 0.9 }}
        >
          <span className="block w-7 -mt-1" aria-hidden="true">
            <RocketArt kind="classic" c="var(--berry)" boost={going} />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
