import { useEffect, useState, type FormEvent } from 'react'
import { MotionConfig, motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, Menu, X, Loader2, CheckCircle2, AlertCircle, GraduationCap, Code2, MessageSquare, ScanLine, Database, Link2, Globe } from 'lucide-react'
import { links, skills, projects } from './data'
import { Reveal, SplitText, Tilt, Cursor } from './ui'

const nav = ['About', 'Skills', 'Projects', 'Snapshot', 'Journey', 'Contact']
const id = (s: string) => s.toLowerCase().replace(' ', '-')
const icons: Record<string, JSX.Element> = { chat: <MessageSquare />, scan: <ScanLine />, db: <Database />, chain: <Link2 />, site: <Globe /> }

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="fixed inset-x-0 top-0 z-50"><div className="glass mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3">
    <a href="#top" className="font-display text-lg font-bold">DJ<span className="text-lime">.</span></a>
    <nav aria-label="Primary" className="hidden gap-7 text-sm text-white/70 md:flex">{nav.map(n => <a key={n} href={'#' + id(n)} className="transition hover:text-lime">{n}</a>)}</nav>
    <button className="md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
    <AnimatePresence>{open && <motion.nav aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="glass mx-3 mt-2 flex flex-col rounded-2xl p-3 md:hidden">
      {nav.map(n => <a key={n} href={'#' + id(n)} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-lg hover:bg-white/5">{n}</a>)}</motion.nav>}</AnimatePresence></header>
}

function Hero() {
  const { scrollY } = useScroll(); const y = useTransform(scrollY, [0, 600], [0, 120])
  return <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden px-5">
    <div aria-hidden className="grain absolute inset-0" />
    <motion.div aria-hidden style={{ y }} className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-lime/20 blur-[140px]" />
    <motion.div aria-hidden animate={{ x: [0, 60, 0], y: [0, -30, 0] }} transition={{ duration: 14, repeat: Infinity }} className="absolute bottom-0 right-[-10%] h-[420px] w-[420px] rounded-full bg-em/15 blur-[130px]" />
    <div className="relative mx-auto w-full max-w-6xl pt-24">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .1 }} className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-white/70"><span className="h-2 w-2 animate-pulse rounded-full bg-lime" />Computer Science graduate, VIT Chennai 2026</motion.p>
      <h1 className="font-display text-[clamp(2.8rem,10vw,8.5rem)] font-bold leading-[.95] tracking-tight"><SplitText text="Deepak" delay={.2} /><br /><SplitText text="Jhakhara" delay={.35} className="bg-gradient-to-r from-lime to-em bg-clip-text text-transparent" /></h1>
      <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9 }} className="mt-8 max-w-xl text-lg text-white/65">I build real-time web apps, machine learning tools and blockchain products, from the database to the interface.</motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-10 flex flex-wrap gap-4">
        <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-semibold text-ink transition hover:scale-105">See my projects <ArrowDown size={18} /></a>
        <a href="#contact" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 transition hover:border-lime/50">Get in touch</a></motion.div></div></section>
}

const Sec = ({ name, title, children }: { name: string; title: string; children: React.ReactNode }) =>
  <section id={id(name)} className="mx-auto max-w-6xl px-5 py-24 md:py-32"><Reveal><h2 className="mb-12 max-w-3xl font-display text-4xl font-bold tracking-tight md:text-6xl">{title}</h2></Reveal>{children}</section>

function About() {
  const facts = [['Education', 'B.Tech, Computer Science, VIT Chennai'], ['Graduating', '2026'], ['Focus', 'Full-stack, ML, Web3']]
  return <Sec name="About" title="I like building things that work end to end."><div className="grid gap-10 md:grid-cols-5">
    <Reveal className="space-y-5 text-lg leading-relaxed text-white/70 md:col-span-3"><p>I'm a Computer Science graduate from VIT Chennai. My projects cover three areas: real-time apps (PulseChat), applied deep learning for medical imaging (AI Radiologist Assistant), and decentralised applications (Scholar Trust).</p>
      <p>I care about the parts users don't see as much as the ones they do: clear data models, sensible APIs, and interfaces that stay fast on a phone.</p></Reveal>
    <div className="grid gap-3 md:col-span-2">{facts.map(([k, v], i) => <Reveal key={k} delay={i * .08}><div className="glass rounded-2xl p-5"><p className="text-sm text-white/50">{k}</p><p className="mt-1 font-display text-xl">{v}</p></div></Reveal>)}</div></div></Sec>
}

