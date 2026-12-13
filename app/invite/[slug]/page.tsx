"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Clock3, MapPin, Heart, CheckCircle2, Mail } from "lucide-react";

export default function GuestInvitationPage({ params }: { params: { slug: string } }) {
  const [opened, setOpened] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function submitRsvp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }
    setError("");
    // Demo-only confirmation. This will be connected to Supabase RSVP storage.
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#f8f6f2] px-4 py-8 sm:py-14">
      <div className="mx-auto max-w-[560px] rounded-[34px] border border-[#eee8df] bg-white p-4 shadow-[0_20px_70px_rgba(65,47,29,.08)] sm:p-6">
        <div className="rounded-[27px] bg-[#f3ebe1] px-4 py-7 sm:px-6">
          <p className="serif text-center text-sm tracking-[.25em] text-[#90744f] sm:text-base">A SPECIAL INVITATION</p>

          <button type="button" onClick={() => setOpened(true)} className="relative mt-6 block h-[250px] w-full overflow-hidden rounded-2xl border border-[#d8c7b1] bg-[#d8c5aa] text-left shadow-inner sm:h-[285px]" aria-label="Open your invitation">
            <div className="absolute inset-0" style={{background:"linear-gradient(145deg,transparent 49.6%,#bca98e 50%,transparent 50.5%),linear-gradient(215deg,transparent 49.6%,#e5d7c4 50%,transparent 50.5%)"}} />
            <AnimatePresence>
              {!opened && <motion.div initial={{opacity:1}} exit={{opacity:0,y:-35}} transition={{duration:.45}} className="absolute inset-0 z-10 flex items-center justify-center bg-[#d9c7ae]/35">
                <span className="rounded-full border border-[#b49a78] bg-[#f7f0e7] px-5 py-3 text-xs font-semibold tracking-[.18em] text-[#806747] shadow-md">TAP TO OPEN</span>
              </motion.div>}
            </AnimatePresence>
            <motion.div animate={{opacity:opened?0:1, y:opened?-40:0}} className="absolute bottom-5 left-1/2 z-20 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-[#b49a78] bg-[#f8f0e5] text-[#98774f]">
              <Heart size={19}/>
            </motion.div>
          </button>

          <p className="mt-5 text-center text-xs font-semibold tracking-[.2em] text-[#8b765c]">{opened ? "INVITATION REVEALED" : "YOUR SPECIAL MOMENT AWAITS"}</p>

          <AnimatePresence>
            {opened && (
              <motion.section initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.5}} className="mt-6">
                <div className="rounded-2xl bg-white px-5 py-7 text-center shadow-sm sm:px-8">
                  <p className="serif text-4xl text-[#8d704e]">You’re Invited</p>
                  <p className="mt-3 text-sm text-[#887e73]">A celebration of love &amp; togetherness</p>
                  <div className="mt-6 space-y-3 text-sm text-[#8b7e70]">
                    <p className="flex items-center justify-center gap-2"><CalendarDays size={16}/> Saturday · January 16 · 2027</p>
                    <p className="flex items-center justify-center gap-2"><Clock3 size={16}/> 5:30 PM</p>
                    <p className="flex items-center justify-center gap-2"><MapPin size={16}/> Willow Garden, New York</p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
                  {submitted ? (
                    <div className="py-5 text-center">
                      <CheckCircle2 className="mx-auto text-[#78916e]" size={42}/>
                      <h2 className="serif mt-4 text-3xl text-[#806747]">Thank you, {name}!</h2>
                      <p className="mt-2 text-sm leading-6 text-[#887e73]">Your response has been noted. We look forward to celebrating with you.</p>
                    </div>
                  ) : (
                    <>
                      <div className="text-center">
                        <p className="serif text-2xl text-[#806747]">Will you join us?</p>
                        <p className="mt-2 text-sm text-[#887e73]">Please confirm your attendance below.</p>
                      </div>
                      <form onSubmit={submitRsvp} className="mt-5 space-y-4">
                        <label className="block text-sm font-medium text-[#5e5144]">Your name
                          <input value={name} onChange={e=>setName(e.target.value)} required placeholder="Enter your full name" className="mt-2 w-full rounded-xl border border-[#e8ded2] bg-[#fdfbf8] px-4 py-3 text-sm outline-none transition focus:border-[#b18a58]"/>
                        </label>
                        <label className="block text-sm font-medium text-[#5e5144]">Phone number
                          <input value={phone} onChange={e=>setPhone(e.target.value)} required type="tel" inputMode="tel" placeholder="Enter your phone number" className="mt-2 w-full rounded-xl border border-[#e8ded2] bg-[#fdfbf8] px-4 py-3 text-sm outline-none transition focus:border-[#b18a58]"/>
                        </label>
                        {error && <p className="text-sm text-red-600">{error}</p>}
                        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#8d704e] px-5 py-4 text-sm font-semibold tracking-wide text-white shadow-md transition hover:bg-[#745a3c]">
                          <Heart size={17}/> ACCEPT INVITATION
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="mt-6 flex items-center justify-center gap-2 text-xs tracking-wide text-[#a3988b]"><Mail size={13}/> MADE WITH EVERINVITE</p>
      <p className="mt-2 text-center text-[11px] text-[#aaa095]">Invitation ID: {params.slug}</p>
    </main>
  );
}
