// Übersicht aller Texte für Startseite, Suche, Sitemap und Seitentitel.
// Neues Dua: hier eintragen und in pages/[slug].vue den Inhalt verknüpfen.
// "ar" ist der arabische Name (optional), "alt" sind weitere Schreibweisen für die Suche,
// "intro" ist eine kurze deutsche Einleitung (für Leser und Suchmaschinen, optional).

export type DuaGroup = 'Duas' | 'Ziyarat' | 'Suren'

export interface DuaEntry {
  id: string
  name: string
  group: DuaGroup
  ar?: string
  alt?: string
  intro?: string
}

export const duaGroups: DuaGroup[] = ['Duas', 'Ziyarat', 'Suren']

export const duaIndex: DuaEntry[] = [
  {
    id: 'kumail', name: 'Dua Kumail', group: 'Duas', ar: 'دعاء كميل', alt: 'kumayl komeil',
    intro: 'Dua Kumail ist eines der bekanntesten Bittgebete. Imam Ali (a.s.) lehrte es seinem Gefährten Kumail ibn Ziyad. Es wird besonders in der Nacht zum Freitag und in der 15. Nacht des Shaʿbān gelesen. Im Mittelpunkt stehen die Bitte um Vergebung und das Vertrauen auf Allahs Barmherzigkeit.'
  },
  {
    id: 'tawassul', name: 'Dua Tawassul', group: 'Duas', ar: 'دعاء التوسل', alt: 'tawasul',
    intro: 'Im Dua Tawassul wendet man sich an Allah und bittet um die Fürsprache des Propheten Muhammad (s.) und seiner Ahl al-Bayt (a.s.). Nacheinander werden die vierzehn Unfehlbaren angerufen. Viele Gemeinden lesen es wöchentlich gemeinsam.'
  },
  {
    id: 'iftitah', name: 'Dua al-Iftitah', group: 'Duas', ar: 'دعاء الافتتاح', alt: 'eftitah iftitaah',
    intro: 'Dua al-Iftitah, das Eröffnungs-Dua, wird in jeder Nacht des Monats Ramadan gelesen. Es wird auf Imam al-Mahdi (a.s.) zurückgeführt und beginnt mit dem Lob Allahs. Im zweiten Teil bittet es um Segen für den Propheten und seine Familie und um das Erscheinen des Imams.'
  },
  {
    id: 'ahad', name: 'Dua Ahad', group: 'Duas', ar: 'دعاء العهد', alt: 'ahd',
    intro: 'Dua Ahad (Dua al-ʿAhd) ist eine Erneuerung des Treuebundes mit Imam al-Mahdi (a.s.). Es wird von Imam Jaʿfar as-Sadiq (a.s.) überliefert und nach dem Morgengebet gelesen, der Überlieferung nach vierzig Tage lang.'
  },
  {
    id: 'jawshan', name: 'Dua Jawshan al-Kabir', group: 'Duas', ar: 'دعاء الجوشن الكبير', alt: 'joshan kabeer',
    intro: 'Dua Jawshan al-Kabir besteht aus 100 Abschnitten mit insgesamt 1000 Namen und Eigenschaften Allahs. Der Überlieferung nach brachte der Engel Jibril es dem Propheten Muhammad (s.). Besonders in den Nächten von Laylatul Qadr wird es gelesen.'
  },
  {
    id: 'abu_hamza', name: 'Dua Abu Hamza al-Thumali', group: 'Duas', ar: 'دعاء أبي حمزة الثمالي', alt: 'somali thumali',
    intro: 'Dua Abu Hamza al-Thumali lehrte Imam Zayn al-Abidin (a.s.) seinem Schüler Abu Hamza. Es wird in den Nächten des Ramadan gelesen, besonders in der Zeit vor dem Suhur. Es ist ein langes, sehr persönliches Gespräch mit Allah über Reue, Hoffnung und Vergebung.'
  },
  { id: 'ya_dhal', name: 'Dua Ya Dhal', group: 'Duas', alt: 'ya zal' },
  { id: 'an_taj´ala', name: 'Dua An Taj´ala', group: 'Duas', alt: 'an tajala' },
  { id: 'hadha_shahr', name: 'Dua Hadha Shahr Ramadan', group: 'Duas', alt: 'haza shahr' },
  { id: 'allahumma', name: 'Dua Allahumma inni amsaytu', group: 'Duas' },
  { id: 'dua_sajjad', name: 'Dua Imam al-Sajjad (a.s.)', group: 'Duas', alt: 'sajad zayn' },
  {
    id: 'bittgebet_koran', name: 'Das Bittgebet des Quran', group: 'Duas', alt: 'koran quran',
    intro: 'Dieses Bittgebet gehört zu den Handlungen in den Nächten von Laylatul Qadr. Man hält den Koran vor sich und bittet Allah bei Seinem Buch um Vergebung und Befreiung vom Feuer.'
  },
  {
    id: 'munajat_taibeen', name: 'Munajat al-Taibeen', group: 'Duas', ar: 'مناجاة التائبين', alt: 'taibin munajaat',
    intro: 'Munajat al-Taibeen, das Zwiegespräch der Reumütigen, ist das erste der fünfzehn Zwiegespräche von Imam Zayn al-Abidin (a.s.). Es ist ein Gebet der Reue, in dem man Allah um Vergebung und einen neuen Anfang bittet.'
  },
  {
    id: 'ashura', name: 'Ziyarat Ashura', group: 'Ziyarat', ar: 'زيارة عاشوراء', alt: 'aschura',
    intro: 'Ziyarat Ashura ist ein Gruß an Imam al-Hussain (a.s.), den Enkel des Propheten, der in Karbala den Märtyrertod starb. Sie wird von Imam Muhammad al-Baqir (a.s.) überliefert. Man liest sie am Tag von Ashura und auch an allen anderen Tagen des Jahres.'
  },
  {
    id: 'warith', name: 'Ziyarat Warith', group: 'Ziyarat', ar: 'زيارة وارث', alt: 'waris',
    intro: 'Ziyarat Warith grüßt Imam al-Hussain (a.s.) als Erben der Propheten von Adam bis Muhammad (s.). Sie wird von Imam Jaʿfar as-Sadiq (a.s.) überliefert und gehört zu den bekanntesten Ziyarat für den Imam.'
  },
  {
    id: 'ziyarat_ale', name: 'Ziyarat Aal-e Yaseen', group: 'Ziyarat', ar: 'زيارة آل يس', alt: 'yasin yasin',
    intro: 'Ziyarat Aal-e Yaseen ist ein Gruß an Imam al-Mahdi (a.s.). Sie wird auf den Imam selbst zurückgeführt und kann zu jeder Zeit gelesen werden. In ihr bekennt man seinen Glauben und grüßt den Imam zu allen Zeiten des Tages.'
  },
  {
    id: 'ziyarat_hussain', name: 'Ziyarat Imam al-Hussain (a.s.) an Qadr', group: 'Ziyarat', alt: 'husain hussein',
    intro: 'Die Ziyarat von Imam al-Hussain (a.s.) wird in den Nächten von Laylatul Qadr empfohlen. Mit ihr grüßt man den Imam aus der Ferne.'
  },
  {
    id: 'ziyarat_ali', name: 'Ziyarat Imam Ali (a.s.) am 21. Ramadan', group: 'Ziyarat',
    intro: 'Am 21. Ramadan, dem Tag des Märtyrertodes von Imam Ali (a.s.), wird diese Ziyarat gelesen. Mit ihr grüßt man den Imam aus der Ferne.'
  },
  {
    id: 'ali_al_akbar', name: 'Ziyarat Ali al-Akbar', group: 'Ziyarat', ar: 'زيارة علي الأكبر',
    intro: 'Ein Gruß an Ali al-Akbar, den Sohn von Imam al-Hussain (a.s.), der in Karbala als einer der Ersten aus der Familie des Propheten fiel.'
  },
  {
    id: 'shohadaa', name: 'Ziyarat Shohadaa Karbala', group: 'Ziyarat', alt: 'shuhada kerbela',
    intro: 'Ein Gruß an die Märtyrer von Karbala, die an der Seite von Imam al-Hussain (a.s.) ihr Leben gaben.'
  },
  {
    id: 'abal_fadl', name: 'Ziyarat Abu al-Fadl al-Abbas', group: 'Ziyarat', ar: 'زيارة أبي الفضل العباس', alt: 'abbas abulfazl',
    intro: 'Ein Gruß an Abu al-Fadl al-Abbas (a.s.), den Bruder und Fahnenträger von Imam al-Hussain (a.s.) in Karbala. Die Ziyarat wird von Imam Jaʿfar as-Sadiq (a.s.) überliefert.'
  },
  {
    id: 'ziyarat_ameenallah', name: 'Ziyarat Ameenallah', group: 'Ziyarat', ar: 'زيارة أمين الله', alt: 'aminallah aminullah',
    intro: 'Ziyarat Aminallah sprach Imam Zayn al-Abidin (a.s.) am Grab seines Großvaters Imam Ali (a.s.). Sie kann für jeden der Imame gelesen werden und gilt als eine der vollständigsten Ziyarat.'
  },
  {
    id: 'al_ankabut', name: 'Sure al-Ankabut', group: 'Suren', ar: 'سورة العنكبوت', alt: 'ankabut',
    intro: 'Sure al-Ankabut (Die Spinne) ist die 29. Sure des Korans. Nach der Überlieferung von Imam Jaʿfar as-Sadiq (a.s.) wird empfohlen, sie zusammen mit Sure ar-Rum in der 23. Nacht des Ramadan zu lesen.'
  },
  {
    id: 'al_room', name: 'Sure ar-Rum', group: 'Suren', ar: 'سورة الروم', alt: 'room rum',
    intro: 'Sure ar-Rum (Die Römer) ist die 30. Sure des Korans. Nach der Überlieferung von Imam Jaʿfar as-Sadiq (a.s.) wird empfohlen, sie zusammen mit Sure al-Ankabut in der 23. Nacht des Ramadan zu lesen.'
  },
  {
    id: 'ad_dukhan', name: 'Sure ad-Dukhan', group: 'Suren', ar: 'سورة الدخان', alt: 'dukhan',
    intro: 'Sure ad-Dukhan (Der Rauch) ist die 44. Sure des Korans. Sie wird besonders in den Nächten von Laylatul Qadr gelesen.'
  },
  {
    id: 'qadr', name: 'Sure al-Qadr', group: 'Suren', ar: 'سورة القدر', alt: 'qadr kadr',
    intro: 'Sure al-Qadr (Die Bestimmung) ist die 97. Sure des Korans. Sie handelt von der Nacht der Bestimmung, die besser ist als tausend Monate, und wird in den Nächten von Laylatul Qadr oft gelesen.'
  }
]

/** Häufig gelesene Texte, die als Schnellzugriff erscheinen */
export const popularDuaIds = ['kumail', 'tawassul', 'iftitah']

/** Vereinfachter Suchtext: klein, ohne Akzente und Sonderzeichen */
export function normalizeSearch(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9؀-ۿ ]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}
