import type { Mode } from '../../types'
import Contact from './Contact'
import Footer from './Footer'
import Marquee from './Marquee'
import Stamps from './Stamps'
import Tools from './Tools'

const PARA = 'text-[clamp(20px,1.9vw,27px)] leading-[1.38] mb-[22px]'

export default function About({ toggle, mode }: { toggle: () => void; mode: Mode }) {
  return (
    <>
      <section
        className="bg-panel text-peach rounded-[64px] pt-[84px] pb-[90px] overflow-clip phone:rounded-[36px] phone:pt-14 phone:pb-16"
        id="about"
        aria-label="About"
      >
        <Marquee>About me /&nbsp;</Marquee>
        <div className="max-w-[1100px] mt-[70px] mx-auto px-7 phone:mt-10 phone:px-5">
          <p className={PARA}>
            I’ve been building for the web for over 4 years, mostly on the front end, and I handle the back end too.
            This page is where I play with colour and motion: go ahead and spin the Ferris wheel, launch a rocket, or{' '}
            <button className="border-b-2 border-berry leading-[1.2] hover:text-white" onClick={toggle}>
              {mode === 'day' ? 'turn the sky dark' : 'bring back the day'}
            </button>
            .
          </p>
          <p className={PARA}>
            I’ve been at Hitachi Digital Services Vietnam since April 2022, writing code and working as a Sub Leader.
            Before that I studied Information Technology at Duy Tan University.
          </p>
          <Stamps />
          <h3 className="text-[17px] font-medium mb-3.5">Tools I use</h3>
          <Tools />
          <Contact />
        </div>
      </section>
      <Footer />
    </>
  )
}
