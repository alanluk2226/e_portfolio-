'use client'

import { useRouter } from 'next/navigation'
import { PersonGlyph } from './icons'

export function HomeScreen() {
  const router = useRouter()

  return (
    <div className="home-screen">
      <button type="button" className="home-icon" onClick={() => router.push('/ifruit/contacts')}>
        <span className="home-glyph" aria-hidden="true">
          <PersonGlyph />
        </span>
        <span>聯絡人</span>
      </button>
    </div>
  )
}
