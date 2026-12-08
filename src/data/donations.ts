export interface DonationPraise {
  id: number;
  title: string;
  arabic: string;
  english: string;
  source: string;
  dua: string;
}

export const DONATION_PRAISES: DonationPraise[] = [
  {
    id: 1,
    title: "The Angels' Daily Supplication",
    arabic: "اللَّهُمَّ أَعْطِ مُنْفِقًا خَلَفًا",
    english: "The Prophet (ﷺ) said: “Never does a day dawn upon the servants of Allah but two angels descend, and one of them says: ‘O Allah, grant repayment and increase to the one who spends in charity!’”",
    source: "Sahih al-Bukhari 1442 & Sahih Muslim 1010",
    dua: "May the angels' supplication be answered for you, and may Allah grant you abundant Barakah and multiple returns in this life and the next. Ameen!"
  },
  {
    id: 2,
    title: "A Palace in Paradise (House of Allah)",
    arabic: "مَنْ بَنَى مَسْجِدًا لِلَّهِ بَنَى اللَّهُ لَهُ فِي الْجَنَّةِ مِثْلَهُ",
    english: "The Messenger of Allah (ﷺ) said: “Whoever builds a mosque for the sake of Allah, Allah will build for him a house like it in Paradise.”",
    source: "Sahih al-Bukhari 450 & Sahih Muslim 533",
    dua: "May your contribution to California Islamic Center be the foundation of a magnificent palace awaiting you in Jannah with the righteous. Ameen!"
  },
  {
    id: 3,
    title: "The Prophetic Du'a for the Giver",
    arabic: "اللَّهُمَّ بَارِكْ لَهُمْ فِي أَمْوَالِهِمْ وَفِي أَهْلِيهِمْ",
    english: "Whenever someone brought charity to the Prophet (ﷺ), he would raise his hands and pray: “O Allah, bless them in their wealth and bless them in their families!”",
    source: "Sunan Abi Dawud & Sahih Muslim",
    dua: "May the blessings of the Prophet's du'a envelop your home, your children, your sustenance, and every dollar you earned with honor. Ameen!"
  },
  {
    id: 4,
    title: "Sacred Shade on the Day of Resurrection",
    arabic: "كُلُّ امْرِئٍ فِي ظِلِّ صَدَقَتِهِ حَتَّى يُفْصَلَ بَيْنَ النَّاسِ",
    english: "The Messenger of Allah (ﷺ) said: “Every believer will remain in the shade of his charity on the Day of Judgment until judgement is pronounced between mankind.”",
    source: "Musnad Ahmad (Authenticated by Al-Albani)",
    dua: "May this donation be a sheltering shade of cool peace for you and your family on the Day when there is no shade except Allah's shade. Ameen!"
  },
  {
    id: 5,
    title: "Seven Hundredfold Multiplied Provision",
    arabic: "مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنبُلَةٍ مِّائَةُ حَبَّةٍ",
    english: "“The likeness of those who spend their wealth in the way of Allah is as a grain that sprouts seven ears, in every ear a hundred grains. Allah multiplies for whom He wills.”",
    source: "Surah Al-Baqarah 2:261",
    dua: "May Allah multiply this gift seven-hundredfold and more into your record of good deeds, illuminating your scale on the Day of Reckoning. Ameen!"
  },
  {
    id: 6,
    title: "Extinguishing Sins as Water Extinguishes Fire",
    arabic: "الصَّدَقَةُ تُطْفِئُ الْخَطِيئَةَ كَمَا يُطْفِئُ الْمَاءُ النَّارَ",
    english: "The Prophet (ﷺ) said: “Charity extinguishes sins just as water extinguishes fire, and prayer in the depths of the night brings closeness to Allah.”",
    source: "Jami` at-Tirmidhi 614",
    dua: "May Allah wipe clean any past lapses, purify your heart and possessions, and replace any burdens with tranquility, light, and health. Ameen!"
  },
  {
    id: 7,
    title: "Divine Replacement Guarantee",
    arabic: "وَمَا أَنفَقْتُم مِّن شَيْءٍ فَهُوَ يُخْلِفُهُ ۖ وَهُوَ خَيْرُ الرَّازِقِينَ",
    english: "Allah the Most High says: “And whatever you spend of anything in Allah’s cause, He will replace it; and He is the best of providers.”",
    source: "Surah Saba 34:39",
    dua: "May Allah open for you doors of halal rizq from places you could never imagine, and fulfill all your noble prayers. Ameen!"
  },
  {
    id: 8,
    title: "Wealth That Never Decreases",
    arabic: "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ",
    english: "The Messenger of Allah (ﷺ) said: “Charity does not decrease wealth in any way; no servant forgives another except that Allah increases his honor, and no one humbles himself for Allah except that Allah elevates him.”",
    source: "Sahih Muslim 2588",
    dua: "May your wealth expand with divine Barakah and never diminish, and may Allah grant you nobility, peace of mind, and contentment. Ameen!"
  },
  {
    id: 9,
    title: "Ongoing Reward (Sadaqah Jariyah)",
    arabic: "إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثٍ: صَدَقَةٍ جَارِيَةٍ...",
    english: "The Prophet (ﷺ) said: “When a person dies, all their deeds cease except three: Ongoing charity (Sadaqah Jariyah), beneficial knowledge, or a righteous child who prays for them.”",
    source: "Sahih Muslim 1631",
    dua: "Your gift supports every prayer, every Quran recitation, and every student in this Masjid, continuing as Sadaqah Jariyah on your behalf. Ameen!"
  },
  {
    id: 10,
    title: "Shield Against Hardships & Illness",
    arabic: "دَاوُوا مَرْضَاكُمْ بِالصَّدَقَةِ وَحَصِّنُوا أَمْوَالَكُمْ بِالزَّكَاةِ",
    english: "The Prophet (ﷺ) said: “Treat your sick through giving charity, fortify your wealth through giving Zakah, and ward off tribulations through heartfelt supplication.”",
    source: "Al-Bayhaqi (Hasan)",
    dua: "May this act of charity serve as healing for any illness, protection against harm, and a shield of divine security for you and your household. Ameen!"
  }
];

