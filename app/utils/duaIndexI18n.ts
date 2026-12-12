// Arabische und englische Namen und Einleitungen der Texte (Schlüssel = id aus duaIndex.ts).
// Fehlt ein Eintrag, wird der deutsche Name bzw. bei Arabisch das Feld "ar" verwendet.
import type { DuaEntry } from './duaIndex'

interface Localized { name?: string; intro?: string }
type Lang = 'de' | 'ar' | 'en'

const ar: Record<string, Localized> = {
  kumail: { intro: 'دعاء كميل من أشهر الأدعية، علّمه أمير المؤمنين علي (ع) لصاحبه كميل بن زياد. يُقرأ خاصة في ليلة الجمعة وفي ليلة النصف من شعبان، ومحوره طلب المغفرة والثقة برحمة الله.' },
  tawassul: { intro: 'في دعاء التوسل يدعو المؤمن الله متوسلاً بالنبي محمد (ص) وأهل بيته (ع)، فيُذكر المعصومون الأربعة عشر واحداً بعد الآخر. وتقرؤه كثير من الجماعات أسبوعياً.' },
  iftitah: { intro: 'دعاء الافتتاح يُقرأ في كل ليلة من ليالي شهر رمضان، وهو مروي عن الإمام المهدي (عج). يبدأ بحمد الله والثناء عليه، ثم يطلب الصلاة على النبي وآله وتعجيل ظهور الإمام.' },
  ahad: { intro: 'دعاء العهد تجديد للبيعة مع الإمام المهدي (عج)، مروي عن الإمام جعفر الصادق (ع)، ويُقرأ بعد صلاة الصبح، وفي الرواية أربعين صباحاً.' },
  jawshan: { intro: 'دعاء الجوشن الكبير مئة فصل تضم ألف اسم وصفة من أسماء الله وصفاته. وفي الرواية أن جبرائيل نزل به على النبي محمد (ص)، ويُقرأ خاصة في ليالي القدر.' },
  abu_hamza: { intro: 'علّم الإمام زين العابدين (ع) هذا الدعاء لتلميذه أبي حمزة الثمالي. يُقرأ في ليالي شهر رمضان، خاصة في وقت السحر، وهو مناجاة طويلة في التوبة والرجاء والمغفرة.' },
  ya_dhal: { name: 'دعاء يا ذا الذي كان قبل كل شيء' },
  'an_taj´ala': { name: 'دعاء اللهم إني أسألك أن تجعل فيما تقضي' },
  hadha_shahr: { name: 'دعاء اللهم هذا شهر رمضان' },
  allahumma: { name: 'دعاء اللهم إني أمسيت لك عبداً' },
  dua_sajjad: { name: 'دعاء الإمام السجاد (ع)' },
  bittgebet_koran: { name: 'دعاء المصحف', intro: 'من أعمال ليالي القدر: يضع المؤمن المصحف بين يديه ويسأل الله بكتابه المغفرة والعتق من النار.' },
  munajat_taibeen: { intro: 'مناجاة التائبين هي الأولى من المناجيات الخمس عشرة للإمام زين العابدين (ع)، وهي مناجاة توبة يطلب فيها العبد من الله المغفرة وبداية جديدة.' },
  ashura: { intro: 'زيارة عاشوراء سلام على الإمام الحسين (ع) سبط النبي الذي استُشهد في كربلاء. وهي مروية عن الإمام محمد الباقر (ع)، وتُقرأ في يوم عاشوراء وفي سائر أيام السنة.' },
  warith: { intro: 'زيارة وارث سلام على الإمام الحسين (ع) بوصفه وارث الأنبياء من آدم إلى محمد (ص). وهي مروية عن الإمام جعفر الصادق (ع) ومن أشهر زياراته.' },
  ziyarat_ale: { intro: 'زيارة آل يس سلام على الإمام المهدي (عج)، مروية عنه، وتُقرأ في كل وقت. يُعلن فيها الزائر عقيدته ويسلّم على الإمام في جميع أوقات يومه.' },
  ziyarat_hussain: { name: 'زيارة الإمام الحسين (ع) في ليالي القدر', intro: 'تُستحب زيارة الإمام الحسين (ع) في ليالي القدر، ويُسلَّم بها على الإمام من بعيد.' },
  ziyarat_ali: { name: 'زيارة الإمام علي (ع) في الحادي والعشرين من رمضان', intro: 'تُقرأ هذه الزيارة في الحادي والعشرين من رمضان، يوم شهادة الإمام علي (ع)، ويُسلَّم بها على الإمام من بعيد.' },
  ali_al_akbar: { intro: 'سلام على علي الأكبر ابن الإمام الحسين (ع)، الذي كان من أوائل من استُشهد في كربلاء من أهل بيت النبي.' },
  shohadaa: { name: 'زيارة شهداء كربلاء', intro: 'سلام على شهداء كربلاء الذين بذلوا أرواحهم مع الإمام الحسين (ع).' },
  abal_fadl: { intro: 'سلام على أبي الفضل العباس (ع)، أخي الإمام الحسين (ع) وحامل لوائه في كربلاء. وهذه الزيارة مروية عن الإمام جعفر الصادق (ع).' },
  ziyarat_ameenallah: { intro: 'زيارة أمين الله قالها الإمام زين العابدين (ع) عند قبر جده الإمام علي (ع)، ويُزار بها كل إمام، وتُعدّ من أكمل الزيارات.' },
  al_ankabut: { intro: 'سورة العنكبوت هي السورة التاسعة والعشرون من القرآن. وفي الرواية عن الإمام جعفر الصادق (ع) استحباب قراءتها مع سورة الروم في ليلة الثالث والعشرين من رمضان.' },
  al_room: { intro: 'سورة الروم هي السورة الثلاثون من القرآن. وفي الرواية عن الإمام جعفر الصادق (ع) استحباب قراءتها مع سورة العنكبوت في ليلة الثالث والعشرين من رمضان.' },
  ad_dukhan: { intro: 'سورة الدخان هي السورة الرابعة والأربعون من القرآن، وتُقرأ خاصة في ليالي القدر.' },
  qadr: { intro: 'سورة القدر هي السورة السابعة والتسعون من القرآن، تتحدث عن ليلة القدر التي هي خير من ألف شهر، وتُقرأ كثيراً في ليالي القدر.' },
  rajab_arjuhu: { name: 'دعاء يا من أرجوه لكل خير', intro: 'علّم الإمام جعفر الصادق (ع) هذا الدعاء لشهر رجب، ويُقرأ في كل يوم من أيامه صباحاً ومساءً وفي أعقاب الصلوات. وفي الرواية أن الإمام قبض على لحيته بيده اليسرى ودعا وهو يحرّك سبابته اليمنى، ثم قال الأسطر الأربعة الأخيرة.' },
  rajab_khaba: { name: 'دعاء خاب الوافدون على غيرك', intro: 'في الرواية أن الإمام جعفر الصادق (ع) كان يدعو بهذا الدعاء في كل يوم من أيام رجب. يبيّن أن كل باب غير باب الله يخيّب، ويطلب الهداية والمغفرة.' },
  rajab_hawaij: { name: 'دعاء يا من يملك حوائج السائلين', intro: 'دعا الإمام زين العابدين (ع) بهذا الدعاء في غرة رجب في حجر إسماعيل عند الكعبة، ويُقرأ في كل يوم من أيام الشهر.' },
  rajab_dhikr: {
    name: 'الذكر والاستغفار في رجب',
    intro: 'يُستحب في شهر رجب:\n١. «لا إله إلا الله» ألف مرة في الشهر.\n٢. «أستغفر الله ذا الجلال والإكرام …» ألف مرة في الشهر.\n٣. «أستغفر الله وأتوب إليه» سبعين مرة صباحاً وسبعين مرة مساءً، ثم يرفع يديه ويقول: «اللهم اغفر لي وتب علي».\n٤. «أستغفر الله الذي لا إله إلا هو …» مئة مرة ويختمها بالصدقة.\n٥. التسبيح «سبحان الإله الجليل …» مئة مرة كل يوم، خاصة لمن لا يقدر على الصوم أو الصدقة.'
  },
  rajab_nacht: { name: 'صلاة كل ليلة من رجب', intro: 'يُصلّى في كل ليلة من رجب ركعتان، يقرأ في كل ركعة الفاتحة مرة والكافرون ثلاث مرات والتوحيد مرة. فإذا سلّم رفع يديه وقال الذكر التالي، ثم مسح بيديه وجهه.' },
  rajab_nisf: { name: 'دعاء يوم النصف من رجب', intro: 'في يوم النصف من رجب صلّى أمير المؤمنين علي (ع) أربع ركعات ثم دعا بهذا الدعاء، وقال لعدي: ما دعا به مكروب إلا نفّس الله كربته.' },
  rajab_mabath: { name: 'دعاء يوم المبعث', intro: 'في السابع والعشرين من رجب بُعث النبي محمد (ص). ومن أعمال هذا اليوم الصوم والغسل وزيارة النبي (ص) وأمير المؤمنين (ع) والإكثار من الصلاة على محمد وآله والصدقة وهذا الدعاء.' }
}

