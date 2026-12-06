import { Suspense } from 'react'
import { ContactDetailScreen } from '../components/ContactDetailScreen'

export default function ContactDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="detail-app">
          <div className="call-stage">
            <p className="call-note">正在開啟聯絡人……</p>
          </div>
        </div>
      }
    >
      <ContactDetailScreen />
    </Suspense>
  )
}
