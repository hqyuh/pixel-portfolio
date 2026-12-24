// Big letters pop up one after another. Plain CSS, so they don't wait for JavaScript.
export const rise = (i: number) => ({
  className: 'rise',
  style: { animationDelay: `${0.1 + i * 0.045}s` },
})
