export interface ReminderItem {
  id: number;
  arabic: string;
  english: string;
  ref: string;
  theme?: string;
}

export const ISLAMIC_REMINDERS: ReminderItem[] = [
  {
    id: 1,
    arabic: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
    english: "“Whoever travels a path in search of knowledge, Allah makes easy for him a path to Paradise.”",
    ref: "Sahih Muslim 2699",
    theme: "Knowledge"
  },
  {
    id: 2,
    arabic: "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ",
    english: "“Charity does not in any way decrease wealth.”",
    ref: "Sahih Muslim 2588",
    theme: "Charity"
  },
  {
    id: 3,
    arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
    english: "“So remember Me; I will remember you. And be grateful to Me and do not deny Me.”",
    ref: "Surah Al-Baqarah 2:152",
    theme: "Dhikr & Gratitude"
  },
  {
    id: 4,
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    english: "“The best among you are those who learn the Quran and teach it.”",
    ref: "Sahih al-Bukhari 5027",
    theme: "The Holy Quran"
  },
  {
    id: 5,
    arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    english: "“Indeed, with hardship comes ease.”",
    ref: "Surah Ash-Sharh 94:6",
    theme: "Patience & Hope"
  },
  {
    id: 6,
    arabic: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    english: "“None of you truly believes until he loves for his brother what he loves for himself.”",
    ref: "Sahih al-Bukhari & Muslim",
    theme: "Brotherhood"
  },
  {
    id: 7,
    arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
    english: "“If you are grateful, I will surely increase you in favor.”",
    ref: "Surah Ibrahim 14:7",
    theme: "Gratitude"
  },
  {
    id: 8,
    arabic: "إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الأَمْرِ كُلِّهِ",
    english: "“Indeed, Allah is Gentle and loves gentleness in all matters.”",
    ref: "Sahih al-Bukhari 6927",
    theme: "Character"
  },
  {
    id: 9,
    arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    english: "“Unquestionably, by the remembrance of Allah hearts are assured.”",
    ref: "Surah Ar-Ra'd 13:28",
    theme: "Peace of Heart"
  },
  {
    id: 10,
    arabic: "اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا",
    english: "“Fear Allah wherever you are, and follow an ill deed with a good deed which will wipe it out.”",
    ref: "Jami` at-Tirmidhi 1987",
    theme: "Taqwa & Good Deeds"
  },
  {
    id: 11,
    arabic: "وَقُولُوا لِلنَّاسِ حُسْنًا",
    english: "“And speak to people good and kind words.”",
    ref: "Surah Al-Baqarah 2:83",
    theme: "Speech & Manners"
  },
  {
    id: 12,
    arabic: "الطَّهُورُ شَطْرُ الإِيمَانِ",
    english: "“Purity and cleanliness are half of faith.”",
    ref: "Sahih Muslim 223",
    theme: "Purity"
  },
  {
    id: 13,
    arabic: "الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ",
    english: "“A good and kind word is a form of charity.”",
    ref: "Sahih al-Bukhari 2989",
    theme: "Kindness"
  },
  {
    id: 14,
    arabic: "وَمَا تُقَدِّمُوا لِأَنفُسِكُم مِّنْ خَيْرٍ تَجِدُوهُ عِندَ اللَّهِ",
    english: "“Whatever good you put forward for yourselves, you will find it with Allah.”",
    ref: "Surah Al-Baqarah 2:110",
    theme: "Sadaqah Jariyah"
  },
  {
    id: 15,
    arabic: "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ",
    english: "“Your smiling in the face of your brother is charity for you.”",
    ref: "Jami` at-Tirmidhi 1956",
    theme: "Joy & Brotherhood"
  },
  {
    id: 16,
    arabic: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    english: "“Indeed, Allah is with the patient.”",
    ref: "Surah Al-Baqarah 2:153",
    theme: "Sabr"
  },
  {
    id: 17,
    arabic: "أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ",
    english: "“The most beloved deeds to Allah are those that are regular and consistent, even if they are small.”",
    ref: "Sahih al-Bukhari 6465",
    theme: "Consistency"
  },
  {
    id: 18,
    arabic: "الدُّعَاءُ هُوَ الْعِبَادَةُ",
    english: "“Supplication (Du'a) is the essence of worship.”",
    ref: "Sunan Abi Dawud 1479",
    theme: "Supplication"
  },
  {
    id: 19,
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    english: "“Whoever believes in Allah and the Last Day, let him speak good or remain silent.”",
    ref: "Sahih al-Bukhari 6018",
    theme: "Guarding Speech"
  },
  {
    id: 20,
    arabic: "مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ",
    english: "“Whoever relieves a believer of distress, Allah will relieve him of distress on the Day of Resurrection.”",
    ref: "Sahih Muslim 2699",
    theme: "Helping Others"
  },
  {
    id: 21,
    arabic: "الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ",
    english: "“The strong believer is better and more beloved to Allah than the weak believer, while there is good in both.”",
    ref: "Sahih Muslim 2664",
    theme: "Strength & Faith"
  },
  {
    id: 22,
    arabic: "إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ",
    english: "“Indeed Allah does not look at your appearance or wealth, but rather He looks at your hearts and deeds.”",
    ref: "Sahih Muslim 2564",
    theme: "Sincerity"
  },
  {
    id: 23,
    arabic: "أَفْشُوا السَّلاَمَ وَأَطْعِمُوا الطَّعَامَ وَصَلُّوا بِاللَّيْلِ وَالنَّاسُ نِيَامٌ تَدْخُلُوا الْجَنَّةَ بِسَلاَمٍ",
    english: "“Spread peace, feed people food, pray at night while people sleep, and you will enter Paradise in peace.”",
    ref: "Jami` at-Tirmidhi 2485",
    theme: "Path to Jannah"
  },
  {
    id: 24,
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    english: "“Our Lord, give us in this world that which is good and in the Hereafter that which is good and save us from the torment of the Fire.”",
    ref: "Surah Al-Baqarah 2:201",
    theme: "Comprehensive Du'a"
  },
  {
    id: 25,
    arabic: "مَثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنبُلَةٍ مِّائَةُ حَبَّةٍ",
    english: "“The likeness of those who spend their wealth in the way of Allah is as a grain that sprouts seven ears, in every ear a hundred grains.”",
    ref: "Surah Al-Baqarah 2:261",
    theme: "Multiplied Reward"
  }
];
