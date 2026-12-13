import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Camera, BadgeCheck, Users, Wallet } from 'lucide-react'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { places } from '@/data/stays'

export default function Host() {
  const [sent, setSent] = useState(false)
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true) }
  const perks = [
    { icon: BadgeCheck, t: 'We verify and photograph it', d: 'An Etuk agent visits, takes real photos and lists it within the week.' },
    { icon: Users, t: 'Filled every session', d: 'Thousands of law students search Etuk before each Bar Part II session.' },
    { icon: Wallet, t: 'Paid on time', d: 'Rent is collected online and paid to your account, with a receipt for every naira.' },
  ]
  return (
    <main>
      <Nav />
      <section className="mx-auto grid max-w-[1240px] gap-12 px-5 py-12 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <h1 className="display text-[clamp(36px,7vw,64px)] leading-[1.02]">Turn the lights on in your empty flat.</h1>
          <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-haze">List your apartment near any Law School campus, or as a shortlet in Abuja, Lagos or Port Harcourt.</p>
          <ul className="mt-8 space-y-5">
            {perks.map(({ icon: I, t, d }) => (
              <li key={t} className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-lamp/10"><I size={21} className="text-lamp" /></span><span><span className="block font-semibold">{t}</span><span className="block text-[15px] text-haze">{d}</span></span></li>
            ))}
          </ul>
        </div>
        <div className="card p-6 lg:p-8">
          {sent ? (
            <div className="py-10 text-center">
              <p className="display text-[34px]">Thank you. We’ll call you.</p>
              <p className="mt-2 text-haze">An Etuk agent will reach out within 24 hours to book a visit. Demo form: nothing was sent.</p>
              <Link to="/" className="btn-lamp mt-6">Back to Etuk</Link>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-4">
              <h2 className="display text-[28px]">Tell us about your apartment</h2>
              <label className="flex flex-col gap-1.5"><span className="text-[14px] font-semibold text-haze">Your name</span><input required className="field" autoComplete="name" /></label>
              <label className="flex flex-col gap-1.5"><span className="text-[14px] font-semibold text-haze">Phone (WhatsApp)</span><input required type="tel" className="field" autoComplete="tel" /></label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5"><span className="text-[14px] font-semibold text-haze">Near</span>
                  <select className="field">{places.map((p) => <option key={p.id}>{p.mode === 'law' ? `${p.name} campus` : `${p.name} (shortlet)`}</option>)}</select>
                </label>
                <label className="flex flex-col gap-1.5"><span className="text-[14px] font-semibold text-haze">Type</span>
                  <select className="field">{['Self-contain', 'Room and parlour', '1-bed flat', '2-bed flat', '3-bed flat'].map((t) => <option key={t}>{t}</option>)}</select>
                </label>
              </div>
              <label className="flex flex-col gap-1.5"><span className="text-[14px] font-semibold text-haze">Rent you’re asking (₦)</span><input inputMode="numeric" className="field num" placeholder="e.g. 750,000 per session" /></label>
              <button type="button" className="flex h-24 items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-cream/15 text-[15px] font-semibold text-haze hover:border-lamp/50 hover:text-cream"><Camera size={20} /> Add photos (optional)</button>
              <button type="submit" className="btn-lamp mt-2">Send to Etuk</button>
            </form>
          )}
        </div>
      </section>
      <Footer />
    </main>
  )
}