export function getPostSwipePraise(amount: number, indexOffset: number = 0): DonationPraise {
  // If amount is high, prioritize palace in paradise or 700-fold reward
  if (amount >= 500) {
    const highTier = [DONATION_PRAISES[1], DONATION_PRAISES[4], DONATION_PRAISES[8]];
    return highTier[indexOffset % highTier.length];
  } else if (amount >= 100) {
    const midTier = [DONATION_PRAISES[0], DONATION_PRAISES[2], DONATION_PRAISES[6], DONATION_PRAISES[7]];
    return midTier[indexOffset % midTier.length];
  } else {
    return DONATION_PRAISES[indexOffset % DONATION_PRAISES.length];
  }
}

export const DONATION_PRESETS = [10, 25, 50, 100, 250, 500, 1000];

export const MASJID_PHOTOS = [
  {
    url: "https://i.8upload.com/image/ad53da5feaf6a5ae/unnamed.jpg",
    caption: "Main Entrance & Gate View",
    location: "California Islamic Center · Lodi, CA"
  },
  {
    url: "https://i.8upload.com/image/4dacbe9bdc48c12b/screenshot-2026-09-30-at-11-19-58-pm.png",
    caption: "Main Sanctuary & Mihrab",
    location: "California Islamic Center · Lodi, CA"
  },
  {
    url: "https://i.8upload.com/image/a30fc92abacc79f3/screenshot-2026-09-30-at-11-20-23-pm.png",
    caption: "Masjid Architecture & Exterior",
    location: "Lodi, California"
  },
  {
    url: "https://i.8upload.com/image/f90e6b95963627fd/screenshot-2026-09-30-at-11-26-06-pm.png",
    caption: "Spacious Prayer Hall",
    location: "Daily Congregational Prayers"
  },
  {
    url: "https://i.8upload.com/image/c26e47afc81c78b9/screenshot-2026-09-30-at-11-27-20-pm.png",
    caption: "Youth Quran & Education Programs",
    location: "Classrooms & Learning Hall"
  },
  {
    url: "https://i.8upload.com/image/56f0a275e07e54cf/screenshot-2026-09-30-at-11-20-31-pm.png",
    caption: "Courtyard & Fellowship Spaces",
    location: "Community Gatherings"
  },
  {
    url: "https://i.8upload.com/image/967f9f5252d6e9f1/screenshot-2026-09-30-at-11-20-58-pm.png",
    caption: "Spiritual Reflection & Fellowship",
    location: "California Islamic Center"
  },
  {
    url: "https://i.8upload.com/image/cfd108e82583a89d/screenshot-2026-09-30-at-11-20-42-pm.png",
    caption: "Welcome to California Islamic Center",
    location: "Serving the Lodi Community"
  }
];
