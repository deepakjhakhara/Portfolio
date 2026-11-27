import { motion, useMotionValue, useSpring, useReducedMotion, useTransform } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
}

export function SplitText({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  return <span className={className} aria-label={text}>{text.split(' ').map((w, i) => (
    <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom mr-[0.25em]">
      <motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }}
        transition={{ duration: 0.9, delay: delay + i * 0.09, ease: [0.2, 0.8, 0.2, 1] }}>{w}</motion.span></span>))}</span>
}

export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0), y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-.5, .5], [6, -6]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(x, [-.5, .5], [-6, 6]), { stiffness: 200, damping: 20 })
  const gx = useTransform(x, [-.5, .5], ['0%', '100%']), gy = useTransform(y, [-.5, .5], ['0%', '100%'])
  const bg = useTransform([gx, gy], ([a, b]) => `radial-gradient(360px circle at ${a} ${b}, rgba(182,242,74,.14), transparent 60%)`)
  return <motion.div className={`relative ${className}`} style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 900 }}
    onPointerMove={e => { if (e.pointerType !== 'mouse' || reduce) return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - .5); y.set((e.clientY - r.top) / r.height - .5) }}
    onPointerLeave={() => { x.set(0); y.set(0) }}>
    <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-3xl" style={{ background: bg }} />{children}</motion.div>
}

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce || !matchMedia('(hover:hover) and (pointer:fine)').matches) return
    document.body.classList.add('cc')
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, big = false
    const mv = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; big = !!(e.target as HTMLElement).closest('a,button,input,textarea,[data-hover]') }
    const loop = () => { cx += (tx - cx) * .2; cy += (ty - cy) * .2
      if (ref.current) { ref.current.style.opacity = '1'; ref.current.style.transform = `translate(${cx - 14}px,${cy - 14}px) scale(${big ? 1.8 : 1})` }
      raf = requestAnimationFrame(loop) }
    addEventListener('pointermove', mv); raf = requestAnimationFrame(loop)
    return () => { removeEventListener('pointermove', mv); cancelAnimationFrame(raf); document.body.classList.remove('cc') }
  }, [reduce])
  return <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-7 w-7 rounded-full border border-lime opacity-0 mix-blend-difference transition-[opacity] md:block" />
}
