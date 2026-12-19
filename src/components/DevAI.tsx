"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";

type Turn = { question:string; answer:string; mode:string; reason?:string };
const prompts = ["Who is Devendra?", "Explain MY FITNESS AI", "What did he do at Ethara AI?", "Show his skills"];

export default function DevAI() {
  const [open,setOpen] = useState(false);
  const [turns,setTurns] = useState<Turn[]>([]);
  const [draft,setDraft] = useState("");
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(()=>{
    if(log.current) log.current.scrollTop=log.current.scrollHeight;
    if(open && !busy) input.current?.focus();
  },[turns,open,busy]);
  function close(){ setOpen(false); requestAnimationFrame(()=>launcher.current?.focus()); }
  async function ask(value:string){
    const question=value.trim();
    if(busy || !question) return;
    setError(""); setBusy(true); setDraft(question);
    const messages=[...turns.slice(-3).flatMap(t=>[t.question,t.answer]),question];
    try {
      const res=await fetch("/api/chat",{method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({messages}),signal:AbortSignal.timeout(20000)});
      if(!res.ok) throw Error();
      const data=await res.json();
      if(!data.answer) throw Error();
      setTurns(prev=>[...prev.slice(-19),{...data,question}]);
      setDraft("");
    } catch { setError("Could not connect. Try again or use Contact."); }
    finally {setBusy(false);}
  }
  if(!open) return <button ref={launcher} onClick={()=>setOpen(true)} aria-haspopup="dialog"
    className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white shadow-xl hover:bg-blue-500">
    <MessageCircle size={20}/> Ask Dev AI
  </button>;
  return <section role="dialog" aria-label="Dev AI" onKeyDown={e=>{if(e.key==="Escape") close();}}
    className="fixed bottom-3 right-3 z-[60] flex h-[min(580px,calc(100dvh-24px))] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0b1220] text-sm text-white shadow-2xl">
    <div className="flex items-center gap-3 border-b border-slate-700 bg-slate-900 p-4">
      <MessageCircle className="text-blue-400"/><strong className="mr-auto text-lg">Dev AI</strong>
      <button disabled={busy} onClick={()=>{setTurns([]);setError("");setDraft("");}} className="text-slate-300 disabled:opacity-40">Clear chat</button>
      <button onClick={close} aria-label="Close chat"><X/></button>
    </div>
    <div ref={log} role="log" className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 leading-6 [overflow-wrap:anywhere]">
      <p>Hi! I’m Devendra’s portfolio assistant. Ask me about his work or try a question below.</p>
      {!turns.length && !busy && <div className="flex flex-wrap gap-2">{prompts.map(q=>
        <button key={q} onClick={()=>ask(q)} className="rounded-xl border border-blue-400/40 px-3 py-1 text-left text-blue-200 hover:bg-blue-950">{q}</button>)}</div>}
      {turns.map((t,i)=><div key={i} className="space-y-2">
        <p className="ml-auto w-fit max-w-[90%] rounded-xl bg-blue-600 px-3 py-2">{t.question}</p>
        <div className="rounded-xl bg-slate-800 p-3">
          <p className="mb-1 text-xs text-blue-300">{t.mode}{t.reason && " · "+t.reason}</p>
          <p className="whitespace-pre-wrap">{t.answer}</p>
        </div>
      </div>)}
      {busy && <p>Thinking…</p>}
      {error && <p role="alert" className="text-amber-300">{error}</p>}
    </div>
    <div className="space-y-3 border-t border-slate-700 p-4">
      <div className="flex gap-4 text-blue-300"><a href="/resume.pdf" download>Resume ↓</a><a href="#contact" onClick={close}>Contact</a></div>
      <p className="text-xs text-slate-400">Questions and recent replies may go to Google Gemini. Avoid private details. Check answers against the resume.</p>
      <form className="flex gap-2" onSubmit={e=>{e.preventDefault();ask(draft);}}>
        <input ref={input} aria-label="Question" placeholder="Ask about Devendra…" maxLength={500} value={draft} disabled={busy}
          onChange={e=>setDraft(e.target.value)} className="min-w-0 flex-1 rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-base"/>
        <button aria-label="Send question" disabled={busy||!draft.trim()} className="rounded-lg bg-blue-600 p-3 disabled:opacity-50"><Send size={18}/></button>
      </form>
    </div>
  </section>;
}
