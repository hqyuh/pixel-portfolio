import Ink from './Ink'
import { rise } from './rise'

/* ---- L: lighthouse, click to toggle the lamp ---- */
export default function Lighthouse({ i, onToggle, on }: { i: number; on: boolean; onToggle: () => void }) {
  return (
    <g {...rise(i)}>
      <g className="cursor-pointer [-webkit-tap-highlight-color:transparent]" onClick={onToggle}>
        {/* stone base and keeper’s house: the foot of the L */}
        <Ink d="M352-190H742V0H352z" f="var(--orange)" />
        <Ink d="M318-178 392-300H700L776-178z" f="var(--ink)" />
        <path d="M420-120h64v66h-64zM612-120h64v66h-64z" fill="var(--paper)" />
        <path d="M528-128h50V0h-50z" fill="var(--ink)" />
        <path d="M640-292v-70h46v70z" fill="var(--berry)" />
        {/* tower */}
        <Ink d="M136-800H328L388 0H76z" f="var(--paper2)" />
        <path d="M121-610H342L357-410H106zM91-205H373L388 0H76z" fill="var(--brick)" />
        <path d="M121-610H342L357-410H106zM91-205H373L388 0H76z" fill="url(#speck)" />
        <path d="M206-560q26-34 52 0v66h-52zM206-355q26-34 52 0v66h-52z" fill="var(--ink-d)" />
        <path d="M202-110q30-38 60 0V0h-60z" fill="var(--ink-d)" />
        {/* lamp */}
        <path d="M104-832H360V-796H104z" fill="var(--ink)" />
        <path d="M110-880H354M124-880v52M176-880v52M288-880v52M340-880v52" stroke="var(--ink)" strokeWidth="13" />
        <path d="M164-965H300V-832H164z" fill={on ? 'var(--light)' : 'var(--sea)'} />
        <path d="M232-965v133M164-900h136" stroke="var(--ink)" strokeWidth="11" />
        <Ink d="M138-960C150-1050 200-1082 232-1086 264-1082 314-1050 326-960z" f="var(--brick)" />
        <path d="M232-1086v-56" stroke="var(--ink)" strokeWidth="16" strokeLinecap="round" />
      </g>
    </g>
  )
}
