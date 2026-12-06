import type { Metadata } from 'next'
import { IfruitShell } from './components/IfruitShell'
import './ifruit.css'

export const metadata: Metadata = {
  title: 'iFruit',
  description: 'iFruit 風格的聯絡人手機介面。',
}

export default function IfruitLayout({ children }: { children: React.ReactNode }) {
  return <IfruitShell>{children}</IfruitShell>
}
