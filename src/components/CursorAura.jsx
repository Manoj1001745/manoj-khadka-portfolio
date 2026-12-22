import { useEffect, useRef } from 'react'

export function CursorAura() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let tx = x
    let ty = y
    let raf = 0

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
    }

    const tick = () => {
      x += (tx - x) * 0.16
      y += (ty - y) * 0.16
      el.style.transform = `translate3d(${x - 180}px, ${y - 180}px, 0)`
      raf = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove)
    tick()

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-10 h-[360px] w-[360px] rounded-full opacity-70 blur-3xl"
      style={{
        background:
          'radial-gradient(circle at 30% 30%, rgba(124,58,237,0.22), rgba(34,211,238,0.12), rgba(0,0,0,0))',
      }}
      aria-hidden="true"
    />
  )
}
