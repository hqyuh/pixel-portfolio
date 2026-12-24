import { me } from '../../content'
import useCopy from '../../hooks/useCopy'

export default function Contact() {
  const [done, copy] = useCopy(me.email)
  return (
    <>
      <p className="text-[18px] leading-[1.38] mt-[76px] mb-1.5">
        Got something fun to build together?{' '}
        <span className="inline-block whitespace-nowrap">
          {me.links.map((l) => (
            <a
              key={l.label}
              className="inline-block font-bold ml-[18px] py-2.5 hover:text-white phone:ml-0 phone:mr-[22px]"
              href={l.href}
              target="_blank"
              rel="noreferrer"
            >
              {l.label}
            </a>
          ))}
        </span>
      </p>
      <button
        className="font-black font-stretch-[120%] max-w-full wrap-anywhere text-left text-[clamp(18px,4.3vw,56px)] leading-[1.15] tracking-[-0.02em] text-[#fbf6e8] pb-1.5 bg-[linear-gradient(var(--berry)_0_0)] bg-no-repeat bg-position-[0_100%] bg-size-[100%_5px] transition-[background-size] duration-[350ms] ease-[ease] hover:bg-size-[100%_40%]"
        onClick={copy}
      >
        {me.email}
      </button>
      <p className="text-[16px] leading-[1.38] mt-3" aria-live="polite">
        {done || 'Click to copy'}
      </p>
    </>
  )
}