function Skills() {
  const [active, setActive] = useState(Object.keys(skills)[0])
  return <Sec name="Skills" title="The tools I reach for."><div className="grid gap-6 md:grid-cols-[260px_1fr]">
    <div role="tablist" aria-label="Skill categories" className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible">{Object.keys(skills).map(k =>
      <button key={k} role="tab" aria-selected={active === k} onClick={() => setActive(k)} className={`shrink-0 rounded-2xl px-5 py-3 text-left transition ${active === k ? 'bg-lime font-semibold text-ink' : 'glass text-white/70 hover:text-white'}`}>{k}</button>)}</div>
    <div role="tabpanel" className="glass min-h-[220px] rounded-3xl p-8"><AnimatePresence mode="wait"><motion.ul key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-wrap gap-3">
      {skills[active].map((s, i) => <motion.li key={s} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * .05 }} whileHover={{ y: -4 }} data-hover className="rounded-full border border-lime/30 bg-lime/5 px-5 py-2.5 text-lg">{s}</motion.li>)}</motion.ul></AnimatePresence></div></div></Sec>
}

function Projects() {
  return <Sec name="Projects" title="Selected work."><div className="grid gap-8 lg:grid-cols-2">{projects.map((p, i) =>
    <Reveal key={p.name} delay={(i % 2) * .1} className={i === 0 ? 'lg:col-span-2' : ''}><Tilt className="h-full"><article className="glass flex h-full flex-col overflow-hidden rounded-3xl">
      <div aria-hidden className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${p.hue}`}>
        <div className="absolute left-4 top-4 flex gap-1.5">{[0, 1, 2].map(n => <span key={n} className="h-2.5 w-2.5 rounded-full bg-white/30" />)}</div>
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-ink/70 text-lime [&>svg]:h-9 [&>svg]:w-9">{icons[p.icon]}</div></div>
      <div className="flex flex-1 flex-col p-7"><p className="text-sm text-lime">{p.tag}</p><h3 className="mt-1 font-display text-2xl font-bold">{p.name}</h3>
        <p className="mt-3 flex-1 text-white/65">{p.desc}</p>
        <ul className="mt-5 flex flex-wrap gap-2">{p.stack.map(s => <li key={s} className="rounded-full bg-white/5 px-3 py-1 text-sm text-white/75">{s}</li>)}</ul>
        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
          {p.liveUrl ? <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-lime transition hover:gap-3">{p.liveLabel || 'View project'} <Globe size={16} /></a> : <span className="text-sm text-white/40">Public demo link not listed</span>}
          {p.repoUrl ? <a href={p.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-lime"><Github size={15}/> Source code</a> : null}
        </div></div></article></Tilt></Reveal>)}</div></Sec>
}

function Solving() {
  const metrics = [
    { value: '120+', label: 'DSA problems solved', note: 'Consistent problem-solving practice', icon: <Code2 /> },
    { value: '4', label: 'Core projects', note: 'Built across different engineering domains', icon: <Globe /> },
    { value: '4', label: 'Database technologies', note: 'MySQL · PostgreSQL · MongoDB · Redis', icon: <Database /> },
  ]
  const areas = ['Frontend engineering', 'Backend & APIs', 'Database systems', 'AI / Machine Learning', 'Blockchain & Web3']

  return <Sec name="Snapshot" title="A snapshot of what I build."><div className="space-y-7">
    <div className="grid gap-4 md:grid-cols-3">{metrics.map((m, i) => <Reveal key={m.label} delay={i * .08}>
      <motion.article whileHover={{ y: -6 }} className="glass h-full rounded-3xl p-7">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/10 text-lime">{m.icon}</div>
        <p className="mt-6 font-display text-5xl font-bold tracking-tight">{m.value}</p>
        <h3 className="mt-2 text-lg font-semibold">{m.label}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/50">{m.note}</p>
      </motion.article>
    </Reveal>)}</div>
    <Reveal delay={.2}><div className="glass rounded-3xl p-7 md:p-9">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div><p className="text-sm font-semibold uppercase tracking-[.2em] text-lime">Across the stack</p><h3 className="mt-2 font-display text-2xl font-bold md:text-3xl">From interfaces to infrastructure.</h3></div>
        <a href={`https://leetcode.com/u/${links.leetcode}/`} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full border border-lime/40 px-5 py-3 text-sm font-semibold text-lime transition hover:bg-lime hover:text-ink">View my LeetCode profile <ArrowUpRight size={17} /></a>
      </div>
      <div className="mt-7 flex flex-wrap gap-3">{areas.map((area, i) => <motion.span key={area} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }} className="rounded-full border border-white/10 bg-white/[.03] px-4 py-2.5 text-sm text-white/75">{area}</motion.span>)}</div>
    </div></Reveal>
  </div></Sec>
}

