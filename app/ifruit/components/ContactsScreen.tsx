'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  type Contact,
  SEED_CONTACTS,
  loadContacts,
  loadLastId,
  saveContacts,
  saveLastId,
} from '../contacts'
import { useIfruitUi } from './IfruitShell'
import { ContactAvatar, PhoneIcon, ReturnIcon, TrashIcon } from './icons'

const emptyForm = { name: '', phone: '', note: '' }

export function ContactsScreen() {
  const router = useRouter()
  const { query, setQuery, searchOpen, showToast, goHome } = useIfruitUi()
  const [contacts, setContacts] = useState<Contact[]>(SEED_CONTACTS)
  const [selectedId, setSelectedId] = useState(SEED_CONTACTS[0].id)
  const [sheet, setSheet] = useState<'add' | 'delete' | null>(null)
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    const loaded = loadContacts()
    const last = loadLastId()
    const retain = new URLSearchParams(window.location.search).get('retain') === 'true'
    const next = retain && last && loaded.some((contact) => contact.id === last) ? last : loaded[0]?.id ?? ''
    setContacts(loaded)
    setSelectedId(next)
    if (next) saveLastId(next)
  }, [])

  useEffect(() => {
    const node = document.querySelector<HTMLElement>(`[data-contact-id="${CSS.escape(selectedId)}"]`)
    node?.scrollIntoView({ block: 'nearest' })
  }, [selectedId, contacts, query])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return contacts
    return contacts.filter((contact) =>
      [contact.name, contact.phone, contact.note].join(' ').toLowerCase().includes(needle),
    )
  }, [contacts, query])

  const selected = contacts.find((contact) => contact.id === selectedId) ?? null

  function select(id: string) {
    setSelectedId(id)
    saveLastId(id)
  }

  function openContact(id: string) {
    select(id)
    router.push(`/ifruit/contact-detail?id=${encodeURIComponent(id)}`)
  }

  function onRowClick(id: string) {
    if (id === selectedId) {
      openContact(id)
      return
    }
    select(id)
  }

  function callSelected() {
    const target = visible.some((contact) => contact.id === selectedId) ? selectedId : visible[0]?.id
    if (!target) {
      showToast('沒有可撥打的聯絡人')
      return
    }
    openContact(target)
  }

  function askDelete() {
    if (!selected) {
      showToast('請先選取聯絡人')
      return
    }
    if (selected.system) {
      showToast('系統內建聯絡人，無法刪除。')
      return
    }
    setSheet('delete')
  }

  function confirmDelete() {
    if (!selected || selected.system) return
    const index = contacts.findIndex((contact) => contact.id === selected.id)
    const nextList = contacts.filter((contact) => contact.id !== selected.id)
    const neighbor = nextList[Math.max(0, index - 1)] ?? nextList[0]
    setContacts(nextList)
    saveContacts(nextList)
    if (neighbor) select(neighbor.id)
    setSheet(null)
    showToast('已刪除聯絡人')
  }

  function saveNew() {
    const name = form.name.trim()
    if (!name) {
      showToast('請輸入名稱')
      return
    }
    const contact: Contact = {
      id: `c${Date.now().toString(36)}`,
      name,
      phone: form.phone.trim(),
      note: form.note.trim(),
      hue: Math.round(Math.random() * 360),
    }
    const next = [...contacts]
    const insertAt = next[0]?.system ? 1 : 0
    next.splice(insertAt, 0, contact)
    setContacts(next)
    saveContacts(next)
    select(contact.id)
    setForm(emptyForm)
    setSheet(null)
    showToast('已新增聯絡人')
  }

  return (
    <div className="contacts-app">
      <button type="button" className="contacts-title" onClick={() => setSheet('add')}>
        聯絡人
      </button>
      {searchOpen ? (
        <div className="contact-search">
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜尋聯絡人"
            aria-label="搜尋聯絡人"
            data-testid="contact-search"
            autoComplete="off"
            spellCheck={false}
          />
          {query ? (
            <button type="button" onClick={() => setQuery('')}>
              清除
            </button>
          ) : null}
        </div>
      ) : null}
      <div className="contact-list" role="listbox" aria-label="聯絡人" data-testid="contact-list">
        {visible.length === 0 ? (
          <p className="contact-empty">沒有符合的聯絡人</p>
        ) : (
          visible.map((contact) => {
            const isSelected = contact.id === selectedId
            return (
              <button
                key={contact.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                data-contact-id={contact.id}
                data-testid="contact-row"
                className={isSelected ? 'contact-row is-selected' : 'contact-row'}
                onClick={() => onRowClick(contact.id)}
              >
                <ContactAvatar className="contact-avatar" name={contact.name} hue={contact.hue} />
                <span className="contact-name">{contact.name}</span>
              </button>
            )
          })
        )}
      </div>
      <div className="action-bar">
        <div className="action-slot">
          <button type="button" className="icon-btn tone-trash" aria-label="刪除聯絡人" data-testid="delete-contact" onClick={askDelete}>
            <TrashIcon />
          </button>
        </div>
        <div className="action-slot">
          <button type="button" className="icon-btn tone-call" aria-label="通話" data-testid="call-selected" onClick={callSelected}>
            <PhoneIcon />
          </button>
        </div>
        <div className="action-slot">
          <button type="button" className="icon-btn tone-return" aria-label="返回主畫面" data-testid="return-home" onClick={goHome}>
            <ReturnIcon />
          </button>
        </div>
      </div>

      {sheet === 'add' ? (
        <div className="scrim" onClick={() => setSheet(null)}>
          <form
            className="sheet"
            onClick={(event) => event.stopPropagation()}
            onSubmit={(event) => {
              event.preventDefault()
              saveNew()
            }}
          >
            <h2>新增聯絡人</h2>
            <label className="field">
              <span>名稱</span>
              <input
                autoFocus
                value={form.name}
                maxLength={24}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                placeholder="名稱"
              />
            </label>
            <label className="field">
              <span>電話</span>
              <input
                value={form.phone}
                maxLength={20}
                inputMode="tel"
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
                placeholder="555-0100"
              />
            </label>
            <label className="field">
              <span>備註</span>
              <input
                value={form.note}
                maxLength={80}
                onChange={(event) => setForm({ ...form, note: event.target.value })}
                placeholder="可選"
              />
            </label>
            <div className="sheet-actions">
              <button type="button" onClick={() => setSheet(null)}>
                取消
              </button>
              <button type="submit" className="primary">
                儲存
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {sheet === 'delete' && selected ? (
        <div className="scrim center" onClick={() => setSheet(null)}>
          <div className="dialog" role="alertdialog" aria-labelledby="delete-title" onClick={(event) => event.stopPropagation()}>
            <p id="delete-title">
              確定要永久刪除「{selected.name}」嗎？此操作無法復原。
            </p>
            <div className="sheet-actions">
              <button type="button" onClick={() => setSheet(null)}>
                取消
              </button>
              <button type="button" className="danger" data-testid="confirm-delete" onClick={confirmDelete}>
                刪除
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
