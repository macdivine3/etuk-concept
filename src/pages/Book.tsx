import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Lock, KeyRound, MessageCircle } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { Photo } from '@/components/Photo'
import { stayById, naira, per, placeById, WHATSAPP } from '@/data/stays'

const ease = [0.16, 1, 0.3, 1] as const

export default function Book() {
  const { id = '' } = useParams()
  const s = stayById(id)
  const [v, setV] = useState({ name: 'Chiamaka Okafor', phone: '0803 000 0000', email: 'chiamaka@example.com', start: '2027-01-11', nights: 3, who: 'student' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [stage, setStage] = useState<'form' | 'paying' | 'done'>('form')
  const [ref] = useState(() => 'ETK-' + Math.floor(100000 + Math.random() * 899999))
  if (!s) return <main className="px-5 py-24 text-center"><p className="display text-[32px]">Apartment not found.</p><Link to="/stays" className="btn-clay mt-6">Browse apartments</Link></main>

  const place = placeById(s.place)
  const law = s.mode === 'law'
  const total = law ? s.price : s.price * v.nights
  const payNow = law ? s.deposit : total

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (v.name.trim().length < 3) err.name = 'Enter your full name.'
    if (!/^[0-9+\s]{10,16}$/.test(v.phone.trim())) err.phone = 'Enter a phone number like 0803 000 0000.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) err.email = 'Enter an email like name@example.com.'
    setErrors(err)
    if (Object.keys(err).length) return document.getElementById(Object.keys(err)[0])?.focus()
    setStage('paying')
    setTimeout(() => setStage('done'), 1300)
  }

  const F = ({ k, label, type = 'text', auto }: { k: 'name' | 'phone' | 'email'; label: string; type?: string; auto: string }) => (
    <label className="flex flex-col gap-1.5">
      <span className="text-[14px] font-semibold text-forest-2">{label}</span>
      <input id={k} type={type} autoComplete={auto} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} aria-invalid={!!errors[k]} className={`field ${errors[k] ? 'ring-2 ring-clay' : ''}`} />
      {errors[k] && <span className="text-[13.5px] text-clay">{errors[k]}</span>}
    </label>
  )

  return (
    <main className="min-h-[100dvh]">
      <header className="border-b border-forest/10">
        <div className="mx-auto flex h-[60px] max-w-[1040px] items-center justify-between px-5">
          <Link to="/" aria-label="Etuk home"><Logo /></Link>
          <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-forest-2"><Lock size={14} /> Safe booking · demo</span>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {stage !== 'done' ? (
          <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }} className="mx-auto grid max-w-[1040px] gap-8 px-5 py-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Link to={`/stay/${s.id}`} className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-forest-2 hover:text-forest"><ArrowLeft size={17} /> Back to apartment</Link>
              <h1 className="display mt-4 text-[clamp(42px,7vw,62px)]">{law ? 'Reserve your room' : 'Book your stay'}</h1>
              <p className="mt-1 text-[14.5px] text-forest-2">We filled in sample details. You can change them.</p>

              <fieldset className="mt-7">
                <legend className="text-[17px] font-semibold">Who’s moving in?</legend>
                {law && (
                  <div className="mt-3 inline-flex rounded-full bg-paper p-1 ring-1 ring-inset ring-forest/15">
                    {[['student', 'I’m the student'], ['parent', 'I’m a parent']].map(([k, l]) => (
                      <button key={k} type="button" aria-pressed={v.who === k} onClick={() => setV({ ...v, who: k })} className={`h-10 rounded-full px-4 text-[14.5px] font-semibold ${v.who === k ? 'bg-forest text-paper' : 'text-forest-2'}`}>{l}</button>
                    ))}
                  </div>
                )}
                <div className="mt-4 grid gap-4">
                  {F({ k: 'name', label: law && v.who === 'parent' ? 'Student’s full name' : 'Full name', auto: 'name' })}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {F({ k: 'phone', label: 'Phone (WhatsApp)', type: 'tel', auto: 'tel' })}
                    {F({ k: 'email', label: 'Email', type: 'email', auto: 'email' })}
                  </div>
                </div>
              </fieldset>

              <fieldset className="mt-8">
                <legend className="text-[17px] font-semibold">{law ? 'Session' : 'Dates'}</legend>
                {law ? (
                  <div className="mt-3 rounded-2xl bg-paper p-4 ring-1 ring-inset ring-clay/50">
                    <p className="font-semibold">2026/2027 Bar Part II</p>
                    <p className="text-[14px] text-forest-2">Move in from 11 January 2027 · sample dates</p>
                  </div>
                ) : (
                  <div className="mt-3 grid grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5"><span className="text-[14px] font-semibold text-forest-2">Check-in</span><input type="date" value={v.start} onChange={(e) => setV({ ...v, start: e.target.value })} className="field" /></label>
                    <label className="flex flex-col gap-1.5"><span className="text-[14px] font-semibold text-forest-2">Nights</span>
                      <select value={v.nights} onChange={(e) => setV({ ...v, nights: +e.target.value })} className="field">{[1, 2, 3, 4, 5, 7, 14].map((n) => <option key={n}>{n}</option>)}</select>
                    </label>
                  </div>
                )}
              </fieldset>

              <fieldset className="mt-8">
                <legend className="text-[17px] font-semibold">Payment</legend>
                <div className="mt-3 rounded-2xl bg-paper p-4 ring-1 ring-inset ring-forest/15">
                  <p className="font-semibold">Demo payment</p>
                  <p className="text-[14px] text-forest-2">On the real site, this opens Paystack so you can pay by card, bank transfer or USSD. In this concept, nothing is charged.</p>
                </div>
              </fieldset>
            </div>

            <aside className="lg:sticky lg:top-6 lg:self-start">
              <div className="card overflow-hidden">
                <Photo src={s.photos[0]} alt={s.title} className="aspect-[16/9]" priority />
                <div className="p-5">
                  <p className="display text-[22px]">{s.title}</p>
                  <p className="text-[14px] text-forest-2">{s.type} · {law ? `near ${place?.name} campus` : place?.name}</p>
                  <dl className="mt-4 space-y-2 border-t border-forest/10 pt-4 text-[15px]">
                    <div className="flex justify-between"><dt className="text-forest-2">{law ? 'Rent' : `${naira(s.price)} × ${v.nights} nights`}</dt><dd className="num">{naira(total)} {law && <span className="text-forest-2">{per(s)}</span>}</dd></div>
                    {law && <div className="flex justify-between"><dt className="text-forest-2">Due on move-in</dt><dd className="num">{naira(total - s.deposit)}</dd></div>}
                    <div className="flex items-baseline justify-between border-t border-forest/10 pt-3"><dt className="font-semibold">{law ? 'Deposit today' : 'Total today'}</dt><dd className="num text-[28px] font-bold tracking-tight text-clay">{naira(payNow)}</dd></div>
                  </dl>
                  <button type="submit" disabled={stage === 'paying'} className="btn-clay mt-5 w-full disabled:opacity-70">{stage === 'paying' ? 'Confirming…' : `Pay ${naira(payNow)} · demo`}</button>
                  <p className="mt-3 text-center text-[12.5px] text-forest-3">Design concept · no real payment</p>
                </div>
              </div>
            </aside>
          </motion.form>
        ) : (
          <motion.section key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto max-w-[560px] px-5 py-14 text-center">
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }} className="mx-auto grid h-24 w-24 place-items-center rounded-[26px] bg-clay text-paper shadow-[0_20px_50px_-15px_rgba(176,84,63,.6)]">
              <KeyRound size={42} strokeWidth={2} />
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.6, ease }} className="display mt-8 text-[clamp(46px,10vw,72px)]">Booking confirmed.</motion.h1>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <p className="mt-3 text-[17px] text-forest-2">{v.name.split(' ')[0]}, your room at <span className="text-forest">{s.title}</span> is held for you. We sent the receipt to your WhatsApp and email.</p>
              <div className="card mt-8 p-5 text-left">
                <div className="flex justify-between text-[15px]"><span className="text-forest-2">Booking</span><span className="num font-semibold">{ref}</span></div>
                <div className="mt-2 flex justify-between text-[15px]"><span className="text-forest-2">Paid today</span><span className="num font-semibold">{naira(payNow)}</span></div>
                <div className="mt-2 flex justify-between text-[15px]"><span className="text-forest-2">{law ? 'Move in' : 'Check-in'}</span><span className="font-semibold">{law ? '11 Jan 2027' : v.start}</span></div>
                <p className="mt-4 border-t border-forest/10 pt-4 text-[14px] text-forest-2">Your caretaker will call you 2 days before. Demo booking: nothing was charged.</p>
              </div>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-line"><MessageCircle size={18} /> Message caretaker</a>
                <Link to="/" className="btn-clay">Back to home</Link>
              </div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  )
}
