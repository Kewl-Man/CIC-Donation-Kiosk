export interface PrayerScheduleItem {
  key: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
  name: string;
  arabic: string;
  adhan: string;
  iqamah: string;
  khutbah?: string;
  adhanMin: number;
  iqamahMin: number;
  khutbahMin?: number;
}

export const BASE_PRAYER_SCHEDULE: Record<string, {
  name: string;
  arabic: string;
  adhan: string;
  iqamah: string;
  adhanH: number;
  adhanM: number;
  iqamahH: number;
  iqamahM: number;
}> = {
  fajr: { name: 'Fajr', arabic: 'الفجر', adhan: '5:45 AM', iqamah: '6:15 AM', adhanH: 5, adhanM: 45, iqamahH: 6, iqamahM: 15 },
  dhuhr: { name: 'Dhuhr', arabic: 'الظهر', adhan: '1:05 PM', iqamah: '1:30 PM', adhanH: 13, adhanM: 5, iqamahH: 13, iqamahM: 30 },
  jummah: { name: 'Jummah', arabic: 'الجمعة', adhan: '1:00 PM', iqamah: '1:45 PM', adhanH: 13, adhanM: 0, iqamahH: 13, iqamahM: 45 },
  asr: { name: 'Asr', arabic: 'العصر', adhan: '4:45 PM', iqamah: '5:15 PM', adhanH: 16, adhanM: 45, iqamahH: 17, iqamahM: 15 },
  maghrib: { name: 'Maghrib', arabic: 'المغرب', adhan: '6:58 PM', iqamah: '7:03 PM', adhanH: 18, adhanM: 58, iqamahH: 19, iqamahM: 3 },
  isha: { name: 'Isha', arabic: 'العشاء', adhan: '8:15 PM', iqamah: '8:30 PM', adhanH: 20, adhanM: 15, iqamahH: 20, iqamahM: 30 }
};

export function getPrayerList(isFriday: boolean): PrayerScheduleItem[] {
  return [
    {
      key: 'fajr',
      name: 'Fajr',
      arabic: 'الفجر',
      adhan: '5:45 AM',
      iqamah: '6:15 AM',
      adhanMin: 5 * 60 + 45,
      iqamahMin: 6 * 60 + 15
    },
    {
      key: 'dhuhr',
      name: isFriday ? 'Jummah' : 'Dhuhr',
      arabic: isFriday ? 'الجمعة' : 'الظهر',
      adhan: isFriday ? '1:00 PM' : '1:05 PM',
      khutbah: isFriday ? '1:15 PM' : undefined,
      iqamah: isFriday ? '1:45 PM' : '1:30 PM',
      adhanMin: isFriday ? 13 * 60 : 13 * 60 + 5,
      khutbahMin: isFriday ? 13 * 60 + 15 : undefined,
      iqamahMin: isFriday ? 13 * 60 + 45 : 13 * 60 + 30
    },
    {
      key: 'asr',
      name: 'Asr',
      arabic: 'العصر',
      adhan: '4:45 PM',
      iqamah: '5:15 PM',
      adhanMin: 16 * 60 + 45,
      iqamahMin: 17 * 60 + 15
    },
    {
      key: 'maghrib',
      name: 'Maghrib',
      arabic: 'المغرب',
      adhan: '6:58 PM',
      iqamah: '7:03 PM',
      adhanMin: 18 * 60 + 58,
      iqamahMin: 19 * 60 + 3
    },
    {
      key: 'isha',
      name: 'Isha',
      arabic: 'العشاء',
      adhan: '8:15 PM',
      iqamah: '8:30 PM',
      adhanMin: 20 * 60 + 15,
      iqamahMin: 20 * 60 + 30
    }
  ];
}
