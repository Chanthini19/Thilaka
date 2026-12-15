"use client"

import { useEffect, useRef, useState } from "react"
import { type ChatMessage, historyLimit, messageLimit } from "../lib/chat"
import styles from "./Chat.module.css"

const suggestions = [
  "What are your main skills?",
  "What do you research?",
  "Where have you taught?"
]

export function Chat({ name }: { name: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const chat = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [draft, setDraft] = useState("")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")

  function scrollToEnd() {
    if (chat.current) chat.current.scrollTop = chat.current.scrollHeight
  }

  useEffect(scrollToEnd, [messages, pending, error])

  async function send(text: string) {
    const question = text.trim()
    if (pending || !question) return
    const next: ChatMessage[] = [...messages, { role: "user", content: question }]
    setMessages(next)
    setDraft("")
    setError("")
    setPending(true)
    input.current?.focus()
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.slice(-historyLimit).map(({ role, content }) =>
            ({ role, content: content.slice(0, messageLimit) }))
        })
      })
      const data = await response.json()
      if (!response.ok || !data.reply) {
        setError(data.error || "I couldn't answer that. Please try again.")
        setMessages(messages)
        setDraft(question)
        return
      }
      setMessages([...next, { role: "assistant", content: data.reply }])
    } catch {
      setMessages(messages)
      setDraft(question)
      setError("Chat couldn't connect. Check your connection and try again.")
    } finally {
      setPending(false)
    }
  }

  return <>
    <button className={styles.launch} aria-label="Open portfolio chat" aria-haspopup="dialog"
      onClick={() => {
        dialog.current?.showModal()
        input.current?.focus()
        scrollToEnd()
      }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a9 9 0 0 1-12.9 8.1L3 21l1.4-5A9 9 0 1 1 21 11.5Z"/>
        <path strokeLinecap="round" strokeWidth="2.4" d="M8 11.5h.01m4 0h.01m4 0h.01"/>
      </svg>
    </button>
    <dialog className={styles.panel} ref={dialog} aria-labelledby="chat-title"
      onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div>
            <strong id="chat-title">Portfolio assistant</strong>
            <small>{name} · AI chat</small>
          </div>
          <button aria-label="Close chat" onClick={() => dialog.current?.close()}>
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 5l14 14M5 19 19 5"/>
            </svg>
          </button>
        </div>
        <div className={styles.history} ref={chat} role="log" aria-label="Conversation">
          <p className={styles.assistant}>Hello! What would you like to know about {name}’s teaching or research?</p>
          {messages.length === 0 && !error && <div className={styles.suggestions}>
            {suggestions.map(question =>
              <button key={question} onClick={() => send(question)}>{question}</button>)}
          </div>}
          {messages.map(({ role, content }, index) =>
            <p key={index} className={styles[role]}>
              <span className="sr-only">{role === "user" ? "You" : "Assistant"} </span>{content}
            </p>)}
          {pending && <p role="status" className={styles.typing}>Typing…</p>}
          {error && <p role="alert" className={styles.error}>{error}</p>}
        </div>
        <div className={styles.bottom}>
          <form className={styles.composer} onSubmit={event => { event.preventDefault(); send(draft) }}>
            <input aria-label="Your question" ref={input} placeholder="Ask a question…" maxLength={messageLimit}
              value={draft} onChange={event => setDraft(event.target.value)} readOnly={pending} autoComplete="off"/>
            <button type="submit" aria-label="Send question" disabled={pending || !draft.trim()}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M12 21V4m-7 7 7-7 7 7"/>
              </svg>
            </button>
          </form>
          <div className={styles.note}>
            <span>Powered by Groq</span>
            <a href="#contact" onClick={() => dialog.current?.close()}>Contact {name}</a>
          </div>
        </div>
      </div>
    </dialog>
  </>
}
