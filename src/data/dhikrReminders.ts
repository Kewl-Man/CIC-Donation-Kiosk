export interface DhikrItem {
  id: number;
  arabic: string;
  title: string;
  translation: string;
  recommended: string;
  virtue: string;
  badge: string;
}

export const DHIKR_REMINDERS: DhikrItem[] = [
  {
    id: 1,
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    title: "SubhanAllah wa bihamdihi",
    translation: "Glory be to Allah and His is the praise",
    recommended: "Recite 100× Daily",
    virtue: "The Prophet (ﷺ) said: “Whoever says it 100 times a day, his sins will be wiped away, even if they are like the foam of the sea.” (Sahih al-Bukhari 6405)",
    badge: "Forgiveness"
  },
  {
    id: 2,
    arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
    title: "Astaghfirullah wa atoobu ilayh",
    translation: "I seek the forgiveness of Allah and repent to Him",
    recommended: "Recite 70× to 100× Daily",
    virtue: "The Messenger of Allah (ﷺ) said: “By Allah, I seek forgiveness from Allah and turn to Him in repentance more than seventy times a day.” (Sahih al-Bukhari 6307)",
    badge: "Repentance"
  },
  {
    id: 3,
    arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ",
    title: "Salawat upon Prophet Muhammad (ﷺ)",
    translation: "O Allah, bestow blessings upon Muhammad and the family of Muhammad",
    recommended: "Abundantly on Fridays & Daily",
    virtue: "The Prophet (ﷺ) said: “Whoever sends blessings upon me once, Allah will send blessings upon him tenfold and erase ten sins.” (Sahih Muslim 408)",
    badge: "10-Fold Blessings"
  },
  {
    id: 4,
    arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
    title: "Ayat al-Kursi (The Throne Verse)",
    translation: "Allah! There is no deity except Him, the Ever-Living, the Sustainer of all existence",
    recommended: "Once after Every Obligatory Prayer",
    virtue: "The Prophet (ﷺ) said: “Whoever recites Ayat al-Kursi after every prescribed prayer, nothing will prevent him from entering Paradise except death.” (Sunan an-Nasa'i)",
    badge: "Divine Protection"
  },
  {
    id: 5,
    arabic: "سُبْحَانَ اللَّهِ (33) الْحَمْدُ لِلَّهِ (33) اللَّهُ أَكْبَرُ (33)",
    title: "Tasbeeh, Tahmeed & Takbeer",
    translation: "Glory be to Allah (33) · Praise be to Allah (33) · Allah is the Greatest (33)",
    recommended: "After Every Fardh Salah",
    virtue: "Follow with 'La ilaha illallah wahdahu la shareeka lah...': Sins are forgiven even if they equal the foam of the sea. (Sahih Muslim 597)",
    badge: "Post-Salah Sunnah"
  },
  {
    id: 6,
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    title: "La hawla wa la quwwata illa billah",
    translation: "There is no power and no strength except with Allah",
    recommended: "Frequent Throughout the Day",
    virtue: "The Messenger of Allah (ﷺ) said: “Shall I not guide you to a treasure from the treasures of Paradise? Say: La hawla wa la quwwata illa billah.” (Bukhari & Muslim)",
    badge: "Treasure of Jannah"
  },
  {
    id: 7,
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    title: "The Ultimate Declaration of Tawheed",
    translation: "None has the right to be worshipped except Allah alone, without partner; His is dominion and praise, and He has power over all things",
    recommended: "100× in the Morning or Throughout Day",
    virtue: "Equivalent to freeing ten slaves, one hundred good deeds recorded, one hundred bad deeds erased, and protection from Shaytan until evening. (Sahih al-Bukhari)",
    badge: "Shield & Reward"
  },
  {
    id: 8,
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
    title: "Two Beloved Words to the Most Merciful",
    translation: "Glory be to Allah and His is the praise · Glory be to Allah the Almighty",
    recommended: "Frequent Recitation",
    virtue: "The Prophet (ﷺ) said: “Two words are light on the tongue, heavy on the scales, and beloved to the Most Merciful.” (Sahih al-Bukhari 6682)",
    badge: "Heavy on the Scale"
  },
  {
    id: 9,
    arabic: "رَضِيتُ بِاللَّهِ رَبًّا وَبِالإِسْلاَمِ دِينًا وَبِمُحَمَّدٍ نَبِيًّا",
    title: "Morning & Evening Affirmation",
    translation: "I am pleased with Allah as my Lord, Islam as my religion, and Muhammad (ﷺ) as my Prophet",
    recommended: "3× Every Morning & Evening",
    virtue: "The Prophet (ﷺ) said: “Whoever says it three times in the morning and evening, Allah has promised to satisfy and delight him on the Day of Resurrection.” (Tirmidhi)",
    badge: "Divine Pleasure"
  },
  {
    id: 10,
    arabic: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    title: "Dua of Absolute Reliance (Tawakkul)",
    translation: "Sufficient for me is Allah; there is no deity except Him; upon Him I have relied, and He is the Lord of the Great Throne",
    recommended: "7× in Morning & Evening",
    virtue: "Whoever says this seven times in the morning and seven times in the evening, Allah will suffice him of whatever worries him in this world and the Next. (Abu Dawud)",
    badge: "Sufficiency"
  }
];
