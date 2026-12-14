"use client";
import {useEffect,useState} from "react";
import {useParams} from "next/navigation";
import {AnimatePresence,motion} from "framer-motion";
import {CalendarDays,Clock3,MapPin,Heart,CheckCircle2,Mail} from "lucide-react";
import {supabase} from "@/lib/supabase";

type EventData={id:string;event_title:string;host_name:string;event_date:string;event_time:string;venue_name:string;venue_address:string;message:string|null};

export default function GuestInvitationPage(){
 const params=useParams<{slug:string}>(); const slug=params.slug;
 const [opened,setOpened]=useState(false),[event,setEvent]=useState<EventData|null>(null),[loading,setLoading]=useState(true);
 const [name,setName]=useState(""),[phone,setPhone]=useState(""),[done,setDone]=useState(false),[error,setError]=useState("");
 useEffect(()=>{let active=true; async function load(){
  if(!supabase){setError("Invitation service is not configured.");setLoading(false);return;}
  const {data,error}=await supabase.from("invitation_events").select("id,event_title,host_name,event_date,event_time,venue_name,venue_address,message").eq("public_slug",slug).eq("is_published",true).maybeSingle();
  if(!active)return; if(error||!data)setError("This invitation link is unavailable or unpublished.");else setEvent(data as EventData);setLoading(false);
 } if(slug)load();return()=>{active=false}},[slug]);
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setError("");if(!supabase||!event)return;
  const {error}=await supabase.from("invitation_rsvps").insert({event_id:event.id,guest_name:name.trim(),guest_phone:phone.trim(),response:"accept"});
  if(error){setError("Could not save your response. Please try again.");return;}setDone(true);
 }
 return <main className="min-h-screen bg-[#f8f6f2] px-4 py-8 sm:py-14"><div className="mx-auto max-w-[560px] rounded-[34px] border border-[#eee8df] bg-white p-4 shadow-[0_20px_70px_rgba(65,47,29,.08)] sm:p-6"><div className="rounded-[27px] bg-[#f3ebe1] px-4 py-7 sm:px-6">
 <p className="serif text-center text-sm tracking-[.25em] text-[#90744f] sm:text-base">A SPECIAL INVITATION</p>
 <button onClick={()=>setOpened(true)} className="relative mt-6 block h-[250px] w-full overflow-hidden rounded-2xl border border-[#d8c7b1] bg-[#d8c5aa] sm:h-[285px]}" aria-label="Open invitation"><div className="absolute inset-0" style={{background:"linear-gradient(145deg,transparent 49.6%,#bca98e 50%,transparent 50.5%),linear-gradient(215deg,transparent 49.6%,#e5d7c4 50%,transparent 50.5%)"}}/>{!opened&&<span className="absolute inset-0 z-10 flex items-center justify-center text-xs font-semibold tracking-widest text-[#806747]">TAP TO OPEN</span>}<motion.div animate={{opacity:opened?0:1}} className="absolute bottom-5 left-1/2 z-20 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-[#b49a78] bg-[#f8f0e5] text-[#98774f]"><Heart/></motion.div></button>
 <p className="mt-5 text-center text-xs font-semibold tracking-[.2em] text-[#8b765c]">{opened?"INVITATION REVEALED":"YOUR SPECIAL MOMENT AWAITS"}</p>
 {loading&&<p className="mt-6 text-center text-sm">Loading invitation…</p>}
 {!loading&&!event&&error&&<p className="mt-6 rounded-xl bg-white p-5 text-center text-sm text-red-700">{error}</p>}
 <AnimatePresence>{opened&&event&&<motion.section initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} className="mt-6">
 <div className="rounded-2xl bg-white px-5 py-7 text-center shadow-sm sm:px-8"><p className="serif text-4xl text-[#8d704e]">You’re Invited</p><p className="mt-3 text-sm text-[#887e73]">{event.message||"A celebration of love & togetherness"}</p><p className="mt-2 text-sm font-medium text-[#806747]">{event.host_name}</p>
 <div className="mt-6 space-y-3 text-sm text-[#8b7e70]"><p className="flex items-center justify-center gap-2"><CalendarDays size={16}/>{event.event_date}</p><p className="flex items-center justify-center gap-2"><Clock3 size={16}/>{event.event_time}</p><p className="flex items-center justify-center gap-2"><MapPin size={16}/>{event.venue_name}{event.venue_address ? ", "+event.venue_address : ""}</p></div></div>
 <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm sm:p-6">{done?<div className="py-5 text-center"><CheckCircle2 className="mx-auto text-[#78916e]" size={42}/><h2 className="serif mt-4 text-3xl text-[#806747]">Thank you, {name}!</h2><p className="mt-2 text-sm text-[#887e73]">Your acceptance has been recorded.</p></div>:<><div className="text-center"><p className="serif text-2xl text-[#806747]">Will you join us?</p><p className="mt-2 text-sm text-[#887e73]">Please confirm your attendance below.</p></div>
 <form onSubmit={submit} className="mt-5 space-y-4"><label className="block text-sm font-medium text-[#5e5144]">Your name<input value={name} onChange={e=>setName(e.target.value)} required maxLength={100} placeholder="Enter your full name" className="mt-2 w-full rounded-xl border border-[#e8ded2] bg-[#fdfbf8] px-4 py-3 text-sm outline-none focus:border-[#b18a58]"/></label><label className="block text-sm font-medium text-[#5e5144]">Phone number<input value={phone} onChange={e=>setPhone(e.target.value)} required maxLength={30} type="tel" inputMode="tel" placeholder="Enter your phone number" className="mt-2 w-full rounded-xl border border-[#e8ded2] bg-[#fdfbf8] px-4 py-3 text-sm outline-none focus:border-[#b18a58]"/></label>{error&&<p className="text-sm text-red-600">{error}</p>}<button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#8d704e] px-5 py-4 text-sm font-semibold tracking-wide text-white"><Heart size={17}/> ACCEPT INVITATION</button></form></>}</div>
 </motion.section>}</AnimatePresence></div></div><p className="mt-6 flex items-center justify-center gap-2 text-xs tracking-wide text-[#a3988b]"><Mail size={13}/> MADE WITH EVERINVITE</p></main>;
}
