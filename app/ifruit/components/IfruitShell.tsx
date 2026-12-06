'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { BackIcon, BatteryIcon, BrandMark, PointIcon, SearchIcon, SignalIcon } from './icons'

type IfruitUiValue = {
  query: string
  setQuery: (value: string) => void
  searchOpen: boolean
  toggleSearch: () => void
  showToast: (message: string) => void
  goBack: () => void
  goHome: () => void
}

const IfruitUi = createContext<IfruitUiValue | null>(null)

export function useIfruitUi() {
  const value = useContext(IfruitUi)
  if (!value) throw new Error('useIfruitUi 必須在手機外框內使用')
  return value
}

function useHongKongClock() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  if (!now) return { weekday: '週日', time: '--:--' }

  const parts = new Intl.DateTimeFormat('zh-Hant-HK', {
    timeZone: 'Asia/Hong_Kong',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)
  const read = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? ''
  return { weekday: read('weekday'), time: `${read('hour')}:${read('minute')}` }
}

export function IfruitShell({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [fullscreen, setFullscreen] = useState(false)
  const toastTimer = useRef<number | null>(null)
  const clock = useHongKongClock()

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2200)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  useEffect(() => {
    const sync = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])

  useEffect(() => {
    setToast(null)
    if (pathname.startsWith('/ifruit/contact-detail')) document.title = 'iFruit － 正在撥號'
    else if (pathname.startsWith('/ifruit/contacts')) document.title = 'iFruit － 聯絡人'
    else document.title = 'iFruit － 主畫面'
  }, [pathname])

  const toggleSearch = useCallback(() => {
    if (!pathname.startsWith('/ifruit/contacts')) {
      setSearchOpen(true)
      router.push('/ifruit/contacts?retain=true')
      return
    }
    setSearchOpen((open) => {
      if (open) setQuery('')
      return !open
    })
  }, [pathname, router])

  const goHome = useCallback(() => {
    router.push('/ifruit')
  }, [router])

  const goBack = useCallback(() => {
    if (pathname.startsWith('/ifruit/contact-detail')) {
      router.push('/ifruit/contacts?retain=true')
      return
    }
    if (pathname.startsWith('/ifruit/contacts')) {
      router.push('/ifruit')
    }
  }, [pathname, router])

  const toggleFullscreen = useCallback(() => {
    const root = document.documentElement
    if (!document.fullscreenElement) {
      const request = root.requestFullscreen?.bind(root)
      if (!request) {
        showToast('這個瀏覽器沒有開放全螢幕')
        return
      }
      request().catch(() => showToast('這個瀏覽器沒有開放全螢幕'))
      return
    }
    document.exitFullscreen?.()
  }, [showToast])

  const value = useMemo(
    () => ({ query, setQuery, searchOpen, toggleSearch, showToast, goBack, goHome }),
    [query, searchOpen, toggleSearch, showToast, goBack, goHome],
  )

  return (
    <IfruitUi.Provider value={value}>
      <div className={fullscreen ? 'ifruit-root is-full' : 'ifruit-root'} lang="zh-Hant">
        <h1 className="sr-only">iFruit</h1>
        <div className="ifruit-stage">
          <div className="ifruit-device" aria-label="iFruit 手機">
            <span className="ifruit-side silent" aria-hidden="true" />
            <span className="ifruit-side up" aria-hidden="true" />
            <span className="ifruit-side down" aria-hidden="true" />
            <span className="ifruit-side power" aria-hidden="true" />
            <div className="ifruit-bezel-top">
              <span className="ifruit-ear" aria-hidden="true">
                <span />
              </span>
            </div>
            <div className="ifruit-screen">
              <button type="button" className="ifruit-brand" onClick={toggleFullscreen} aria-label="切換全螢幕">
                <BrandMark className="ifruit-brand-mark" />
                <span>iFruit</span>
              </button>
              <div className="ifruit-status">
                <div className="ifruit-status-start">
                  <SignalIcon className="ifruit-signal" />
                  <PointIcon className="ifruit-point" />
                  <span>{clock.weekday}</span>
                </div>
                <time dateTime={clock.time}>{clock.time}</time>
                <div className="ifruit-status-end">
                  <BatteryIcon className="ifruit-battery" />
                </div>
              </div>
              <div className="ifruit-app">{children}</div>
              <div className="os-dock">
                <button
                  type="button"
                  className={searchOpen ? 'is-on' : undefined}
                  aria-label="搜尋"
                  aria-pressed={searchOpen}
                  data-testid="search-toggle"
                  onClick={toggleSearch}
                >
                  <SearchIcon />
                </button>
                <button type="button" aria-label="切換全螢幕" onClick={toggleFullscreen}>
                  <BrandMark className="dock-brand" />
                </button>
                <button type="button" aria-label="返回" data-testid="os-back" onClick={goBack}>
                  <BackIcon />
                </button>
              </div>
              <button type="button" className="home-indicator" aria-label="主畫面" data-testid="home-indicator" onClick={goHome} />
              {toast ? (
                <div className="ifruit-toast" role="status">
                  {toast}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </IfruitUi.Provider>
  )
}
