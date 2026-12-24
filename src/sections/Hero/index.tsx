import Rockets from '../../components/Rockets'
import { me } from '../../content'
import useMediaQuery from '../../hooks/useMediaQuery'
import Celestial from './Celestial'
import { SKY, SKY_TALL, TALL, WIDE } from './layout'
import Shore from './Shore'
import Stars from './Stars'
import Title from './Title'

export default function Hero() {
  const narrow = useMediaQuery('(max-width: 760px)')
  return (
    <section id="top" className="relative min-h-svh flex flex-col justify-end pt-16 overflow-clip">
      <Stars />
      <Celestial />
      <p className="relative z-[3] mb-auto pt-3.5 px-7 w-[min(520px,80%)] text-[21px] leading-[1.35] phone:pt-3 phone:px-[18px] phone:w-[92%] phone:text-[19px]">
        {me.intro}
      </p>
      <Title layout={narrow ? TALL : WIDE} />
      {narrow !== undefined && <Rockets list={narrow ? SKY_TALL : SKY} />}
      <Shore />
    </section>
  )
}