function Journey() {
  const items = [{ icon: <GraduationCap />, t: 'B.Tech, Computer Science', s: 'VIT Chennai · Class of 2026', d: 'Coursework and self-directed projects across web, ML and blockchain.' },
    { icon: <Code2 />, t: 'Independent projects', s: 'PulseChat, AI Radiologist Assistant, DataSphere, Scholar Trust', d: 'Built end to end: from model training and smart contracts to responsive interfaces.' }]
  return <Sec name="Journey" title="Education and experience."><ol className="relative space-y-8 border-l border-lime/30 pl-8">{items.map((it, i) =>
    <Reveal key={it.t} delay={i * .1}><li className="relative"><span className="absolute -left-[3.15rem] flex h-10 w-10 items-center justify-center rounded-full bg-ink text-lime ring-1 ring-lime/40">{it.icon}</span>
      <div className="glass rounded-2xl p-6"><h3 className="font-display text-xl font-bold">{it.t}</h3><p className="text-sm text-lime">{it.s}</p><p className="mt-2 text-white/65">{it.d}</p></div></li></Reveal>)}</ol></Sec>
}

function Contact() {
  const [st, setSt] = useState<'idle' | 'loading' | 'ok' | 'err'>('idle'); const [msg, setMsg] = useState('')
  const ready = !!(links.formKey || links.email)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = e.currentTarget; const fd = new FormData(f)
    const name = String(fd.get('name')), email = String(fd.get('email')), message = String(fd.get('message'))
    if (!links.formKey) { location.href = `mailto:${links.email}?subject=${encodeURIComponent('Portfolio message from ' + name)}&body=${encodeURIComponent(message + '\n\n' + name + ' (' + email + ')')}`; setSt('ok'); setMsg('Your email app should open with the message ready to send.'); return }
    setSt('loading')
    try { const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: links.formKey, name, email, message, subject: 'Portfolio message from ' + name }) })
      const j = await r.json(); if (!r.ok || !j.success) throw new Error(j.message); setSt('ok'); setMsg('Message sent. Thanks, I will reply soon.'); f.reset()
    } catch (x) { setSt('err'); setMsg((x as Error).message || 'Something went wrong. Check your connection and try again.') }
  }
  const inp = 'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-lime'
  return <Sec name="Contact" title="Let's build something."><form onSubmit={submit} className="glass grid gap-5 rounded-3xl p-6 md:p-10" noValidate={false}>
    <div className="grid gap-5 md:grid-cols-2"><label className="grid gap-2 text-sm">Name<input name="name" required maxLength={80} autoComplete="name" className={inp} /></label>
      <label className="grid gap-2 text-sm">Email<input name="email" type="email" required autoComplete="email" className={inp} /></label></div>
    <label className="grid gap-2 text-sm">Message<textarea name="message" required minLength={10} maxLength={2000} rows={5} className={inp} /></label>
    <div className="flex flex-wrap items-center gap-4"><button disabled={!ready || st === 'loading'} className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3 font-semibold text-ink transition hover:scale-105 disabled:opacity-50">
      {st === 'loading' ? <><Loader2 className="animate-spin" size={18} />Sending…</> : <><Mail size={18} />Send message</>}</button>
      <p role="status" aria-live="polite" className={`flex items-center gap-2 text-sm ${st === 'err' ? 'text-red-400' : 'text-lime'}`}>
        {st === 'ok' && <CheckCircle2 size={18} />}{st === 'err' && <AlertCircle size={18} />}{msg}{!ready && <span className="text-white/60">Set VITE_WEB3FORMS_KEY or VITE_CONTACT_EMAIL to enable sending.</span>}</p></div></form></Sec>
}

function Footer() {
  const [resume, setResume] = useState(false)
  useEffect(() => { fetch('/Deepak_Jhakhara_Resume.pdf', { method: 'HEAD' }).then(r => setResume(r.ok && !(r.headers.get('content-type') || '').includes('html'))).catch(() => setResume(false)) }, [])
  const soc = [[links.github, 'GitHub', <Github />], [links.linkedin, 'LinkedIn', <Linkedin />], [links.email && 'mailto:' + links.email, 'Email', <Mail />]] as const
  return <footer className="border-t border-white/10 px-5 py-12"><div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
    <p className="text-white/50">© {new Date().getFullYear()} Deepak Jhakhara</p>
    <div className="flex items-center gap-3">{soc.filter(s => s[0]).map(([h, l, ic]) => <a key={l} href={h as string} aria-label={l} target={l === 'Email' ? undefined : '_blank'} rel="noreferrer" className="glass rounded-full p-3 transition hover:text-lime">{ic}</a>)}
      {resume && <a href="/Deepak_Jhakhara_Resume.pdf" download className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 font-semibold text-ink"><Download size={18} />Resume</a>}</div></div></footer>
}

export default function App() {
  return <MotionConfig reducedMotion="user"><Cursor /><Header /><main><Hero /><About /><Skills /><Projects /><Solving /><Journey /><Contact /></main><Footer /></MotionConfig>
}
