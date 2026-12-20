import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Lightbulb, PencilLine, Send, Sparkles } from "lucide-react";
import { Mascot } from "../components/Mascot";
import { PageHeader } from "../components/ui";
import { student } from "../data/student";
import { suggestions, tutorReply, welcome, type ChatMessage } from "../data/tutor";

export function Tutor() {
  const [messages, setMessages] = useState<ChatMessage[]>([welcome]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing]);

  const send = (value: string) => {
    const q = value.trim();
    if (!q || typing) return;
    setMessages((m) => [...m, { id: nextId.current++, from: "student", text: q }]);
    setText("");
    setTyping(true);
    window.setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, from: "tutor", text: tutorReply(q) }]);
      setTyping(false);
    }, 900);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(text);
  };

  return (
    <div>
      <PageHeader title="Tutor IA" subtitle="Pregunta lo que quieras. Te guío con pistas, no con respuestas." />
      <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
        <section className="card flex h-[min(70dvh,640px)] flex-col overflow-hidden" aria-label="Conversación con el tutor">
          <div className="flex-1 space-y-4 overflow-y-auto p-5" aria-live="polite">
            {messages.map((m) =>
              m.from === "tutor" ? (
                <div key={m.id} className="flex items-end gap-2 animate-fade-up">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-extrabold text-white">M</div>
                  <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-brand-50 px-4 py-3 text-sm ring-1 ring-brand-100">{m.text}</div>
                </div>
              ) : (
                <div key={m.id} className="flex justify-end animate-fade-up">
                  <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-brand-600 px-4 py-3 text-sm text-white">{m.text}</div>
                </div>
              ),
            )}
            {typing && (
              <div className="flex items-end gap-2">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-extrabold text-white">M</div>
                <div className="flex gap-1 rounded-2xl bg-brand-50 px-4 py-4 ring-1 ring-brand-100" aria-label="MentorIA está escribiendo">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-brand-500" style={{ animationDelay: `${i * 150}ms` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 px-5 pb-3">
              {suggestions.map((s) => (
                <button key={s} onClick={() => send(s)} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-50">
                  {s}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={onSubmit} className="flex gap-2 border-t border-brand-100 bg-white/70 p-3">
            <label htmlFor="chat" className="sr-only">
              Escribe tu pregunta
            </label>
            <input
              id="chat"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Escribe tu pregunta o tu paso…"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-full border border-brand-100 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-400"
            />
            <button type="submit" disabled={!text.trim() || typing} className="btn-primary px-4" aria-label="Enviar">
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>

        <aside className="space-y-5">
          <div className="card p-5 text-center">
            <Mascot mood={typing ? "thinking" : "happy"} className="mx-auto w-32 animate-float" />
            <div className="mt-2 font-bold">MentorIA</div>
            <p className="text-sm text-muted">Tu tutor de {student.level}</p>
          </div>
          <div className="card space-y-3 p-5 text-sm">
            <div className="flex gap-2">
              <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
              <span>Te doy pistas para que llegues tú a la respuesta.</span>
            </div>
            <div className="flex gap-2">
              <Sparkles className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
              <span>Escribe tu paso y te digo si vas bien.</span>
            </div>
            <Link to="/practicar" className="btn-secondary w-full">
              <PencilLine className="h-4 w-4" aria-hidden="true" /> Ir a practicar
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
