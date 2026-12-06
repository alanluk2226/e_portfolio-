export type Contact = {
  id: string
  name: string
  phone: string
  note: string
  hue: number
  system?: boolean
}

export const SEED_CONTACTS: Contact[] = [
  {
    id: 'emergency',
    name: '緊急服務',
    phone: '555-0911',
    note: '城市緊急線路。這是示範用的系統聯絡人。',
    hue: 210,
    system: true,
  },
  {
    id: 'lin',
    name: '林書恆',
    phone: '555-0148',
    note: '夜間仍可聯絡的法律顧問。',
    hue: 18,
  },
  {
    id: 'zhou',
    name: '周凱',
    phone: '555-0172',
    note: '港區車庫，負責保養與拖車。',
    hue: 28,
  },
  {
    id: 'he',
    name: '何敏',
    phone: '555-0104',
    note: '行程、會議與接送都找她。',
    hue: 332,
  },
  {
    id: 'taxi',
    name: '港灣計程車',
    phone: '555-0190',
    note: '叫車到碼頭或市中心。',
    hue: 46,
  },
  {
    id: 'insure',
    name: '互保服務',
    phone: '555-0166',
    note: '車輛與住家的互助保險。',
    hue: 200,
  },
  {
    id: 'freight',
    name: '夜航物流',
    phone: '555-0133',
    note: '午夜後的小額運送。',
    hue: 262,
  },
  {
    id: 'diner',
    name: '老碼頭餐廳',
    phone: '555-0119',
    note: '靠窗位，週五通常客滿。',
    hue: 8,
  },
  {
    id: 'chen',
    name: '陳子安',
    phone: '555-0184',
    note: '室友。備用鑰匙在信箱側袋。',
    hue: 152,
  },
  {
    id: 'su',
    name: '蘇晴',
    phone: '555-0127',
    note: '港報記者，不要在清晨回撥。',
    hue: 300,
  },
  {
    id: 'clinic',
    name: '北區診所',
    phone: '555-0155',
    note: '預約門診與檢驗報告。',
    hue: 168,
  },
  {
    id: 'studio',
    name: '錄音室阿德',
    phone: '555-0198',
    note: '傍晚之後人在棚裡。',
    hue: 282,
  },
  {
    id: 'estate',
    name: '山頂物業',
    phone: '555-0108',
    note: '看房要先約管理員。',
    hue: 88,
  },
  {
    id: 'ferry',
    name: '渡輪調度',
    phone: '555-0142',
    note: '班次異動會再通知。',
    hue: 198,
  },
  {
    id: 'plumber',
    name: '阿亮水電',
    phone: '555-0177',
    note: '漏水時先關總閥，再打這支。',
    hue: 36,
  },
  {
    id: 'library',
    name: '市立圖書館',
    phone: '555-0130',
    note: '借閱到期提醒。',
    hue: 222,
  },
]

const STORAGE_KEY = 'ifruit.contacts.v1'
const LAST_KEY = 'ifruit.lastContactId'

function normalize(value: Partial<Contact>): Contact | null {
  if (!value.id || !value.name) return null
  return {
    id: String(value.id),
    name: String(value.name),
    phone: value.phone ? String(value.phone) : '',
    note: value.note ? String(value.note) : '',
    hue: typeof value.hue === 'number' ? value.hue : 210,
    system: Boolean(value.system),
  }
}

export function loadContacts(): Contact[] {
  if (typeof window === 'undefined') return SEED_CONTACTS
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return SEED_CONTACTS
    const parsed = JSON.parse(raw) as Partial<Contact>[]
    if (!Array.isArray(parsed)) return SEED_CONTACTS
    const contacts = parsed.map(normalize).filter((item): item is Contact => item !== null)
    return contacts.length > 0 ? contacts : SEED_CONTACTS
  } catch {
    return SEED_CONTACTS
  }
}

export function saveContacts(contacts: Contact[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts))
}

export function loadLastId(): string | null {
  if (typeof window === 'undefined') return null
  return window.localStorage.getItem(LAST_KEY)
}

export function saveLastId(id: string) {
  window.localStorage.setItem(LAST_KEY, id)
}

export function findContact(id: string): Contact | null {
  return loadContacts().find((contact) => contact.id === id) ?? null
}
