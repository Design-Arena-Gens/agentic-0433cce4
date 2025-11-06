"use client";

import { useEffect, useRef, useState } from 'react';
import { FiSend } from 'react-icons/fi';

function notify(title: string, body: string) {
  if (typeof window === 'undefined') return;
  if (!('Notification' in window)) return;
  if (Notification.permission === 'granted') {
    navigator.serviceWorker?.ready.then((reg) => {
      reg.showNotification(title, { body, icon: '/icons/icon-192.png' });
    });
  }
}

type Msg = { id: string; author: 'me' | 'support'; text: string; ts: number };

export default function MessagesPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('msgs') : null;
    return stored ? JSON.parse(stored) : [
      { id: 'w1', author: 'support', text: 'Namaste! How can we help you today?', ts: Date.now() }
    ];
  });
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem('msgs', JSON.stringify(messages));
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const me: Msg = { id: crypto.randomUUID(), author: 'me', text: input.trim(), ts: Date.now() };
    setMessages((prev) => [...prev, me]);
    setInput('');
    setTimeout(() => {
      const reply: Msg = { id: crypto.randomUUID(), author: 'support', text: 'Our team will get back shortly. Meanwhile, explore listings in your area! ??', ts: Date.now() };
      setMessages((prev) => [...prev, reply]);
      notify('New message from Support', reply.text);
    }, 1300);
  };

  return (
    <main className="flex flex-col h-[calc(100vh-84px)]">
      <div className="p-4 border-b bg-white">
        <h1 className="text-lg font-semibold">Support</h1>
        <p className="text-sm text-gray-600">We typically reply in a few minutes</p>
      </div>

      <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-himal-50/40">
        {messages.map((m) => (
          <div key={m.id} className={`max-w-[80%] px-3 py-2 rounded-2xl ${m.author==='me' ? 'bg-himal-600 text-white ml-auto rounded-br-sm' : 'bg-white border rounded-bl-sm'}`}>
            <div className="text-sm">{m.text}</div>
          </div>
        ))}
      </div>

      <div className="p-3 border-t bg-white safe-bottom">
        <div className="flex gap-2">
          <input value={input} onChange={(e)=>setInput(e.target.value)} onKeyDown={(e)=>{ if (e.key==='Enter') send(); }} placeholder="Type a message" className="flex-1 rounded-full border px-4 py-3" />
          <button onClick={send} className="btn bg-himal-600 text-white px-4 rounded-full" aria-label="Send"><FiSend /></button>
        </div>
      </div>
    </main>
  );
}