const en: Record<string, Localized> = {
  kumail: { intro: 'Dua Kumail is one of the best-known supplications. Imam Ali (a.s.) taught it to his companion Kumail ibn Ziyad. It is recited especially on the night before Friday and on the 15th night of Sha’ban. At its heart are the plea for forgiveness and trust in the mercy of Allah.' },
  tawassul: { intro: 'In Dua Tawassul one turns to Allah and asks for the intercession of Prophet Muhammad (s.) and his Ahl al-Bayt (a.s.). The fourteen infallibles are called upon one after another. Many communities recite it together every week.' },
  iftitah: { intro: 'Dua al-Iftitah, the opening supplication, is recited on every night of the month of Ramadan. It is narrated from Imam al-Mahdi (a.j.) and begins with the praise of Allah. Its second part asks for blessings upon the Prophet and his family and for the reappearance of the Imam.' },
  ahad: { intro: 'Dua Ahad (Dua al-Ahd) renews the covenant with Imam al-Mahdi (a.j.). It is narrated from Imam Jafar al-Sadiq (a.s.) and recited after the morning prayer, according to the narration for forty days.' },
  jawshan: { intro: 'Dua Jawshan al-Kabir consists of 100 sections with a total of 1000 names and attributes of Allah. According to the narration, the angel Jibril brought it to Prophet Muhammad (s.). It is recited especially on the Nights of Qadr.' },
  abu_hamza: { intro: 'Imam Zayn al-Abidin (a.s.) taught this dua to his student Abu Hamza. It is recited on the nights of Ramadan, especially before suhur. It is a long, very personal conversation with Allah about repentance, hope and forgiveness.' },
  bittgebet_koran: { name: 'Supplication of the Quran', intro: 'This supplication is part of the acts of the Nights of Qadr. One holds the Quran and asks Allah, by His Book, for forgiveness and freedom from the Fire.' },
  dua_sajjad: { name: 'Dua of Imam al-Sajjad (a.s.)' },
  munajat_taibeen: { intro: 'Munajat al-Taibeen, the whispered prayer of the repentant, is the first of the fifteen whispered prayers of Imam Zayn al-Abidin (a.s.). It is a prayer of repentance asking Allah for forgiveness and a new beginning.' },
  ashura: { intro: 'Ziyarat Ashura is a greeting to Imam al-Hussain (a.s.), the grandson of the Prophet, who was martyred in Karbala. It is narrated from Imam Muhammad al-Baqir (a.s.) and recited on the day of Ashura and on every other day of the year.' },
  warith: { intro: 'Ziyarat Warith greets Imam al-Hussain (a.s.) as the heir of the prophets from Adam to Muhammad (s.). It is narrated from Imam Jafar al-Sadiq (a.s.) and is among the best-known ziyarat of the Imam.' },
  ziyarat_ale: { intro: 'Ziyarat Aal-e Yaseen is a greeting to Imam al-Mahdi (a.j.). It is narrated from the Imam himself and can be recited at any time. In it one professes one’s faith and greets the Imam at all times of the day.' },
  ziyarat_hussain: { name: 'Ziyarat Imam al-Hussain (a.s.) on the Nights of Qadr', intro: 'The ziyara of Imam al-Hussain (a.s.) is recommended on the Nights of Qadr. With it one greets the Imam from afar.' },
  ziyarat_ali: { name: 'Ziyarat Imam Ali (a.s.) on 21 Ramadan', intro: 'This ziyara is recited on 21 Ramadan, the day of the martyrdom of Imam Ali (a.s.). With it one greets the Imam from afar.' },
  ali_al_akbar: { intro: 'A greeting to Ali al-Akbar, the son of Imam al-Hussain (a.s.), who fell in Karbala as one of the first of the Prophet’s family.' },
  shohadaa: { name: 'Ziyarat of the Martyrs of Karbala', intro: 'A greeting to the martyrs of Karbala who gave their lives at the side of Imam al-Hussain (a.s.).' },
  abal_fadl: { intro: 'A greeting to Abu al-Fadl al-Abbas (a.s.), the brother and standard-bearer of Imam al-Hussain (a.s.) in Karbala. The ziyara is narrated from Imam Jafar al-Sadiq (a.s.).' },
  ziyarat_ameenallah: { intro: 'Imam Zayn al-Abidin (a.s.) recited Ziyarat Aminallah at the grave of his grandfather Imam Ali (a.s.). It can be recited for any of the Imams and is considered one of the most complete ziyarat.' },
  al_ankabut: { name: 'Surah al-Ankabut', intro: 'Surah al-Ankabut (The Spider) is the 29th surah of the Quran. According to a narration from Imam Jafar al-Sadiq (a.s.), it is recommended to recite it together with Surah ar-Rum on the 23rd night of Ramadan.' },
  al_room: { name: 'Surah ar-Rum', intro: 'Surah ar-Rum (The Romans) is the 30th surah of the Quran. According to a narration from Imam Jafar al-Sadiq (a.s.), it is recommended to recite it together with Surah al-Ankabut on the 23rd night of Ramadan.' },
  ad_dukhan: { name: 'Surah ad-Dukhan', intro: 'Surah ad-Dukhan (The Smoke) is the 44th surah of the Quran. It is recited especially on the Nights of Qadr.' },
  qadr: { name: 'Surah al-Qadr', intro: 'Surah al-Qadr (The Decree) is the 97th surah of the Quran. It speaks of the Night of Decree, which is better than a thousand months, and is often recited on the Nights of Qadr.' },
  rajab_arjuhu: { name: 'Daily Rajab dua: Yā man arjūhu', intro: 'Imam Jafar al-Sadiq (a.s.) taught this dua for the month of Rajab. It is recited every day of the month, morning and evening and after the obligatory prayers. According to the narration, the Imam held his beard with his left hand while praying and moved his right index finger. Then he said the last four lines.' },
  rajab_khaba: { name: 'Daily Rajab dua: Khāba l-wāfidūn', intro: 'According to the narration, Imam Jafar al-Sadiq (a.s.) recited this dua on every day of Rajab. It describes how every door other than Allah’s disappoints, and asks for guidance and forgiveness.' },
  rajab_hawaij: { name: 'Daily Rajab dua: Yā man yamliku ḥawāʾij', intro: 'Imam Zayn al-Abidin (a.s.) recited this dua at the beginning of Rajab in the Hijr Isma’il at the Kaaba. It is recited every day of the month.' },
  rajab_dhikr: {
    name: 'Dhikr and istighfar in Rajab',
    intro: 'Recommended in the month of Rajab:\n1. “Lā ilāha illa llāh”: 1000 times in total during the month.\n2. “Astaghfiru llāha dha l-jalāli wa l-ikrām …”: 1000 times in total during the month.\n3. “Astaghfiru llāha wa atūbu ilayh”: 70 times in the morning and 70 times in the evening, then raise your hands and say “Allāhumma ghfir lī wa tub ʿalayy”.\n4. “Astaghfiru llāha lladhī lā ilāha illā huwa …”: 100 times, completed with a charity.\n5. The glorification “Subḥāna l-ilāhi l-jalīl …”: 100 times a day, especially for those who cannot fast or give charity.'
  },
  rajab_nacht: { name: 'Prayer for every night of Rajab', intro: 'On every night of Rajab one prays two rak’at: in each rak’a al-Fatiha once, al-Kafirun three times and al-Ikhlas once. After the salam raise your hands, say the following words and then pass your hands over your face.' },
  rajab_nisf: { name: 'Dua on 15 Rajab', intro: 'On 15 Rajab Imam Ali (a.s.) prayed four rak’at and then recited this dua. He told his companion Adi: no one in distress calls upon Allah with it without Allah relieving his distress.' },
  rajab_mabath: { name: 'Dua on the Day of Mab’ath (27 Rajab)', intro: 'On 27 Rajab the mission of Prophet Muhammad (s.) began. The acts of this day include fasting, ghusl, the ziyara of the Prophet and of Imam Ali (a.s.), many salawat, charity and this dua.' }
}

const table: Record<'ar' | 'en', Record<string, Localized>> = { ar, en }

/** Name eines Textes in der aktuellen Sprache */
export function duaName(entry: DuaEntry, lang: string): string {
  if (lang === 'ar') return table.ar[entry.id]?.name ?? entry.ar ?? entry.name
  if (lang === 'en') return table.en[entry.id]?.name ?? entry.name
  return entry.name
}

/** Einleitung in der aktuellen Sprache (fällt auf Deutsch zurück, wenn es keine Übersetzung gibt) */
export function duaIntro(entry: DuaEntry, lang: string): string | undefined {
  if (lang === 'ar' || lang === 'en') return table[lang as 'ar' | 'en'][entry.id]?.intro ?? undefined
  return entry.intro
}

/** Alle Namen eines Textes, für die Suche */
export function duaSearchText(entry: DuaEntry): string {
  return [entry.name, entry.alt, entry.ar, table.ar[entry.id]?.name, table.en[entry.id]?.name].filter(Boolean).join(' ')
}

export type { Lang as DuaLang }
