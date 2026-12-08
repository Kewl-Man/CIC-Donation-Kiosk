import React, { useState, useEffect, useRef } from 'react';
import { 
  Settings, 
  Volume2, 
  VolumeX, 
  Heart, 
  CreditCard, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  X, 
  BookOpen, 
  Sparkles,
  Camera
} from 'lucide-react';
import { ISLAMIC_REMINDERS } from './data/islamicReminders';
import { DHIKR_REMINDERS } from './data/dhikrReminders';
import { getPrayerList, BASE_PRAYER_SCHEDULE, PrayerScheduleItem } from './data/prayerTimes';
import { 
  DONATION_PRESETS, 
  MASJID_PHOTOS, 
  getPostSwipePraise,
  DONATION_PRAISES 
} from './data/donations';

export type ThemeType = 'classic' | 'sapphire' | 'emerald' | 'onyx';

export default function App() {
  // Themes: 'classic' (Clean White & Navy/Gold), 'sapphire' (Royal Midnight Blue), 'emerald' (Sacred Medina Green), 'onyx' (Modern Dark Slate)
  const [theme, setTheme] = useState<ThemeType>('classic');
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Prayer display mode:
  // 'active_daytime': Shows realistic active daytime prayer (Fajr & Dhuhr Completed, Asr Active/Pray Now, Maghrib & Isha Upcoming)
  // 'jummah': Friday Jummah schedule (1st Adhan 1:00 PM, Khutbah 1:15 PM, Iqamah 1:45 PM)
  // 'live': Follows exact computer clock
  const [prayerMode, setPrayerMode] = useState<'active_daytime' | 'jummah' | 'live'>('active_daytime');
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  const [selectedPrayerKey, setSelectedPrayerKey] = useState<string>('asr');
  const [userSelectedOverride, setUserSelectedOverride] = useState(false);
  const overrideTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Reminders & Dhikr (Placed at the top with glowing Arabic calligraphy & smooth animation)
  const [reminderTab, setReminderTab] = useState<'hadith' | 'dhikr'>('hadith');
  const [hadithIndex, setHadithIndex] = useState(0);
  const [dhikrIndex, setDhikrIndex] = useState(0);

  // Masjid Gallery & Life Pictures Carousel (Moved UP and prominent)
  const [slideIndex, setSlideIndex] = useState(0);
  const [isGalleryPaused, setIsGalleryPaused] = useState(false);
  const [galleryPauseTimer, setGalleryPauseTimer] = useState(10);
  const touchStartXRef = useRef(0);

  // Donation Checkout
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'normal' | 'numpad' | 'processing' | 'success'>('normal');
  const [donationAmount, setDonationAmount] = useState<number>(50);
  const [numpadBuffer, setNumpadBuffer] = useState<string>('');
  const [praiseOffset, setPraiseOffset] = useState<number>(0);

  // Settings Modal
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Audio touch synthesizer
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playBeep = (type: 'click' | 'success' = 'click') => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'click') {
        osc.frequency.setValueAtTime(750, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(380, ctx.currentTime + 0.04);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.04);
        osc.start();
        osc.stop(ctx.currentTime + 0.04);
      } else if (type === 'success') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.09);
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.45);
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
      }
    } catch {
      // AudioContext initialized on gesture
    }
  };

  // Clock tick
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Minute of the day calculation
  const getMinuteOfDay = (): number => {
    if (prayerMode === 'active_daytime') {
      return 16 * 60 + 52;
    }
    if (prayerMode === 'jummah') {
      return 13 * 60 + 10;
    }
    return currentTime.getHours() * 60 + currentTime.getMinutes();
  };

  const isFriday = prayerMode === 'jummah' || (prayerMode === 'live' && currentTime.getDay() === 5);
  const prayerList = getPrayerList(isFriday);
  const currentMinOfDay = getMinuteOfDay();

  // Determine active and upcoming prayers
  let activePrayerItem: PrayerScheduleItem | null = null;
  let nextUpcomingPrayerItem: PrayerScheduleItem | null = null;

  for (const p of prayerList) {
    if (currentMinOfDay >= p.adhanMin && currentMinOfDay <= p.iqamahMin + 15) {
      activePrayerItem = p;
      break;
    }
  }

  for (const p of prayerList) {
    if (currentMinOfDay < p.adhanMin) {
      nextUpcomingPrayerItem = p;
      break;
    }
  }
  if (!nextUpcomingPrayerItem) {
    nextUpcomingPrayerItem = prayerList[0];
  }

  const currentTargetKey = userSelectedOverride 
    ? selectedPrayerKey 
    : (activePrayerItem ? activePrayerItem.key : nextUpcomingPrayerItem.key);
  
  const targetPrayer = prayerList.find(p => p.key === currentTargetKey) || prayerList[2];

  // Adhan & Iqamah live status banner
  let bannerState: 'calling_now' | 'called_ago' | 'waiting_iqamah' | 'salah_progress' | 'normal' = 'normal';
  let bannerPrayerName = targetPrayer.name;
  let bannerMinsAgo = 0;
  let bannerIqamahTime = targetPrayer.iqamah;

  for (const p of prayerList) {
    if (currentMinOfDay === p.adhanMin) {
      bannerState = 'calling_now';
      bannerPrayerName = p.name;
      bannerIqamahTime = p.iqamah;
      break;
    } else if (currentMinOfDay > p.adhanMin && currentMinOfDay <= p.adhanMin + 10) {
      bannerState = 'called_ago';
      bannerPrayerName = p.name;
      bannerMinsAgo = currentMinOfDay - p.adhanMin;
      bannerIqamahTime = p.iqamah;
      break;
    } else if (currentMinOfDay > p.adhanMin + 10 && currentMinOfDay < p.iqamahMin) {
      bannerState = 'waiting_iqamah';
      bannerPrayerName = p.name;
      bannerIqamahTime = p.iqamah;
      break;
    } else if (currentMinOfDay >= p.iqamahMin && currentMinOfDay <= p.iqamahMin + 15) {
      bannerState = 'salah_progress';
      bannerPrayerName = p.name;
      break;
    }
  }

  // Countdown calculations
  const calculateCountdown = () => {
    let targetH = 17;
    let targetM = 15;
    let label = `COUNTDOWN TO ${targetPrayer.name.toUpperCase()} IQAMAH`;

    if (currentTargetKey === 'dhuhr' && isFriday) {
      if (currentMinOfDay < 13 * 60) {
        label = 'COUNTDOWN TO JUMMAH 1ST ADHAN';
        targetH = 13; targetM = 0;
      } else if (currentMinOfDay < 13 * 60 + 15) {
        label = 'COUNTDOWN TO JUMMAH KHUTBAH';
        targetH = 13; targetM = 15;
      } else if (currentMinOfDay < 13 * 60 + 45) {
        label = 'COUNTDOWN TO JUMMAH IQAMAH';
        targetH = 13; targetM = 45;
      } else if (currentMinOfDay <= 13 * 60 + 60) {
        label = 'JUMMAH SALAH IN PROGRESS';
        return { hours: '00', mins: '00', secs: '00', label, progress: 100 };
      } else {
        label = 'NEXT: ASR IQAMAH';
        targetH = 17; targetM = 15;
      }
    } else {
      const schedule = BASE_PRAYER_SCHEDULE[currentTargetKey] || BASE_PRAYER_SCHEDULE.asr;
      if (currentMinOfDay < schedule.adhanH * 60 + schedule.adhanM) {
        label = `COUNTDOWN TO ${targetPrayer.name.toUpperCase()} ADHAN`;
        targetH = schedule.adhanH;
        targetM = schedule.adhanM;
      } else if (currentMinOfDay <= schedule.adhanH * 60 + schedule.adhanM + 10) {
        label = `TIME UNTIL ${targetPrayer.name.toUpperCase()} IQAMAH`;
        targetH = schedule.iqamahH;
        targetM = schedule.iqamahM;
      } else if (currentMinOfDay < schedule.iqamahH * 60 + schedule.iqamahM) {
        label = `${targetPrayer.name.toUpperCase()} IQAMAH COUNTDOWN`;
        targetH = schedule.iqamahH;
        targetM = schedule.iqamahM;
      } else if (currentMinOfDay <= schedule.iqamahH * 60 + schedule.iqamahM + 15) {
        label = `${targetPrayer.name.toUpperCase()} SALAH IN PROGRESS`;
        return { hours: '00', mins: '00', secs: '00', label, progress: 100 };
      } else {
        label = `NEXT: ${targetPrayer.name.toUpperCase()} IQAMAH`;
        targetH = schedule.iqamahH;
        targetM = schedule.iqamahM;
      }
    }

    const targetDate = new Date();
    targetDate.setHours(targetH, targetM, 0, 0);

    let diffSecs = Math.floor((targetDate.getTime() - currentTime.getTime()) / 1000);
    if (prayerMode !== 'live') {
      const targetMinOfDay = targetH * 60 + targetM;
      let minDiff = targetMinOfDay - currentMinOfDay;
      if (minDiff < 0) minDiff += 24 * 60;
      diffSecs = minDiff * 60 - currentTime.getSeconds();
    } else if (diffSecs < 0) {
      diffSecs += 24 * 3600;
    }

    diffSecs = Math.max(0, diffSecs);
    const hours = Math.floor(diffSecs / 3600);
    const mins = Math.floor((diffSecs % 3600) / 60);
    const secs = diffSecs % 60;

    const progress = Math.min(100, Math.max(15, Math.floor(((2700 - Math.min(diffSecs, 2700)) / 2700) * 100)));

    return {
      hours: String(hours).padStart(2, '0'),
      mins: String(mins).padStart(2, '0'),
      secs: String(secs).padStart(2, '0'),
      label,
      progress
    };
  };

  const countdown = calculateCountdown();

  const handleSelectPrayer = (key: string) => {
    playBeep('click');
    setSelectedPrayerKey(key);
    setUserSelectedOverride(true);
    if (overrideTimerRef.current) clearTimeout(overrideTimerRef.current);
    overrideTimerRef.current = setTimeout(() => {
      setUserSelectedOverride(false);
    }, 30000);
  };

  // Reminders auto-cycle every 12 seconds
  useEffect(() => {
    const cycleTimer = setInterval(() => {
      if (reminderTab === 'hadith') {
        setHadithIndex((prev) => (prev + 1) % ISLAMIC_REMINDERS.length);
      } else {
        setDhikrIndex((prev) => (prev + 1) % DHIKR_REMINDERS.length);
      }
    }, 12000);
    return () => clearInterval(cycleTimer);
  }, [reminderTab]);

  // Gallery auto-rotate & touch pause
  useEffect(() => {
    if (isGalleryPaused) {
      const pauseTimer = setInterval(() => {
        setGalleryPauseTimer((p) => {
          if (p <= 1) {
            setIsGalleryPaused(false);
            return 10;
          }
          return p - 1;
        });
      }, 1000);
      return () => clearInterval(pauseTimer);
    }
    const autoPlay = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % MASJID_PHOTOS.length);
    }, 4500);
    return () => clearInterval(autoPlay);
  }, [isGalleryPaused]);

  const handleGalleryInteraction = () => {
    setIsGalleryPaused(true);
    setGalleryPauseTimer(10);
  };

  // Donation handlers
  const handleOpenCheckout = (amount: number) => {
    playBeep('click');
    setDonationAmount(amount);
    setCheckoutStep('normal');
    setIsCheckoutOpen(true);
  };

  const handleOpenCustomNumpad = () => {
    playBeep('click');
    setNumpadBuffer('');
    setCheckoutStep('numpad');
    setIsCheckoutOpen(true);
  };

  const handleNumpadInput = (char: string) => {
    playBeep('click');
    if (char === 'clear') {
      setNumpadBuffer('');
    } else if (char === 'backspace') {
      setNumpadBuffer((prev) => prev.slice(0, -1));
    } else {
      setNumpadBuffer((prev) => {
        if (prev.length >= 6) return prev;
        if (prev === '0') return char;
        return prev + char;
      });
    }
  };

  const handleConfirmCustomAmount = () => {
    const parsed = parseInt(numpadBuffer || '0', 10);
    if (parsed <= 0) return;
    playBeep('click');
    setDonationAmount(parsed);
    setCheckoutStep('normal');
  };

  const handleSimulatePayment = () => {
    playBeep('click');
    setCheckoutStep('processing');
    setTimeout(() => {
      playBeep('success');
      setPraiseOffset((prev) => prev + 1);
      setCheckoutStep('success');
    }, 1800);
  };

  const currentHadith = ISLAMIC_REMINDERS[hadithIndex];
  const currentDhikr = DHIKR_REMINDERS[dhikrIndex];
  const currentPraise = getPostSwipePraise(donationAmount, praiseOffset);

  // Theme styling helpers - ZERO ORANGE in any theme
  const getThemeWrapperClass = () => {
    if (theme === 'sapphire') return 'bg-[#0A192F] text-slate-100';
    if (theme === 'emerald') return 'bg-[#062319] text-emerald-50';
    if (theme === 'onyx') return 'bg-[#0F172A] text-slate-100';
    return 'bg-[#F8FAFC] text-slate-900';
  };

  const getCardBgClass = () => {
    if (theme === 'sapphire') return 'bg-[#112240] border-[#1F3A60] text-slate-100 shadow-md';
    if (theme === 'emerald') return 'bg-[#0B3528] border-[#13543E] text-emerald-50 shadow-md';
    if (theme === 'onyx') return 'bg-[#1E293B] border-slate-700 text-slate-100 shadow-md';
    return 'bg-white border-slate-200/90 text-slate-900 shadow-xs';
  };

  const getSubtleBgClass = () => {
    if (theme === 'sapphire') return 'bg-[#0E1C33] border-[#1F3A60] text-slate-200';
    if (theme === 'emerald') return 'bg-[#07291F] border-[#13543E] text-emerald-100';
    if (theme === 'onyx') return 'bg-[#131D2E] border-slate-700 text-slate-200';
    return 'bg-slate-50 border-slate-200 text-slate-800';
  };

  const getPrimaryTextColor = () => {
    if (theme === 'classic') return '#004080';
    if (theme === 'emerald') return '#10B981';
    if (theme === 'sapphire') return '#38BDF8';
    return '#E2E8F0';
  };

  const formatDisplayTime = (d: Date) => {
    let h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, '0');
    const s = String(d.getSeconds()).padStart(2, '0');
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${h}:${m}:${s} ${ampm}`;
  };

  const isDark = theme === 'sapphire' || theme === 'emerald' || theme === 'onyx';

  return (
    <div className={`min-h-screen w-full overflow-x-hidden overflow-y-auto flex flex-col justify-between p-2.5 sm:p-4 font-sans select-none transition-colors duration-200 ${getThemeWrapperClass()}`}>
      
      <div className="max-w-[1440px] w-full mx-auto flex-1 flex flex-col gap-3 min-h-0 justify-between">
        
        {/* HEADER BAR: NEVER PUSHES CLOCK OR SETTINGS OFF THE SCREEN */}
        <header className={`rounded-2xl border px-3 sm:px-4 py-2.5 flex items-center justify-between shadow-xs shrink-0 gap-2 w-full overflow-hidden ${getCardBgClass()}`}>
          
          {/* MOSQUE IDENTITY */}
          <div className="flex items-center gap-2.5 shrink-0">
            <img 
              src="https://i.8upload.com/image/b2f6cb4b4d87ef1a/cic-logo.jpg" 
              alt="California Islamic Center Logo"
              className="w-10 h-10 rounded-xl object-cover border-2 border-[#D4AF37] bg-white shadow-xs shrink-0"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><rect width="60" height="60" rx="12" fill="%23004080"/><text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="%23D4AF37" font-family="sans-serif" font-weight="bold" font-size="22">CIC</text></svg>';
              }}
            />
            <div className="shrink-0">
              <h1 className="text-base sm:text-lg font-black tracking-tight leading-none text-slate-900 dark:text-white" style={{ color: getPrimaryTextColor() }}>
                California Islamic Center
              </h1>
              <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                Lodi, California
              </p>
            </div>
          </div>

          {/* WELCOME BANNER (REPLACES HADITH TICKER) */}
          <div className="flex items-center justify-center flex-1 max-w-xl mx-2 min-w-0 select-none px-3 py-1">
            <span className="text-sm sm:text-base font-black tracking-wide text-slate-800 dark:text-amber-200 uppercase" style={{ color: getPrimaryTextColor() }}>
              Welcome to California Islamic Center
            </span>
          </div>

          {/* CLOCK & SETTINGS BUTTON: PINNED TO RIGHT, NEVER PUSHED OFF */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="text-right shrink-0">
              <div className="text-lg sm:text-xl font-black tabular-nums tracking-tight leading-none" style={{ color: getPrimaryTextColor() }}>
                {prayerMode === 'active_daytime' ? '4:52:18 PM' : prayerMode === 'jummah' ? '1:10:45 PM' : formatDisplayTime(currentTime)}
              </div>
              <div className="text-[9px] font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                <span className="text-[#B89020] font-black">19 Rabi' al-Thani</span>
                <span> · </span>
                <span>{currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
              </div>
            </div>

            <button 
              onClick={() => { playBeep('click'); setIsSettingsOpen(true); }}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center border transition-transform active:scale-95 cursor-pointer bg-slate-100 hover:bg-slate-200 border-slate-300 dark:bg-slate-800 dark:border-slate-700 text-slate-700 dark:text-slate-200 shrink-0"
              title="Kiosk Options"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* MAIN DASHBOARD: RESPONSIVE TWO COLUMNS THAT NEVER OVERLAP OR COLLIDE */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start md:items-stretch flex-1 min-h-0 w-full">
          
          {/* LEFT COLUMN: COMPACT PRAYER WIDGET + PROMINENT MASJID GALLERY (MOVED UP) */}
          <div className="md:col-span-7 flex flex-col gap-2.5 justify-between h-full min-h-0">
            
            {/* HERO NEXT PRAYER CARD (COMPACT HORIZONTAL LENGTH & HEIGHT) */}
            <div className={`rounded-2xl border p-3 relative overflow-hidden flex flex-col gap-2 border-l-4 border-l-[#D4AF37] shrink-0 ${getCardBgClass()}`}>
              
              {/* LIVE ADHAN & IQAMAH STATUS BANNER */}
              <div className={`rounded-lg px-2.5 py-1 flex items-center justify-between text-xs font-bold border transition-colors ${
                bannerState === 'calling_now' 
                  ? 'bg-blue-50/90 border-[#D4AF37] text-blue-950 dark:bg-slate-800 dark:text-sky-200'
                  : bannerState === 'called_ago'
                  ? 'bg-blue-50/80 border-blue-200 text-blue-950 dark:bg-slate-800 dark:border-slate-700 dark:text-sky-200'
                  : bannerState === 'waiting_iqamah'
                  ? 'bg-blue-50/80 border-blue-200 text-blue-950 dark:bg-slate-800 dark:border-slate-700 dark:text-sky-300'
                  : bannerState === 'salah_progress'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-100'
                  : 'bg-slate-100 border-slate-200 text-slate-800 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200'
              }`}>
                <div className="flex items-center gap-1.5 truncate">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${
                    bannerState === 'calling_now' ? 'bg-[#D4AF37] pulse-gold' :
                    bannerState === 'salah_progress' ? 'bg-emerald-600 pulse-emerald' : 'bg-[#D4AF37]'
                  }`} />
                  <span className="font-extrabold truncate text-[11px] sm:text-xs">
                    {bannerState === 'calling_now' && `📢 ${bannerPrayerName} Adhan is being called now`}
                    {bannerState === 'called_ago' && `📢 ${bannerPrayerName} Adhan was called ${bannerMinsAgo} min ago`}
                    {bannerState === 'waiting_iqamah' && `⏳ Time until ${bannerPrayerName} Iqamah`}
                    {bannerState === 'salah_progress' && `🕌 ${bannerPrayerName} Salah in Progress — Please silence devices`}
                    {bannerState === 'normal' && `Next Prayer: ${targetPrayer.name}`}
                  </span>
                </div>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 shadow-2xs border border-slate-200 dark:border-slate-700 shrink-0">
                  {bannerState === 'salah_progress' ? 'Silence in Hall' : `Target: ${bannerIqamahTime}`}
                </span>
              </div>

              {/* HERO TOP BAR */}
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] pulse-gold inline-block" />
                  <span className="text-[11px] sm:text-xs font-black tracking-wider uppercase" style={{ color: getPrimaryTextColor() }}>
                    {countdown.label}
                  </span>
                </div>

                {/* SCHEDULE PILL */}
                <div className={`px-2 py-0.5 rounded-lg border text-[10px] font-bold flex items-center gap-1.5 ${getSubtleBgClass()}`}>
                  {currentTargetKey === 'dhuhr' && isFriday ? (
                    <>
                      <span>1st: <strong className="text-slate-900 dark:text-white">1:00 PM</strong></span>
                      <span className="opacity-40">·</span>
                      <span>Khutbah: <strong className="text-slate-900 dark:text-white">1:15 PM</strong></span>
                      <span className="opacity-40">·</span>
                      <span className="text-[#B89020]">Iqamah: <strong>1:45 PM</strong></span>
                    </>
                  ) : (
                    <>
                      <span>Adhan: <strong className="text-slate-900 dark:text-white">{targetPrayer.adhan}</strong></span>
                      <span className="opacity-40">·</span>
                      <span className="text-[#B89020]">Iqamah: <strong>{targetPrayer.iqamah}</strong></span>
                    </>
                  )}
                </div>
              </div>

              {/* COUNTDOWN DIGITS (STREAMLINED & COMPACT HORIZONTAL LENGTH) */}
              <div className="flex items-baseline gap-2.5 py-0.5 justify-start">
                <div className="flex flex-col items-center">
                  <span className="text-2xl sm:text-3xl font-black tabular-nums tracking-tight">
                    {countdown.hours}
                  </span>
                  <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400">Hours</span>
                </div>
                <span className="text-xl sm:text-2xl font-black text-[#D4AF37] -mt-1">:</span>
                <div className="flex flex-col items-center">
                  <span className="text-2xl sm:text-3xl font-black tabular-nums tracking-tight">
                    {countdown.mins}
                  </span>
                  <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400">Minutes</span>
                </div>
                <span className="text-xl sm:text-2xl font-black text-[#D4AF37] -mt-1">:</span>
                <div className="flex flex-col items-center">
                  <span className="text-2xl sm:text-3xl font-black tabular-nums tracking-tight" style={{ color: getPrimaryTextColor() }}>
                    {countdown.secs}
                  </span>
                  <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400">Seconds</span>
                </div>
              </div>

              {/* PROGRESS BAR */}
              <div className="w-full h-1.5 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700">
                <div 
                  className="h-full rounded-full transition-all duration-500 bg-[#004080] dark:bg-[#D4AF37]"
                  style={{ width: `${countdown.progress}%` }}
                />
              </div>
            </div>

            {/* HORIZONTAL PRAYER ROW (STREAMLINED TILES) */}
            <div className="grid grid-cols-5 gap-1.5 shrink-0">
              {prayerList.map((p) => {
                let statusType: 'done' | 'now' | 'upcoming' = 'upcoming';
                let statusLabel = 'Upcoming';

                if (currentMinOfDay > p.iqamahMin + 15) {
                  statusType = 'done';
                  statusLabel = '✓ Done';
                } else if (currentMinOfDay >= p.adhanMin && currentMinOfDay <= p.iqamahMin + 15) {
                  statusType = 'now';
                  statusLabel = '● Now';
                }

                const isSelected = p.key === currentTargetKey;

                return (
                  <div
                    key={p.key}
                    onClick={() => handleSelectPrayer(p.key)}
                    className={`rounded-xl p-1.5 flex flex-col items-center text-center cursor-pointer transition-all border ${
                      isSelected
                        ? 'bg-[#004080] text-white border-[#D4AF37] shadow-sm'
                        : `${getCardBgClass()} hover:border-[#004080]`
                    }`}
                  >
                    <div className="flex items-baseline justify-center gap-1 w-full">
                      <span className={`text-[11px] sm:text-xs font-black ${isSelected ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                        {p.name}
                      </span>
                      <span className={`text-[9px] font-serif ${isSelected ? 'text-amber-200' : 'text-slate-400'}`}>
                        {p.arabic}
                      </span>
                    </div>

                    {/* SEPARATE ADHAN & IQAMAH SPLIT */}
                    <div className={`w-full rounded-md px-0.5 py-0.5 my-1 border grid ${
                      p.khutbah ? 'grid-cols-3' : 'grid-cols-2'
                    } gap-0.5 items-center ${
                      isSelected ? 'bg-white/15 border-white/20' : getSubtleBgClass()
                    }`}>
                      <div className="flex flex-col items-center">
                        <span className={`text-[7px] uppercase font-bold ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                          {p.khutbah ? '1st' : 'Adhan'}
                        </span>
                        <span className="text-[10px] font-bold tabular-nums leading-tight">
                          {p.adhan.replace(' AM', '').replace(' PM', '')}
                        </span>
                      </div>

                      {p.khutbah && (
                        <div className="flex flex-col items-center border-x border-slate-300 dark:border-slate-700 px-0.5">
                          <span className={`text-[7px] uppercase font-bold ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                            Khutbah
                          </span>
                          <span className="text-[10px] font-bold tabular-nums leading-tight">
                            {p.khutbah.replace(' PM', '')}
                          </span>
                        </div>
                      )}

                      <div className="flex flex-col items-center">
                        <span className={`text-[7px] uppercase font-black ${isSelected ? 'text-[#D4AF37]' : 'text-[#004080] dark:text-sky-300'}`}>
                          Iqamah
                        </span>
                        <span className={`text-[10px] font-black tabular-nums leading-tight ${isSelected ? 'text-[#D4AF37]' : 'text-[#004080] dark:text-sky-300'}`}>
                          {p.iqamah.replace(' AM', '').replace(' PM', '')}
                        </span>
                      </div>
                    </div>

                    {/* STATUS BADGE */}
                    <span className={`text-[8px] sm:text-[9px] font-extrabold uppercase px-1 py-0.2 rounded ${
                      statusType === 'done' 
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : statusType === 'now'
                        ? 'bg-[#D4AF37] text-slate-950 font-black shadow-2xs pulse-gold'
                        : 'bg-slate-200/60 dark:bg-slate-700/60 text-slate-500 dark:text-slate-400'
                    }`}>
                      {statusLabel}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* MASJID PHOTO GALLERY & LIFE PICTURES (MOVED UP & PROMINENT) */}
            <div className={`rounded-2xl border p-3 flex flex-col gap-2 shadow-xs flex-1 min-h-[300px] sm:min-h-[340px] md:min-h-[370px] ${getCardBgClass()}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-[#B89020]" />
                  <span className="text-xs sm:text-sm font-black">Masjid Gallery & Life Pictures</span>
                </div>
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
                  {isGalleryPaused ? `Paused · ${galleryPauseTimer}s` : 'Auto-Rotating · 4.5s'}
                </span>
              </div>

              {/* CAROUSEL WRAPPER WITH ANIMATED SLIDES */}
              <div 
                className="relative w-full flex-1 rounded-xl overflow-hidden bg-slate-950 select-none cursor-pointer min-h-[250px] sm:min-h-[290px] md:min-h-[320px]"
                onTouchStart={(e) => {
                  touchStartXRef.current = e.touches[0].clientX;
                  handleGalleryInteraction();
                }}
                onTouchEnd={(e) => {
                  const diff = e.changedTouches[0].clientX - touchStartXRef.current;
                  if (diff > 40) {
                    playBeep('click');
                    setSlideIndex((prev) => (prev - 1 + MASJID_PHOTOS.length) % MASJID_PHOTOS.length);
                  } else if (diff < -40) {
                    playBeep('click');
                    setSlideIndex((prev) => (prev + 1) % MASJID_PHOTOS.length);
                  }
                }}
                onClick={handleGalleryInteraction}
              >
                {MASJID_PHOTOS.map((photo, i) => (
                  <div
                    key={i}
                    className={`gallery-slide ${i === slideIndex ? 'active' : ''}`}
                  >
                    <img 
                      src={photo.url} 
                      alt={photo.caption} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent p-3 flex items-center justify-between text-white text-xs font-bold gap-2 pointer-events-none">
                      <div className="min-w-0 flex-1">
                        <div className="text-xs sm:text-sm font-black truncate">{photo.caption}</div>
                        <div className="text-[10px] opacity-85 truncate">{photo.location}</div>
                      </div>
                      
                      {/* THE ONLY COUNTER IN THE APP */}
                      <span className="bg-black/70 px-2 py-0.5 rounded text-[10px] font-black border border-white/20 shrink-0">
                        {slideIndex + 1} / {MASJID_PHOTOS.length}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Left/Right buttons */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    playBeep('click');
                    handleGalleryInteraction();
                    setSlideIndex((prev) => (prev - 1 + MASJID_PHOTOS.length) % MASJID_PHOTOS.length);
                  }}
                  className="absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-all border border-white/20 z-10 cursor-pointer"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    playBeep('click');
                    handleGalleryInteraction();
                    setSlideIndex((prev) => (prev + 1) % MASJID_PHOTOS.length);
                  }}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-all border border-white/20 z-10 cursor-pointer"
                  aria-label="Next Slide"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Indicator dots */}
              <div className="flex items-center justify-center gap-1 pt-0.5">
                {MASJID_PHOTOS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      playBeep('click');
                      handleGalleryInteraction();
                      setSlideIndex(i);
                    }}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      i === slideIndex ? 'w-4 bg-[#004080] dark:bg-[#D4AF37]' : 'w-1.5 bg-slate-300 dark:bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: TOUCH TO DONATE (PROMINENT & COMPACT) */}
          <div className="md:col-span-5 flex flex-col gap-2.5 min-h-0">
            
            <div className="shrink-0 flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-black tracking-tight flex items-center gap-1.5" style={{ color: getPrimaryTextColor() }}>
                <Heart className="w-5 h-5 text-red-500 fill-red-500 shrink-0" />
                <span>Touch to Donate</span>
              </h2>
              <span className="text-[10px] font-extrabold uppercase text-[#B89020] bg-blue-50 dark:bg-slate-800 px-2 py-0.5 rounded-md border border-[#D4AF37]/30">
                Sadaqah & Masjid
              </span>
            </div>

            {/* INSPIRING AYAH BANNER */}
            <div className={`p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-2xs border-l-4 border-l-[#D4AF37] shrink-0`}>
              <blockquote className="text-[10px] sm:text-[11px] font-semibold italic text-slate-800 dark:text-slate-200 leading-snug">
                “The likeness of those who spend their wealth in the way of Allah is as a grain that sprouts seven ears, in every ear a hundred grains. Allah multiplies for whom He wills.”
              </blockquote>
              <cite className="block text-[8px] sm:text-[9px] font-black text-[#B89020] uppercase tracking-wider mt-1 not-italic">
                Surah Al-Baqarah 2:261 · California Islamic Center
              </cite>
            </div>

            {/* MAIN DONATION CARD (COMPACT WITH ZERO EMPTY WHITESPACE) */}
            <div className={`rounded-2xl border-2 border-[#D4AF37]/70 p-3.5 sm:p-4 flex flex-col gap-3 shadow-sm ${getCardBgClass()}`}>
              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                  Support California Islamic Center
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-bold mt-1">
                  General Masjid Needs, Operations & Community Services
                </p>
              </div>

              {/* CLEAN DONATION AMOUNT BUTTONS (NO CAPTIONS, NO EXTRA OPTIONS, PERFECT FIT) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[10, 25, 50, 100, 250, 500, 1000].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => handleOpenCheckout(amt)}
                    className="py-3.5 sm:py-4 px-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-[#004080] dark:hover:border-[#D4AF37] bg-white dark:bg-slate-800 hover:bg-blue-50/60 dark:hover:bg-slate-700/80 transition-all active:scale-95 cursor-pointer shadow-xs flex items-center justify-center group"
                  >
                    <span className="text-xl sm:text-2xl font-black text-[#004080] dark:text-white tracking-tight group-hover:scale-105 transition-transform">
                      ${amt.toLocaleString()}
                    </span>
                  </button>
                ))}
                
                {/* CUSTOM AMOUNT BUTTON */}
                <button
                  onClick={handleOpenCustomNumpad}
                  className="py-3.5 sm:py-4 px-2 rounded-xl border-2 border-dashed border-[#D4AF37] bg-white dark:bg-slate-800 hover:bg-amber-50/50 dark:hover:bg-slate-700/80 text-[#004080] dark:text-amber-200 transition-all active:scale-95 cursor-pointer flex items-center justify-center shadow-xs group"
                >
                  <span className="text-sm sm:text-base font-black tracking-tight">Custom Amount</span>
                </button>
              </div>

              <div className="text-center text-xs font-bold text-slate-500 dark:text-slate-400">
                Tap any amount to give via touchscreen card terminal
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* DONATION CHECKOUT MODAL (PRAISES WITH ANIMATION ONLY APPEAR WHEN CARD HAS BEEN SWIPED) */}
      {isCheckoutOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-2xs flex items-center justify-center p-3 sm:p-4"
          onClick={() => setIsCheckoutOpen(false)}
        >
          <div 
            className="w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 text-slate-900 relative max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLEAN MODAL HEADER */}
            <div className="bg-[#004080] text-white px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2 font-black text-sm tracking-wider">
                <span>California Islamic Center</span>
                <span className="text-[#D4AF37]">Donation</span>
              </div>
              <button 
                onClick={() => setIsCheckoutOpen(false)}
                className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 flex flex-col items-center text-center gap-3.5 relative">
              
              {/* INITIAL SELECTION STEP */}
              {checkoutStep === 'normal' && (
                <>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Selected Contribution
                  </div>
                  <div className="text-4xl sm:text-5xl font-black text-[#004080] tracking-tight">
                    ${donationAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>

                  {/* CARD READER GRAPHIC */}
                  <div className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl p-5 flex flex-col items-center gap-2.5">
                    <div className="w-18 h-12 bg-slate-900 rounded-xl border-2 border-[#D4AF37] relative overflow-hidden flex items-center justify-center shadow-md">
                      <div className="w-3.5 h-2.5 bg-[#D4AF37] rounded-xs absolute top-2 left-2" />
                      <div className="w-full h-1.5 bg-slate-700 absolute bottom-2.5" />
                      <div className="w-2 h-2 rounded-full bg-emerald-400 absolute top-2 right-2 animate-ping" />
                    </div>

                    <div className="text-sm sm:text-base font-black text-slate-900">
                      Tap, Insert or Swipe Card on Reader
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      Fast & Secure Touchscreen Payment
                    </div>
                  </div>

                  <button
                    onClick={handleSimulatePayment}
                    className="w-full py-3.5 rounded-xl bg-[#004080] hover:bg-blue-900 text-white font-black text-base shadow-md transition-transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer border-2 border-[#D4AF37]"
                  >
                    <CreditCard className="w-5 h-5 text-amber-200" />
                    <span>Complete Card Donation</span>
                  </button>
                </>
              )}

              {/* CUSTOM AMOUNT NUMPAD STEP */}
              {checkoutStep === 'numpad' && (
                <div className="w-full flex flex-col items-center gap-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Enter Custom Donation Amount
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-[#004080]">
                    ${numpadBuffer ? parseInt(numpadBuffer, 10).toLocaleString() : '0'}
                  </div>

                  {/* NUMPAD */}
                  <div className="w-full grid grid-cols-3 gap-1.5 mt-1">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(n => (
                      <button
                        key={n}
                        onClick={() => handleNumpadInput(n)}
                        className="py-3 bg-slate-100 hover:bg-slate-200 rounded-xl text-lg font-black text-slate-900 border border-slate-200 active:scale-95 transition-all cursor-pointer"
                      >
                        {n}
                      </button>
                    ))}
                    <button
                      onClick={() => handleNumpadInput('clear')}
                      className="py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-black border border-slate-200 active:scale-95 transition-all cursor-pointer"
                    >
                      Clear
                    </button>
                    <button
                      onClick={() => handleNumpadInput('0')}
                      className="py-3 bg-slate-100 hover:bg-slate-200 rounded-xl text-lg font-black text-slate-900 border border-slate-200 active:scale-95 transition-all cursor-pointer"
                    >
                      0
                    </button>
                    <button
                      onClick={() => handleNumpadInput('backspace')}
                      className="py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-sm font-black border border-slate-200 active:scale-95 transition-all cursor-pointer flex items-center justify-center"
                      title="Backspace"
                    >
                      ⌫
                    </button>
                  </div>

                  <button
                    onClick={handleConfirmCustomAmount}
                    className="w-full mt-1.5 py-3 rounded-xl bg-[#004080] hover:bg-blue-900 text-white font-black text-sm shadow-md cursor-pointer transition-transform active:scale-98"
                  >
                    Continue to Payment →
                  </button>
                </div>
              )}

              {/* CARD PROCESSING STEP */}
              {checkoutStep === 'processing' && (
                <div className="py-10 flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-[#004080] animate-spin" />
                  <div className="text-lg font-black text-[#004080]">Authorizing Card...</div>
                  <div className="text-xs text-slate-500 font-semibold">Communicating with payment terminal</div>
                </div>
              )}

              {/* POST-SWIPE CELEBRATION & AUTHENTIC ISLAMIC PRAISES */}
              {checkoutStep === 'success' && (
                <div className="w-full py-1 flex flex-col items-center gap-3 relative">
                  
                  {/* CELEBRATORY CONFETTI & GOLDEN PARTICLES */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-20">
                    <div className="absolute left-[12%] bottom-16 text-[#D4AF37] animate-confetti text-xl font-black">✦</div>
                    <div className="absolute left-[30%] bottom-8 text-emerald-500 animate-confetti text-base" style={{ animationDelay: '0.3s' }}>★</div>
                    <div className="absolute left-[50%] bottom-12 text-[#D4AF37] animate-confetti text-lg" style={{ animationDelay: '0.6s' }}>✨</div>
                    <div className="absolute right-[28%] bottom-10 text-emerald-600 animate-confetti text-base" style={{ animationDelay: '0.4s' }}>★</div>
                    <div className="absolute right-[12%] bottom-14 text-[#D4AF37] animate-confetti text-xl font-black" style={{ animationDelay: '0.2s' }}>✦</div>
                  </div>

                  {/* ANIMATED PULSING VERIFIED CHECKMARK */}
                  <div className="relative animate-praise-pop">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center pulse-emerald">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#D4AF37] text-white flex items-center justify-center text-[10px] font-black shadow-xs">
                      ✓
                    </div>
                  </div>

                  {/* SUCCESS HEADLINE */}
                  <div className="animate-praise-pop flex flex-col items-center gap-0.5">
                    <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      Payment Approved & Received!
                    </div>
                    <div className="text-sm sm:text-base font-extrabold text-[#004080]">
                      ${donationAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} · California Islamic Center
                    </div>
                  </div>

                  {/* ANIMATED PRAISE & BLESSING CARD WITH GENTLE COLOR-FADE & GOLDEN SHIMMER GLOW */}
                  <div className="w-full text-left p-4 rounded-2xl border-2 border-[#D4AF37] bg-gradient-to-br from-white via-amber-50/30 to-emerald-50/20 text-slate-800 flex flex-col gap-2.5 animate-praise-pop animate-praise-glow shadow-md relative z-10 transition-all duration-700">
                    
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-black uppercase tracking-wider text-[#B89020] bg-blue-50/70 px-2 py-0.5 rounded-md border border-[#D4AF37]/50 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#B89020]" />
                        <span>{currentPraise.title}</span>
                      </span>
                      <span className="text-[9px] font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                        Prophetic Blessing
                      </span>
                    </div>

                    {/* ARABIC CALLIGRAPHIC PRAISE */}
                    <p className="text-lg sm:text-xl text-right text-slate-900 leading-relaxed font-bold pt-0.5" dir="rtl" style={{ fontFamily: 'Amiri, serif' }}>
                      {currentPraise.arabic}
                    </p>

                    {/* ENGLISH TRANSLATION & HADITH PROMISE */}
                    <p className="text-xs font-semibold text-slate-800 italic leading-relaxed">
                      {currentPraise.english}
                    </p>

                    {/* SOURCE CITATION */}
                    <div className="text-[10px] font-black text-[#004080] uppercase tracking-wide">
                      {currentPraise.source}
                    </div>

                    {/* PERSONALIZED DU'A BLESSING FOR THE DONOR */}
                    <div className="pt-2 border-t border-slate-200 text-[11px] font-medium text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <strong className="block text-[#B89020] font-black text-[10px] uppercase tracking-wider mb-0.5">
                        🤲 Du'a for You & Your Family
                      </strong>
                      {currentPraise.dua}
                    </div>
                  </div>

                  {/* BUTTON TO VIEW ANOTHER BLESSING DU'A */}
                  <button
                    onClick={() => {
                      playBeep('click');
                      setPraiseOffset((prev) => (prev + 1) % DONATION_PRAISES.length);
                    }}
                    className="text-[11px] font-black text-[#004080] hover:text-blue-900 flex items-center gap-1 transition-colors cursor-pointer py-0.5"
                  >
                    <Sparkles className="w-3 h-3 text-[#B89020]" />
                    <span>Read Another Blessing Du'a</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>

                  <button
                    onClick={() => setIsCheckoutOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#004080] hover:bg-blue-900 text-white font-black text-sm shadow-md cursor-pointer transition-transform active:scale-98"
                  >
                    Done · Return to Kiosk
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* SETTINGS MODAL */}
      {isSettingsOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-2xs flex items-center justify-center p-3 sm:p-4"
          onClick={() => setIsSettingsOpen(false)}
        >
          <div 
            className="w-full max-w-md bg-white rounded-3xl p-5 shadow-2xl border border-slate-200 text-slate-900 flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-black text-base sm:text-lg text-slate-900">
                <Settings className="w-5 h-5 text-[#004080]" />
                <span>Kiosk Settings</span>
              </div>
              <button 
                onClick={() => setIsSettingsOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* THEME SELECTION: ACCESSIBLE IN SETTINGS ONLY */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                Color Theme
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { playBeep('click'); setTheme('classic'); }}
                  className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                    theme === 'classic' 
                      ? 'bg-blue-50 border-[#004080] text-[#004080] font-black' 
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="text-xs font-bold">Masjid Classic</div>
                  <div className="text-[9px] text-slate-500">Pristine White & Royal Gold</div>
                </button>
                <button
                  onClick={() => { playBeep('click'); setTheme('sapphire'); }}
                  className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                    theme === 'sapphire' 
                      ? 'bg-blue-900 border-sky-400 text-white font-black' 
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="text-xs font-bold">Royal Sapphire</div>
                  <div className="text-[9px] text-slate-400">Midnight Blue & Gold</div>
                </button>
                <button
                  onClick={() => { playBeep('click'); setTheme('emerald'); }}
                  className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                    theme === 'emerald' 
                      ? 'bg-emerald-950 border-emerald-400 text-white font-black' 
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="text-xs font-bold">Emerald Night</div>
                  <div className="text-[9px] text-slate-400">Sacred Green & Gold</div>
                </button>
                <button
                  onClick={() => { playBeep('click'); setTheme('onyx'); }}
                  className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                    theme === 'onyx' 
                      ? 'bg-slate-800 border-slate-500 text-white font-black' 
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="text-xs font-bold">Onyx Slate</div>
                  <div className="text-[9px] text-slate-400">Modern Dark Slate</div>
                </button>
              </div>
            </div>

            {/* PRAYER SCHEDULE MODE */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                Prayer Times Mode
              </label>
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => { playBeep('click'); setPrayerMode('active_daytime'); }}
                  className={`p-2.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between cursor-pointer ${
                    prayerMode === 'active_daytime'
                      ? 'bg-blue-50 border-[#004080] text-[#004080] font-black'
                      : 'bg-slate-50 border-slate-200 text-slate-700 font-bold'
                  }`}
                >
                  <div>
                    <div>Standard Active Daytime (Asr Window)</div>
                    <div className="text-[9px] text-slate-500 font-normal">Fajr & Dhuhr: Done · Asr: Active · Maghrib & Isha: Upcoming</div>
                  </div>
                  {prayerMode === 'active_daytime' && <CheckCircle2 className="w-4 h-4 text-[#004080]" />}
                </button>

                <button
                  onClick={() => { playBeep('click'); setPrayerMode('jummah'); }}
                  className={`p-2.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between cursor-pointer ${
                    prayerMode === 'jummah'
                      ? 'bg-blue-50 border-[#004080] text-[#004080] font-black'
                      : 'bg-slate-50 border-slate-200 text-slate-700 font-bold'
                  }`}
                >
                  <div>
                    <div>Friday Jummah Schedule</div>
                    <div className="text-[9px] text-slate-500 font-normal">1st Adhan 1:00 PM · Khutbah 1:15 PM · Iqamah 1:45 PM</div>
                  </div>
                  {prayerMode === 'jummah' && <CheckCircle2 className="w-4 h-4 text-[#004080]" />}
                </button>

                <button
                  onClick={() => { playBeep('click'); setPrayerMode('live'); }}
                  className={`p-2.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between cursor-pointer ${
                    prayerMode === 'live'
                      ? 'bg-blue-50 border-[#004080] text-[#004080] font-black'
                      : 'bg-slate-50 border-slate-200 text-slate-700 font-bold'
                  }`}
                >
                  <div>
                    <div>System Real-Time Clock</div>
                    <div className="text-[9px] text-slate-500 font-normal">Calculates statuses strictly based on real system time</div>
                  </div>
                  {prayerMode === 'live' && <CheckCircle2 className="w-4 h-4 text-[#004080]" />}
                </button>
              </div>
            </div>

            {/* SOUND TOGGLE */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <span className="text-xs font-bold text-slate-700">Audio Touch Feedback</span>
              <button
                onClick={() => {
                  setSoundEnabled(!soundEnabled);
                  if (!soundEnabled) playBeep('click');
                }}
                className="p-1.5 rounded-xl border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-1.5 text-xs font-bold cursor-pointer"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
                <span>{soundEnabled ? 'Enabled' : 'Muted'}</span>
              </button>
            </div>

            <button
              onClick={() => setIsSettingsOpen(false)}
              className="w-full py-3 rounded-xl bg-[#004080] hover:bg-blue-900 text-white font-black text-sm shadow-md cursor-pointer transition-transform active:scale-98"
            >
              Done (Close Settings)
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
