// Hijri-Datum lokal berechnen (Umm-al-Qura-Kalender des Browsers bzw. von Node).
// Kein externer API-Aufruf nötig. Je nach Mondsichtung kann ein Tag Abweichung
// vorkommen; dafür gibt es den Korrektur-Wert (offsetDays).

export const hijriMonthNames = [
  'Muḥarram', 'Ṣafar', 'Rabīʿ al-Awwal', 'Rabīʿ ath-Thānī', 'Jumādā al-Ūlā', 'Jumādā al-Ākhira',
  'Rajab', 'Shaʿbān', 'Ramaḍān', 'Shawwāl', 'Dhū l-Qaʿda', 'Dhū l-Ḥijja'
]

const hijriFormat = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
  day: 'numeric', month: 'numeric', year: 'numeric'
})

export interface HijriDate { day: number; month: number; year: number; monthName: string }

export function toHijri(date: Date, offsetDays = 0): HijriDate {
  // 12 Uhr mittags, damit Zeitzonen den Tag nicht verschieben
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate() + offsetDays, 12)
  const parts = hijriFormat.formatToParts(d)
  const get = (type: string) => parseInt(parts.find(p => p.type === type)?.value ?? '0', 10)
  const month = get('month')
  return { day: get('day'), month, year: get('year'), monthName: hijriMonthNames[month - 1] ?? '' }
}

export const hijriMonthNamesAr = [
  'محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة',
  'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
]

/** Name des Hijri-Monats in der gewünschten Sprache */
export function hijriMonthName(month: number, lang = 'de'): string {
  return (lang === 'ar' ? hijriMonthNamesAr : hijriMonthNames)[month - 1] ?? ''
}

export function formatHijri(h: HijriDate, lang = 'de'): string {
  if (lang === 'ar') return `${h.day} ${hijriMonthName(h.month, 'ar')} ${h.year}`
  if (lang === 'en') return `${h.day} ${h.monthName} ${h.year}`
  return `${h.day}. ${h.monthName} ${h.year}`
}

const dateLocales: Record<string, string> = { de: 'de-DE', ar: 'ar-u-nu-latn', en: 'en-GB' }

/** Datum mit Wochentag in der gewünschten Sprache, z. B. „Mi., 24. Dezember“ */
export function formatDate(d: Date, lang = 'de'): string {
  return d.toLocaleDateString(dateLocales[lang] ?? 'de-DE', { weekday: 'short', day: 'numeric', month: 'long' })
}

/** Monat und Jahr in der gewünschten Sprache, z. B. „Dezember 2026“ */
export function formatMonthYear(d: Date, lang = 'de'): string {
  return d.toLocaleString(dateLocales[lang] ?? 'de-DE', { month: 'long', year: 'numeric' })
}

/**
 * Sucht das nächste gregorianische Datum (ab `from`, höchstens ein Jahr voraus),
 * das auf den Hijri-Tag `day` im Monat `month` fällt.
 */
export function nextGregorianFor(month: number, day: number, from: Date = new Date(), offsetDays = 0): Date | null {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate(), 12)
  for (let i = 0; i < 390; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i, 12)
    const h = toHijri(d, offsetDays)
    if (h.month === month && h.day === day) return d
  }
  return null
}

/** Datum im deutschen Format, z. B. „Mi., 24. Dezember“ */
export function formatGerman(d: Date): string {
  return formatDate(d, 'de')
}
