'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { type Contact, SEED_CONTACTS, findContact, saveLastId } from '../contacts'
import { useIfruitUi } from './IfruitShell'
import { BrandMark, ContactAvatar, HangupIcon, MessageIcon } from './icons'

function formatDuration(total: number) {
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function ContactDetailScreen() {
  const params = useSearchParams()
  const id = params.get('id') ?? ''
  const router = useRouter()
  const { showToast } = useIfruitUi()
  const [contact, setContact] = useState<Contact | null>(() => SEED_CONTACTS.find((item) => item.id === id) ?? null)
  const [booted, setBooted] = useState(false)
  const [phase, setPhase] = useState<'dialing' | 'active'>('dialing')
  const [seconds, setSeconds] = useState(0)
  const [messageOpen, setMessageOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [unsent, setUnsent] = useState<string | null>(null)

  useEffect(() => {
    const found = findContact(id)
    setContact(found)
    setBooted(true)
    setPhase('dialing')
    setSeconds(0)
    setMessageOpen(false)
    setDraft('')
    setUnsent(null)
    if (found) saveLastId(found.id)
    const timer = window.setTimeout(() => setPhase('active'), 1300)
    return () => window.clearTimeout(timer)
  }, [id])

  useEffect(() => {
    if (phase !== 'active') return
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => window.clearInterval(timer)
  }, [phase])

  function hangUp() {
    router.push('/ifruit/contacts?retain=true')
  }

  function sendDraft() {
    const text = draft.trim()
    if (!text) return
    setUnsent(text)
    setDraft('')
    showToast('訊息功能尚未開通，這則內容只留在這支手機上。')
  }

  if (!contact && !booted) {
    return (
      <div className="detail-app">
        <div className="call-stage">
          <p className="call-note">正在開啟聯絡人……</p>
        </div>
      </div>
    )
  }

  if (!contact) {
    return (
      <div className="detail-app">
        <div className="call-missing">
          <p>找不到這位聯絡人</p>
          <button type="button" onClick={hangUp}>
            返回聯絡人
          </button>
        </div>
      </div>
    )
  }

  const status = phase === 'dialing' ? '正在撥號……' : '通話中'

  return (
    <div className="detail-app">
      <div className="call-hero">
        <h2 data-testid="detail-name">{contact.name}</h2>
        <p className="call-phone" data-testid="detail-phone">
          {contact.phone || '未提供電話'}
        </p>
        <div className="call-row">
          <ContactAvatar className="call-avatar" name={contact.name} hue={contact.hue} />
          <div>
            <p className={phase === 'dialing' ? 'call-status is-dialing' : 'call-status'} data-testid="call-status">
              {status}
            </p>
            {phase === 'active' ? <p className="call-timer">{formatDuration(seconds)}</p> : null}
          </div>
        </div>
      </div>
      <div className="call-stage">
        <BrandMark className="call-mark" />
        {contact.note ? <p className="call-note">{contact.note}</p> : null}
      </div>
      <div className="action-bar">
        <div className="action-slot">
          <button
            type="button"
            className="icon-btn tone-message"
            aria-label="訊息"
            data-testid="message-button"
            onClick={() => setMessageOpen(true)}
          >
            <MessageIcon />
          </button>
        </div>
        <div className="action-slot" />
        <div className="action-slot">
          <button type="button" className="icon-btn tone-hangup" aria-label="掛斷" data-testid="hangup" onClick={hangUp}>
            <HangupIcon />
          </button>
        </div>
      </div>

      {messageOpen ? (
        <div className="scrim" onClick={() => setMessageOpen(false)}>
          <form
            className="sheet message-sheet"
            onClick={(event) => event.stopPropagation()}
            onSubmit={(event) => {
              event.preventDefault()
              sendDraft()
            }}
          >
            <h2>訊息</h2>
            <p className="sheet-lead">與{contact.name}的對話尚未開通。傳送只會留在這支手機上。</p>
            <div className="thread" data-testid="message-thread">
              {unsent ? <p className="bubble">{unsent}</p> : <p className="thread-empty">還沒有訊息</p>}
            </div>
            <label className="field">
              <span className="sr-only">輸入訊息</span>
              <input
                value={draft}
                maxLength={120}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="輸入訊息"
                aria-label="輸入訊息"
              />
            </label>
            <div className="sheet-actions">
              <button type="button" onClick={() => setMessageOpen(false)}>
                關閉
              </button>
              <button type="submit" className="primary" data-testid="send-message">
                傳送
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  )
}
