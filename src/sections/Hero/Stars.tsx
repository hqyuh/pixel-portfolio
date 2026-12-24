export default function Stars() {
  return (
    <div className="absolute inset-0 opacity-0 night:opacity-100" aria-hidden="true">
      {Array.from({ length: 46 }, (_, k) => (
        <i
          key={k}
          className="absolute w-[5px] h-[5px] bg-[#f7dcae] animate-twinkle [clip-path:polygon(50%_0,62%_38%,100%_50%,62%_62%,50%_100%,38%_62%,0_50%,38%_38%)]"
          style={{
            left: `${(k * 61.8) % 100}%`,
            top: `${(k * 37.3) % 78}%`,
            animationDelay: `${-(k % 7) * 0.6}s`,
            scale: String(0.5 + (k % 4) * 0.35),
          }}
        />
      ))}
    </div>
  )
}
