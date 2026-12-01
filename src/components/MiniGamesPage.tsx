import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, ScrollText, X } from 'lucide-react';
import bgVideo from '../assets/images/public/Image Crop with Black Footer.mp4';
import facebookIcon from '../assets/images/facebook.png';
import tiktokIcon from '../assets/images/tiktok.png';
import youtubeIcon from '../assets/images/youtube.png';
import {
  CIAO_CARDS,
  CiaoCardData,
  formatTimeUntilUnlock,
  getCardUnlockTimestamp,
  isCardUnlocked,
} from './ciaoCardData';
import { FoldText } from './FoldText';
import { OPM_QUIZ_DATA } from './opmQuizData';
import confetti from 'canvas-confetti';
import { playCorrectSound, playIncorrectSound } from '../utils/quizAudio';
import './ciaoBox.css';

interface MiniGamesPageProps {
  isActivePage?: boolean;
  onGoToNext?: () => void;
  onGoToPrev?: () => void;
}

const getOrdinal = (n: number) => {
  const suffixes = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]);
};

const SOCIAL_MEDIA_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/musicmax.ph',
    icon: facebookIcon,
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@musicmaxph',
    icon: tiktokIcon,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@MusicMax-PH/shorts',
    icon: youtubeIcon,
  },
] as const;

const GAME_MECHANICS_GUIDELINES = [
  {
    number: 1,
    title: 'Question Coverage',
    description:
      'All questions will be related to Original Pilipino Music (OPM), featuring both solo artists and groups.',
  },
  {
    number: 2,
    title: 'Weekly Questions',
    description: 'A new set of questions will be released every week.',
  },
  {
    number: 3,
    title: 'Winner Selection',
    description:
      'Three winners will be selected each week, with no particular ranking or order.',
  },
  {
    number: 4,
    title: 'Prizes',
    description:
      'Each weekly winner will have the chance to receive a surprise digital voucher.',
  },
  {
    number: 5,
    title: 'Winner Notification',
    description:
      'Once the winners have been verified and confirmed, the administrator will contact them through the email address or contact number they provided.',
  },
] as const;

const TrophySparkleIcon: React.FC<{ className?: string }> = ({
  className = 'w-40 sm:w-44 h-auto overflow-visible select-none pointer-events-none drop-shadow-sm',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const cupId = `trophyCupGold-${uid}`;
  const rimId = `trophyRimHighlight-${uid}`;
  const handleId = `trophyHandleGradient-${uid}`;
  const baseTopId = `trophyPedestalTop-${uid}`;
  const baseBottomId = `trophyPedestalBottom-${uid}`;
  const rayPinkId = `shootingRayPink-${uid}`;
  const rayBlueId = `shootingRayBlue-${uid}`;

  return (
    <svg
      viewBox="0 0 200 112"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={cupId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd84d" />
          <stop offset="45%" stopColor="#ffb326" />
          <stop offset="100%" stopColor="#f58e07" />
        </linearGradient>
        <linearGradient id={rimId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff8cf" />
          <stop offset="100%" stopColor="#ffd242" />
        </linearGradient>
        <linearGradient id={handleId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffa71a" />
          <stop offset="100%" stopColor="#e07500" />
        </linearGradient>
        <linearGradient id={baseTopId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#aa5a24" />
          <stop offset="100%" stopColor="#874114" />
        </linearGradient>
        <linearGradient id={baseBottomId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#914717" />
          <stop offset="100%" stopColor="#6e330d" />
        </linearGradient>
        <linearGradient id={rayPinkId} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#f48fb1" stopOpacity="0" />
          <stop offset="100%" stopColor="#f48fb1" />
        </linearGradient>
        <linearGradient id={rayBlueId} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#90caf9" stopOpacity="0" />
          <stop offset="100%" stopColor="#90caf9" />
        </linearGradient>
      </defs>

      {/* Shooting Star Rays to top right */}
      <path d="M 125 44 L 148 14" stroke={`url(#${rayPinkId})`} strokeWidth="3" strokeLinecap="round" opacity="0.9" />
      <path d="M 134 72 L 168 45" stroke={`url(#${rayBlueId})`} strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />

      {/* Celebratory Pastel Sparkles (4-pointed stars) */}
      <path d="M 148 8 Q 148 14 154 14 Q 148 14 148 20 Q 148 14 142 14 Q 148 14 148 8 Z" fill="#f48fb1" />
      <path d="M 168 39 Q 168 45 174 45 Q 168 45 168 51 Q 168 45 162 45 Q 168 45 168 39 Z" fill="#90caf9" />
      <path d="M 46 26 Q 46 31 51 31 Q 46 31 46 36 Q 46 31 41 31 Q 46 31 46 26 Z" fill="#ffe082" />
      <path d="M 27 28 Q 27 31 30 31 Q 27 31 27 34 Q 27 31 24 31 Q 27 31 27 28 Z" fill="#b3e5fc" />
      <path d="M 46 64 Q 46 69 51 69 Q 46 69 46 74 Q 46 69 41 69 Q 46 69 46 64 Z" fill="#f48fb1" />
      <path d="M 36 86 Q 36 90 40 90 Q 36 90 36 94 Q 36 90 32 90 Q 36 90 36 86 Z" fill="#c8e6c9" />
      <path d="M 140 82 Q 140 85 143 85 Q 140 85 140 88 Q 140 85 137 85 Q 140 85 140 82 Z" fill="#c8e6c9" />
      <path d="M 172 73 Q 172 76 175 76 Q 172 76 172 79 Q 172 76 169 76 Q 172 76 172 73 Z" fill="#f48fb1" />
      <path d="M 87 96 Q 87 99 90 99 Q 87 99 87 102 Q 87 99 84 99 Q 87 99 87 96 Z" fill="#b3e5fc" />

      {/* Trophy Left & Right Handles */}
      <path d="M 68 32 C 42 32 42 62 70 62" stroke={`url(#${handleId})`} strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <path d="M 132 32 C 158 32 158 62 130 62" stroke={`url(#${handleId})`} strokeWidth="6.5" strokeLinecap="round" fill="none" />

      {/* Trophy Base Tiers */}
      <rect x="76" y="80" width="48" height="11" rx="2.5" fill={`url(#${baseBottomId})`} />
      <rect x="83" y="71" width="34" height="10" rx="2" fill={`url(#${baseTopId})`} />
      <rect x="88" y="74.5" width="24" height="3" rx="1.5" fill="#ba6f38" opacity="0.85" />

      {/* Trophy Stem */}
      <rect x="94" y="61" width="12" height="12" rx="2" fill="#e07d00" />
      <rect x="92" y="68" width="16" height="4" rx="2" fill="#ffb41f" />

      {/* Trophy Cup Body & Rim */}
      <path d="M 64 22 C 64 22 64 61 100 61 C 136 61 136 22 136 22 Z" fill={`url(#${cupId})`} />
      <ellipse cx="100" cy="22" rx="36" ry="6.5" fill={`url(#${rimId})`} />
      <ellipse cx="100" cy="22" rx="32" ry="4.5" fill="#f58c00" opacity="0.3" />

      {/* Cup Specular Highlight curve */}
      <path d="M 70 26 C 70 26 70 50 92 56 C 78 50 75 34 75 26 Z" fill="#fff" opacity="0.35" />

      {/* Embossed Center Star on the cup */}
      <path
        d="M 100 31 L 103.8 39 L 112 40 L 106 46 L 107.5 54.5 L 100 50.2 L 92.5 54.5 L 94 46 L 88 40 L 96.2 39 Z"
        fill="#fff8cc"
        stroke="#ffb41f"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const MiniGamesPage: React.FC<MiniGamesPageProps> = ({ isActivePage = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [sequencePhase, setSequencePhase] = useState<'idle' | 'centered' | 'top'>('idle');
  
  // Quiz Overlay States: 'closed' | 'zoomed' | 'scattered'
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [overlayStage, setOverlayStage] = useState<'closed' | 'zoomed' | 'scattered'>('closed');
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [userAnswers, setUserAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'TIMEOUT'>>({});
  const [reminderCardIndex, setReminderCardIndex] = useState<number | null>(null);

  // 5-Second Countdown Timer States
  const [timeLeft, setTimeLeft] = useState<number>(5);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const userAnswersRef = useRef<Record<number, 'A' | 'B' | 'C' | 'TIMEOUT'>>({});

  // Security & Copy Protection States
  const [securityAlertMsg, setSecurityAlertMsg] = useState<string | null>(null);

  // Mechanics & Guidelines Pop-Up State (shown after opening the box)
  const [showMechanicsModal, setShowMechanicsModal] = useState(false);

  // Weekly Card Lock / Auto-Unlock Clock & Modal States
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [lockedCardModal, setLockedCardModal] = useState<CiaoCardData | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const animTimerRef = useRef<NodeJS.Timeout | null>(null);
  const mechanicsTimerRef = useRef<NodeJS.Timeout | null>(null);
  const sequenceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const scatterTimerRef = useRef<NodeJS.Timeout | null>(null);
  const reminderTimerRef = useRef<NodeJS.Timeout | null>(null);
  const securityAlertTimerRef = useRef<NodeJS.Timeout | null>(null);
  const fireworksIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const flipTimersRef = useRef<NodeJS.Timeout[]>([]);

  // Fireworks & Confetti Celebration Animation
  const triggerFireworksCelebration = () => {
    if (fireworksIntervalRef.current) clearInterval(fireworksIntervalRef.current);

    const duration = 3200;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 35, spread: 360, ticks: 70, zIndex: 120 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    // Initial dual corner cannons
    confetti({
      particleCount: 65,
      spread: 75,
      angle: 60,
      origin: { x: 0.1, y: 0.8 },
      colors: ['#ffd700', '#ff6b00', '#ff1744', '#00e5ff', '#ffeb3b', '#e040fb'],
      zIndex: 120,
    });
    confetti({
      particleCount: 65,
      spread: 75,
      angle: 120,
      origin: { x: 0.9, y: 0.8 },
      colors: ['#ffd700', '#ff6b00', '#ff1744', '#00e5ff', '#ffeb3b', '#e040fb'],
      zIndex: 120,
    });

    fireworksIntervalRef.current = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        if (fireworksIntervalRef.current) clearInterval(fireworksIntervalRef.current);
        return;
      }

      const particleCount = Math.floor(35 * (timeLeft / duration)) + 15;

      // Realistic firework bursts from random positions
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.15, 0.45), y: randomInRange(0.15, 0.5) },
        colors: ['#ffd700', '#ff9100', '#ff3d00', '#00e676', '#e040fb', '#00b0ff'],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.55, 0.85), y: randomInRange(0.15, 0.5) },
        colors: ['#ffd700', '#ffab00', '#ff1744', '#76ff03', '#d500f9', '#18ffff'],
      });
    }, 320);
  };

  const triggerSecurityAlert = (msg: string) => {
    setSecurityAlertMsg(msg);
    if (securityAlertTimerRef.current) clearTimeout(securityAlertTimerRef.current);
    securityAlertTimerRef.current = setTimeout(() => {
      setSecurityAlertMsg(null);
    }, 2500);
  };

  // Security Effect: Block right-click, text selection, copy shortcuts, and PrintScreen
  useEffect(() => {
    if (overlayStage === 'closed') return;

    const isEditableField = (target: EventTarget | null) =>
      target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

    const handleContextMenu = (e: MouseEvent) => {
      if (isEditableField(e.target)) return;
      e.preventDefault();
      triggerSecurityAlert('🔒 Right-clicking is disabled to protect question content');
    };

    const handleCopy = (e: ClipboardEvent) => {
      if (isEditableField(e.target)) return;
      e.preventDefault();
      triggerSecurityAlert('🔒 Text copying is disabled for quiz security');
    };

    const handleCut = (e: ClipboardEvent) => {
      if (isEditableField(e.target)) return;
      e.preventDefault();
      triggerSecurityAlert('🔒 Content copying is disabled');
    };

    const handleSelectStart = (e: Event) => {
      if (isEditableField(e.target)) return;
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isEditableField(e.target)) return;

      // PrintScreen key
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        e.preventDefault();
        triggerSecurityAlert('🔒 PrintScreen shortcut blocked');
        return;
      }

      // Copy / Cut / Save / Print / View Source shortcuts (Ctrl/Cmd + C, X, S, P, U)
      if ((e.ctrlKey || e.metaKey) && ['c', 'C', 'x', 'X', 's', 'S', 'p', 'P', 'u', 'U'].includes(e.key)) {
        e.preventDefault();
        triggerSecurityAlert('🔒 Text copying shortcut blocked');
        return;
      }
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('copy', handleCopy);
    window.addEventListener('cut', handleCut);
    window.addEventListener('selectstart', handleSelectStart);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('copy', handleCopy);
      window.removeEventListener('cut', handleCut);
      window.removeEventListener('selectstart', handleSelectStart);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [overlayStage]);

  // Trigger opening title sequence only when page enters full view
  useEffect(() => {
    if (!containerRef.current) return;

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if ((entry.isIntersecting && entry.intersectionRatio >= 0.85) || (isActivePage && entry.intersectionRatio >= 0.6)) {
          setSequencePhase((prev) => {
            if (prev === 'idle') return 'centered';
            return prev;
          });
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: [0.6, 0.85, 0.95, 1.0],
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [isActivePage]);

  // Fallback for activePage prop
  useEffect(() => {
    if (isActivePage && sequencePhase === 'idle') {
      setSequencePhase('centered');
    }
  }, [isActivePage, sequencePhase]);

  // Transition from 'centered' (3.2s stayed with glitch) to 'top' (subtext & box reveal)
  useEffect(() => {
    if (sequencePhase === 'centered') {
      if (sequenceTimerRef.current) clearTimeout(sequenceTimerRef.current);
      sequenceTimerRef.current = setTimeout(() => {
        setSequencePhase('top');
      }, 3200);
    }
    return () => {
      if (sequenceTimerRef.current) clearTimeout(sequenceTimerRef.current);
    };
  }, [sequencePhase]);

  const toggleOpen = () => {
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    setIsAnimating(true);

    if (animTimerRef.current) {
      clearTimeout(animTimerRef.current);
    }
    if (mechanicsTimerRef.current) {
      clearTimeout(mechanicsTimerRef.current);
      mechanicsTimerRef.current = null;
    }

    if (nextOpen) {
      // Show the Mechanics & Guidelines card after the box lid and cards finish fanning out
      mechanicsTimerRef.current = setTimeout(() => {
        setShowMechanicsModal(true);
      }, 1450);
    } else {
      setShowMechanicsModal(false);
    }

    animTimerRef.current = setTimeout(() => {
      setIsAnimating(false);
    }, 2600);
  };

  useEffect(() => {
    return () => {
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
      if (mechanicsTimerRef.current) clearTimeout(mechanicsTimerRef.current);
      if (scatterTimerRef.current) clearTimeout(scatterTimerRef.current);
      if (reminderTimerRef.current) clearTimeout(reminderTimerRef.current);
      if (securityAlertTimerRef.current) clearTimeout(securityAlertTimerRef.current);
      if (fireworksIntervalRef.current) clearInterval(fireworksIntervalRef.current);
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
      flipTimersRef.current.forEach(clearTimeout);
    };
  }, []);

  // Automatically track current date/time so locked cards open the moment their scheduled date arrives
  useEffect(() => {
    const syncClock = () => setNowMs(Date.now());
    syncClock();

    const intervalMs = lockedCardModal ? 1000 : 15000;
    const interval = setInterval(syncClock, intervalMs);

    // Schedule exact wake-up timer if the next unlock timestamp is within 24 hours
    const upcomingUnlocks = CIAO_CARDS.map(getCardUnlockTimestamp).filter(
      (ts) => ts > Date.now()
    );
    const nextUnlockTs = upcomingUnlocks.length > 0 ? Math.min(...upcomingUnlocks) : null;
    const msUntilNext = nextUnlockTs !== null ? nextUnlockTs - Date.now() : null;
    const exactTimeout =
      msUntilNext !== null && msUntilNext > 0 && msUntilNext <= 86_400_000
        ? setTimeout(syncClock, msUntilNext + 50)
        : null;

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') syncClock();
    };
    window.addEventListener('focus', syncClock);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(interval);
      if (exactTimeout) clearTimeout(exactTimeout);
      window.removeEventListener('focus', syncClock);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [lockedCardModal, isActivePage]);

  // If the currently inspected locked card becomes unlocked automatically, dismiss the lock notice
  useEffect(() => {
    if (lockedCardModal && isCardUnlocked(lockedCardModal, nowMs)) {
      setLockedCardModal(null);
    }
  }, [lockedCardModal, nowMs]);

  const handleFlapClick = () => {
    if (!isOpen) {
      toggleOpen();
    }
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || e.pointerType === 'touch') {
      return;
    }
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.classList.add('live');
    card.style.setProperty('--ry', `${((x - 0.5) * 16).toFixed(1)}deg`);
    card.style.setProperty('--rx', `${((0.5 - y) * 16).toFixed(1)}deg`);
    card.style.setProperty('--sx', `${(x * 100).toFixed(0)}%`);
    card.style.setProperty('--sy', `${(y * 100).toFixed(0)}%`);
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.classList.remove('live');
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--sx', '50%');
    card.style.setProperty('--sy', '50%');
  };

  const showReminder = (cardIndex: number) => {
    setReminderCardIndex(cardIndex);
    if (reminderTimerRef.current) clearTimeout(reminderTimerRef.current);
    reminderTimerRef.current = setTimeout(() => {
      setReminderCardIndex(null);
    }, 2200);
  };

  // Congratulatory Reward Modal States
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [showTryAgainModal, setShowTryAgainModal] = useState(false);
  const [userFullName, setUserFullName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userContactNumber, setUserContactNumber] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [claimError, setClaimError] = useState('');
  const [isRewardClaimed, setIsRewardClaimed] = useState(false);
  const [isSubmittingClaim, setIsSubmittingClaim] = useState(false);

  // Selected Quiz Category Data
  const quizCategoryData = selectedCategory ? OPM_QUIZ_DATA[selectedCategory] : null;
  const activeCardInfo = selectedCategory
    ? CIAO_CARDS.find((c) => c.className.toLowerCase() === selectedCategory)
    : null;

  // Active question index: lowest index where card is flipped and user has not answered yet
  const activeQuestionIndex = overlayStage === 'scattered'
    ? [0, 1, 2, 3, 4].find((idx) => !!flippedCards[idx] && userAnswers[idx] === undefined) ?? null
    : null;

  // Keep userAnswersRef in sync with state for timeouts
  useEffect(() => {
    userAnswersRef.current = userAnswers;
  }, [userAnswers]);

  // Quiz completion handler
  const finalizeQuizResults = (answers: Record<number, 'A' | 'B' | 'C' | 'TIMEOUT'>) => {
    if (!quizCategoryData) return;
    const totalQuestions = quizCategoryData.questions.length;
    if (Object.keys(answers).length !== totalQuestions) return;

    const correctCount = quizCategoryData.questions.reduce((acc, q, idx) => {
      return answers[idx] === q.correctAnswer ? acc + 1 : acc;
    }, 0);

    // If user got all right answers (5/5)!
    if (correctCount === totalQuestions) {
      triggerFireworksCelebration();
      const rewardTimer = setTimeout(() => {
        setShowRewardModal(true);
        confetti({
          particleCount: 55,
          spread: 65,
          origin: { x: 0.5, y: 0.35 },
          colors: ['#ffd700', '#ff9100', '#ff3d00', '#00e676', '#e040fb', '#00b0ff'],
          zIndex: 130,
        });
      }, 1100);
      flipTimersRef.current.push(rewardTimer);
    } else {
      // User has at least 1 wrong or timed out answer: show Try Again Next Week appreciation popup!
      const tryAgainTimer = setTimeout(() => {
        setShowTryAgainModal(true);
      }, 1100);
      flipTimersRef.current.push(tryAgainTimer);
    }
  };

  // Timeout handler: triggered when 5-second countdown expires
  const handleQuestionTimeout = (questionIndex: number) => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }

    // Play incorrect buzzer sound
    playIncorrectSound();

    const currentAnswers = userAnswersRef.current;
    if (currentAnswers[questionIndex] !== undefined) return;

    const updatedAnswers: Record<number, 'A' | 'B' | 'C' | 'TIMEOUT'> = {
      ...currentAnswers,
      [questionIndex]: 'TIMEOUT',
    };
    userAnswersRef.current = updatedAnswers;
    setUserAnswers(updatedAnswers);

    // Auto-flip next card to show its question after timeout (1000ms delay to display Time's Up warning)
    const nextIdx = questionIndex + 1;
    if (nextIdx < 5) {
      const timer = setTimeout(() => {
        setFlippedCards((prev) => ({
          ...prev,
          [nextIdx]: true,
        }));
      }, 1000);
      flipTimersRef.current.push(timer);
    }

    finalizeQuizResults(updatedAnswers);
  };

  // 5-second countdown timer effect: active when current card is flipped and unanswered
  useEffect(() => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }

    if (activeQuestionIndex === null || overlayStage !== 'scattered') {
      setTimeLeft(5);
      return;
    }

    // Reset to 5 seconds for each active question
    setTimeLeft(5);

    countdownIntervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (countdownIntervalRef.current) {
            clearInterval(countdownIntervalRef.current);
            countdownIntervalRef.current = null;
          }
          handleQuestionTimeout(activeQuestionIndex);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }
    };
  }, [activeQuestionIndex, overlayStage]);

  // Card click handler: block locked cards until their scheduled date, otherwise launch quiz
  const handleCardClick = (card: CiaoCardData) => {
    if (mechanicsTimerRef.current) {
      clearTimeout(mechanicsTimerRef.current);
      mechanicsTimerRef.current = null;
    }
    setShowMechanicsModal(false);

    const currentNow = Date.now();
    setNowMs(currentNow);
    if (!isCardUnlocked(card, currentNow)) {
      setLockedCardModal(card);
      return;
    }

    const key = card.className.trim().toLowerCase();
    setSelectedCategory(key);
    setOverlayStage('zoomed');
    setUserAnswers({});
    userAnswersRef.current = {};
    setTimeLeft(5);
    setFlippedCards({});
    setReminderCardIndex(null);
    setShowRewardModal(false);
    setShowTryAgainModal(false);
    setIsRewardClaimed(false);
    setIsSubmittingClaim(false);
    setUserFullName('');
    setUserEmail('');
    setUserContactNumber('');
    setPrivacyConsent(false);
    setClaimError('');

    // Clear any pending timers
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    if (scatterTimerRef.current) clearTimeout(scatterTimerRef.current);
    if (reminderTimerRef.current) clearTimeout(reminderTimerRef.current);
    flipTimersRef.current.forEach(clearTimeout);
    flipTimersRef.current = [];

    // Exactly 1 second after center zoom: scatter into 5 cards in a straight line
    scatterTimerRef.current = setTimeout(() => {
      setOverlayStage('scattered');

      // Flip ONLY Card 1 (index 0) to show the back with question initially
      const timer = setTimeout(() => {
        setFlippedCards({ 0: true });
      }, 500);
      flipTimersRef.current.push(timer);
    }, 1000);
  };

  const closeQuizOverlay = () => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    if (scatterTimerRef.current) clearTimeout(scatterTimerRef.current);
    if (reminderTimerRef.current) clearTimeout(reminderTimerRef.current);
    if (fireworksIntervalRef.current) clearInterval(fireworksIntervalRef.current);
    flipTimersRef.current.forEach(clearTimeout);
    flipTimersRef.current = [];
    setTimeLeft(5);
    setOverlayStage('closed');
    setSelectedCategory(null);
    setFlippedCards({});
    setReminderCardIndex(null);
    setShowRewardModal(false);
    setShowTryAgainModal(false);
    setIsRewardClaimed(false);
    setIsSubmittingClaim(false);
    setUserFullName('');
    setUserEmail('');
    setUserContactNumber('');
    setPrivacyConsent(false);
    setClaimError('');
  };

  const toggleCardFlip = (cardIndex: number) => {
    // Cannot flip if previous card hasn't been answered yet
    if (cardIndex > 0 && userAnswers[cardIndex - 1] === undefined) {
      showReminder(cardIndex);
      return;
    }
    setFlippedCards((prev) => ({
      ...prev,
      [cardIndex]: !prev[cardIndex],
    }));
  };

  const handleSelectOption = (questionIndex: number, optionKey: 'A' | 'B' | 'C') => {
    // Stop the 5s countdown timer immediately upon selection
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }

    // Subtle audio feedback for correct and incorrect answers
    const currentQ = quizCategoryData?.questions[questionIndex];
    if (currentQ) {
      if (optionKey === currentQ.correctAnswer) {
        playCorrectSound();
      } else {
        playIncorrectSound();
      }
    }

    const updatedAnswers: Record<number, 'A' | 'B' | 'C' | 'TIMEOUT'> = {
      ...userAnswers,
      [questionIndex]: optionKey,
    };
    userAnswersRef.current = updatedAnswers;
    setUserAnswers(updatedAnswers);

    // Auto-flip next card to show its question after answering current card
    const nextIdx = questionIndex + 1;
    if (nextIdx < 5) {
      const timer = setTimeout(() => {
        setFlippedCards((prev) => ({
          ...prev,
          [nextIdx]: true,
        }));
      }, 700);
      flipTimersRef.current.push(timer);
    }

    finalizeQuizResults(updatedAnswers);
  };

  const handleClaimRewardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingClaim) return;

    const trimmedFullName = userFullName.trim();
    const trimmedEmail = userEmail.trim();
    const trimmedContactNumber = userContactNumber.trim();
    const contactDigits = trimmedContactNumber.replace(/\D/g, '');

    if (trimmedFullName.length < 2 || trimmedFullName.length > 120) {
      setClaimError('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setClaimError('Please enter a valid email address.');
      return;
    }

    if (
      !/^[\d\s+\-().]{7,24}$/.test(trimmedContactNumber) ||
      contactDigits.length < 7 ||
      contactDigits.length > 15
    ) {
      setClaimError('Please enter a valid contact number.');
      return;
    }

    if (!privacyConsent) {
      setClaimError(
        'Please agree to the Data Privacy Act of 2012 consent before submitting.'
      );
      return;
    }

    setClaimError('');
    setIsSubmittingClaim(true);

    try {
      const response = await fetch('/api/claim-reward', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: trimmedFullName,
          email: trimmedEmail,
          contactNumber: trimmedContactNumber,
          privacyConsent,
          categoryKey: activeCardInfo?.className ?? selectedCategory ?? 'easy',
          weekNumber: activeCardInfo?.weekNumber ?? 1,
          weekLabel: activeCardInfo?.weekLabel ?? 'Week 1',
          score: totalCorrect,
          totalQuestions: quizCategoryData?.questions.length ?? 5,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setClaimError(
          typeof data?.error === 'string' && data.error
            ? data.error
            : response.status === 404
              ? 'Reward endpoint (/api/claim-reward) was not found on this deployment.'
              : 'Unable to submit your claim right now. Please try again.'
        );
        return;
      }

      setUserFullName(trimmedFullName);
      setUserEmail(trimmedEmail);
      setUserContactNumber(trimmedContactNumber);
      setIsRewardClaimed(true);
      // Celebratory burst on claim confirmation
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { x: 0.5, y: 0.45 },
        colors: ['#ffd700', '#ffb400', '#ff6b00', '#00e5ff', '#ff1744'],
        zIndex: 150,
      });
    } catch {
      setClaimError('Network error while submitting your claim. Please try again.');
    } finally {
      setIsSubmittingClaim(false);
    }
  };

  const isCentered = sequencePhase === 'centered';
  const isTop = sequencePhase === 'top';
  const isVisible = isCentered || isTop;

  // Score count
  const totalCorrect = quizCategoryData
    ? quizCategoryData.questions.reduce((acc, q, idx) => {
        return userAnswers[idx] === q.correctAnswer ? acc + 1 : acc;
      }, 0)
    : 0;

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-full h-full min-h-[100dvh] overflow-hidden select-none bg-slate-950 font-sans flex flex-col items-center justify-center"
    >
      {/* Background Video Player */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 filter brightness-[0.85] contrast-110 pointer-events-none"
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Scrim / Glassmorphism overlay for visual depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80 pointer-events-none z-1" />

      {/* Embedded SVG filter & symbols */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <symbol id="smile" viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="9" fill="#ffd23c" stroke="#3a1606" strokeWidth="1.2" />
          <circle cx="7" cy="8.5" r="1.3" fill="#3a1606" />
          <circle cx="13" cy="8.5" r="1.3" fill="#3a1606" />
          <path d="M6 12 Q10 16.5 14 12" stroke="#3a1606" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        </symbol>
        <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="1.1" seed="9" result="t" />
          <feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 6.4" result="m" />
          <feComposite in="d" in2="m" operator="in" />
        </filter>
      </svg>

      {/* Interactive Container */}
      <div className="relative z-10 w-full min-h-[100dvh] flex flex-col items-center justify-center px-3 pt-20 pb-8 sm:p-6 sm:pt-22 space-y-2 sm:space-y-1">
        
        {/* Title Container: moves smoothly from centered position up to top */}
        <div
          className={`w-full max-w-4xl text-center px-2 sm:px-4 transition-all duration-1200 ease-[cubic-bezier(0.16,1,0.3,1)] transform ${
            isCentered
              ? 'translate-y-[8vh] sm:translate-y-[12vh] scale-100 sm:scale-105 my-auto'
              : isTop
              ? 'translate-y-0 scale-100 mt-1 sm:mt-2'
              : 'opacity-0 translate-y-[18vh]'
          }`}
        >
          {/* FoldText Title with Glitch Effect during centered phase */}
          <div className={`transition-opacity duration-700 ${isCentered ? 'glitch-text' : ''}`}>
            {isVisible && (
              <FoldText
                text="Are You Ready To Take Our OPM Quiz?"
                fontSize="clamp(1.65rem, 6.2vw, 3.75rem)"
                splitBy="char"
                foldStyle="paper"
                hinge="top"
                duration={0.8}
                stagger={0.025}
                trigger="mount"
                enabled={isVisible}
                className="font-black text-white uppercase tracking-tight text-center leading-tight drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)] max-w-full"
              />
            )}
          </div>

          <p
            className={`mt-2 text-xs sm:text-lg md:text-xl px-2 text-amber-100/90 font-medium drop-shadow-md transition-all duration-1000 ease-out ${
              isTop ? 'opacity-100 translate-y-0 delay-300' : 'opacity-0 -translate-y-2 pointer-events-none'
            }`}
          >
            READY FOR THE CHALLENGE? CLICK THE BOX NOW!
          </p>
        </div>

        {/* 3D Box Component: smooth hardware-accelerated reveal without DOM jumps */}
        <div
          className={`wrap transition-all duration-1200 ease-[cubic-bezier(0.16,1,0.3,1)] transform ${
            isTop
              ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto delay-200'
              : 'opacity-0 translate-y-10 scale-95 pointer-events-none'
          }`}
        >
          <div className={`stage ${isOpen ? 'open' : ''} ${isAnimating ? 'anim' : ''}`} id="stage">
            <div className="back"></div>
            
            <div className="lid">
              <div className="flap rflap" onClick={handleFlapClick}>
                <i className="ft"></i>
                <i className="st"></i>
              </div>
            </div>

            <div className="cards">
              {CIAO_CARDS.map((card, idx) => {
                const unlocked = isCardUnlocked(card, nowMs);
                return (
                  <div
                    key={idx}
                    className={`card ${card.className} ${unlocked ? '' : 'locked'}`}
                    style={{ '--ar': card.aspectRatio } as React.CSSProperties}
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={handleCardPointerLeave}
                    onClick={() => handleCardClick(card)}
                    aria-label={
                      unlocked
                        ? `${card.alt} (${card.weekLabel}) - Unlocked`
                        : `${card.alt} (${card.weekLabel}) - Locked until ${card.fullDateLabel}`
                    }
                  >
                    <img src={card.src} alt={card.alt} draggable={false} />
                    {!unlocked && (
                      <div className="card-lock-overlay" aria-hidden="true">
                        <div className="card-lock-badge">
                          <Lock strokeWidth={2.4} />
                        </div>
                        <div className="card-lock-date">
                          <small>Opens</small>
                          <strong>{card.shortDateLabel}</strong>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="front">
              <div className="tape"></div>
              <div className="ciao">OPM CARDS</div>
              <div className="up">
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 28V6M3 12l6-7 6 7M23 28V6M17 12l6-7 6 7" />
                </svg>
                <span>This side<br />up</span>
              </div>
              <div className="ship">
                <b>Ship to</b>
                <span>You</span>
                <i></i>
                <small>No. 0412 · Handle with care</small>
              </div>
              <button
                className="clasp"
                id="clasp"
                aria-label={isOpen ? 'Close the box' : 'Open the box'}
                aria-expanded={isOpen}
                onClick={toggleOpen}
              />
            </div>

            <div className="lid lf">
              <div className="flap fflap" onClick={handleFlapClick}>
                <i className="ft"></i>
                <i className="st"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Mechanics & Guidelines Trigger (available once the box is open) */}
        <div
          className={`mt-2 sm:mt-3 transition-all duration-500 ${
            isTop && isOpen
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={() => setShowMechanicsModal(true)}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/50 hover:bg-black/70 text-amber-200 hover:text-white border border-amber-400/40 backdrop-blur-md text-xs font-bold tracking-wide shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <svg className="w-3.5 h-3.5 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Mechanics &amp; Guidelines</span>
          </button>
        </div>
      </div>

      {/* QUIZ OVERLAY MODAL */}
      {overlayStage !== 'closed' && quizCategoryData && activeCardInfo && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between p-3 sm:p-6 bg-black/92 backdrop-blur-2xl transition-all duration-500 animate-fade-in overflow-y-auto protected-content select-none"
          onContextMenu={(e) => e.preventDefault()}
          onCopy={(e) => e.preventDefault()}
          onCut={(e) => e.preventDefault()}
        >
          {/* Security Alert Toast */}
          {securityAlertMsg && (
            <div className="fixed top-5 left-1/2 transform -translate-x-1/2 z-[60] pointer-events-none animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="px-5 py-2.5 rounded-full bg-red-950/95 border-2 border-red-500/80 shadow-[0_10px_30px_rgba(239,68,68,0.6)] flex items-center space-x-2">
                <span className="text-xs sm:text-sm font-black text-red-200 tracking-wide uppercase">
                  {securityAlertMsg}
                </span>
              </div>
            </div>
          )}

          {/* Header Bar */}
          <div className="w-full max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 z-20 pt-1 sm:pt-2 pb-2 border-b border-white/10">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <span className="px-2.5 sm:px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-black tracking-widest text-amber-300 bg-amber-500/20 border border-amber-500/40 uppercase shrink-0">
                {quizCategoryData.badge}
              </span>
              <h2 className="text-sm sm:text-xl font-black text-white uppercase tracking-tight truncate">
                {quizCategoryData.title}
              </h2>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 ml-auto">
              {overlayStage === 'scattered' && (
                <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
                  <span className="text-[11px] sm:text-sm font-extrabold text-amber-300 bg-black/60 px-2.5 sm:px-3 py-1 rounded-full border border-amber-500/30 whitespace-nowrap">
                    SCORE: {totalCorrect} / {quizCategoryData.questions.length}
                  </span>
                  {totalCorrect === quizCategoryData.questions.length && (
                    <button
                      onClick={() => {
                        setShowRewardModal(true);
                        triggerFireworksCelebration();
                      }}
                      className="text-[11px] sm:text-xs font-black text-slate-950 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 px-2.5 sm:px-3 py-1 rounded-full shadow-md animate-pulse uppercase tracking-wider cursor-pointer whitespace-nowrap"
                    >
                      CLAIM REWARD 🎁
                    </button>
                  )}
                  {totalCorrect < quizCategoryData.questions.length && Object.keys(userAnswers).length === quizCategoryData.questions.length && (
                    <button
                      onClick={() => setShowTryAgainModal(true)}
                      className="text-[11px] sm:text-xs font-black text-slate-950 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 px-2.5 sm:px-3 py-1 rounded-full shadow-md uppercase tracking-wider cursor-pointer whitespace-nowrap"
                    >
                      TRY AGAIN 💛
                    </button>
                  )}
                </div>
              )}
              <button
                onClick={closeQuizOverlay}
                className="p-1.5 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-all transform hover:scale-110 active:scale-95 border border-white/20 shadow-lg shrink-0"
                aria-label="Close Quiz Overlay"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* PHASE 1: ZOOMED TO CENTER (First 1.0 Second) */}
          {overlayStage === 'zoomed' && (
            <div className="my-auto flex flex-col items-center justify-center text-center p-4">
              <div className="relative w-52 sm:w-80 aspect-[640/800] rounded-2xl overflow-hidden shadow-[0_25px_70px_rgba(245,158,11,0.45)] border-2 border-amber-400/80 transform scale-105 sm:scale-110 transition-transform duration-700 animate-pulse">
                <img
                  src={activeCardInfo.src}
                  alt={activeCardInfo.alt}
                  className="w-full h-full object-cover transform scale-[1.10]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 flex flex-col items-center justify-end p-5">
                  <span className="text-xs font-black text-amber-300 uppercase tracking-widest bg-black/75 px-3 py-1 rounded-full border border-amber-400/50 shadow-md">
                    OPM Card Selected
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                  LOADING...
                </h3>
                <div className="w-44 h-1.5 bg-white/15 rounded-full overflow-hidden mx-auto mt-3">
                  <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500 animate-[pulse_0.75s_infinite] w-full" />
                </div>
              </div>
            </div>
          )}

          {/* PHASE 2: SCATTERED IN A STRAIGHT LINE WITH HORIZONTAL FLIP */}
          {overlayStage === 'scattered' && (
            <div className="my-auto w-full max-w-full flex flex-col items-center justify-center py-2 sm:py-4">
              
              <div className="text-center mb-2 sm:mb-3 px-2">
                <p className="text-[11px] sm:text-sm font-semibold text-amber-200/90 tracking-wider uppercase">
                  HERE IS YOUR 5 OPM QUESTIONS
                </p>
              </div>

              {/* Horizontal Straight Line of 5 Cards */}
              <div className="w-full overflow-x-auto snap-x snap-mandatory py-3 sm:py-4 px-3 sm:px-6 no-scrollbar scroll-smooth">
                <div className="flex flex-row items-center justify-start xl:justify-center gap-4 sm:gap-6 min-w-max mx-auto px-2 sm:px-4">
                  {quizCategoryData.questions.map((q, idx) => {
                    const isFlipped = !!flippedCards[idx];
                    const selectedAnswer = userAnswers[idx];
                    const isCorrect = selectedAnswer === q.correctAnswer;
                    const isUnlocked = idx === 0 || userAnswers[idx - 1] !== undefined;

                    return (
                      <div
                        key={q.id}
                        className="card-flip-container snap-center w-[calc(100vw-3rem)] max-w-[290px] sm:w-[295px] md:w-[310px] h-[420px] sm:h-[480px] md:h-[500px] flex-none transition-all duration-700 transform hover:-translate-y-1"
                        style={{
                          animation: `rise 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both`,
                          animationDelay: `${idx * 0.08}s`,
                        }}
                      >
                        <div className={`card-flip-inner shadow-2xl ${isFlipped ? 'flipped' : ''}`}>
                          
                          {/* FRONT FACE: Same clean UI as clicked card */}
                          <div
                            onClick={() => toggleCardFlip(idx)}
                            className="card-face card-face-front bg-slate-900 border-2 border-amber-500/50 cursor-pointer overflow-hidden group relative"
                          >
                            <img
                              src={activeCardInfo.src}
                              alt={`Card ${idx + 1}`}
                              className="w-full h-full object-cover transform scale-[1.10] transition-transform duration-500 group-hover:scale-[1.16]"
                            />
                            
                            {/* Card badge header */}
                            <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                              <span className="px-2.5 py-1 rounded-md text-[10px] font-black tracking-widest text-slate-950 bg-amber-400 uppercase shadow-md">
                                CARD {idx + 1}
                              </span>
                            </div>

                            {/* Bottom CTA to flip */}
                            <div className="absolute bottom-3 left-3 right-3 text-center z-10">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleCardFlip(idx);
                                }}
                                className="w-full py-2 px-3 rounded-xl text-xs font-extrabold uppercase text-slate-950 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 transition-all shadow-lg shadow-black/40 flex items-center justify-center space-x-1 cursor-pointer"
                              >
                                <span>Flip to Question</span>
                                <span>↺</span>
                              </button>
                            </div>

                            {/* Pill reminder floating centered on card matching reference screenshot */}
                            {reminderCardIndex === idx && (
                              <div
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setReminderCardIndex(null);
                                }}
                                className="absolute inset-0 z-30 flex items-center justify-center p-3 bg-black/40 backdrop-blur-[2px] transition-all duration-200 animate-in fade-in zoom-in-95 cursor-pointer"
                              >
                                <div className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-slate-950/95 border border-amber-500/80 shadow-[0_10px_25px_rgba(0,0,0,0.9)] flex items-center justify-center">
                                  <span className="text-[11px] sm:text-xs font-extrabold text-amber-400 uppercase tracking-wider text-center">
                                    ANSWER THE {getOrdinal(idx)} QUESTION FIRST
                                  </span>
                                </div>
                              </div>
                            )}

                            {/* Dark gradient vignette */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
                          </div>

                          {/* BACK FACE: Question & Options A, B, C */}
                          <div className="card-face card-face-back bg-white border-2 border-amber-500/80 shadow-[0_15px_40px_rgba(0,0,0,0.3)] flex flex-col justify-between p-4 sm:p-5 text-left overflow-y-auto">
                            
                            {/* Card Top Info */}
                            <div>
                              <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider border-b border-slate-200 pb-2 mb-3">
                                <span className="px-2.5 py-1 rounded-md text-[10px] font-black tracking-widest text-white bg-orange-500 uppercase shadow-md">
                                  CARD {idx + 1} OF 5
                                </span>

                                {/* 5s Timer or Status Badge */}
                                {selectedAnswer === 'TIMEOUT' ? (
                                  <span className="px-2.5 py-1 rounded-full text-[10px] font-black tracking-wider text-rose-700 bg-rose-100 border border-rose-300 flex items-center gap-1 shadow-sm">
                                    <span>⏰</span> TIME'S UP
                                  </span>
                                ) : selectedAnswer ? (
                                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-black tracking-wider flex items-center gap-1 shadow-sm ${
                                    isCorrect ? 'text-emerald-700 bg-emerald-100 border border-emerald-300' : 'text-rose-700 bg-rose-100 border border-rose-300'
                                  }`}>
                                    <span>{isCorrect ? '✓' : '✕'}</span> {isCorrect ? 'CORRECT' : 'INCORRECT'}
                                  </span>
                                ) : activeQuestionIndex === idx ? (
                                  <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black tracking-wider transition-all shadow-sm ${
                                    timeLeft <= 2
                                      ? 'bg-rose-500 text-white animate-pulse ring-2 ring-rose-400'
                                      : 'bg-amber-100 text-amber-900 border border-amber-300'
                                  }`}>
                                    <span className={timeLeft <= 2 ? 'animate-bounce' : ''}>⏱️</span>
                                    <span>{timeLeft}s</span>
                                  </div>
                                ) : (
                                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                    5s TIMER
                                  </span>
                                )}
                              </div>

                              <div className="mb-2">
                                <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug tracking-tight mt-1">
                                  {q.question}
                                </h4>
                              </div>

                              {/* Active Countdown Progress Bar */}
                              {activeQuestionIndex === idx && !selectedAnswer && (
                                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden my-2 border border-slate-200">
                                  <div
                                    className={`h-full rounded-full transition-all duration-1000 ease-linear ${
                                      timeLeft <= 2 ? 'bg-rose-500' : 'bg-gradient-to-r from-amber-400 to-orange-500'
                                    }`}
                                    style={{ width: `${(timeLeft / 5) * 100}%` }}
                                  />
                                </div>
                              )}

                              {/* Prominent TIME'S UP! Warning Banner */}
                              {selectedAnswer === 'TIMEOUT' && (
                                <div className="my-2 p-2.5 rounded-xl bg-gradient-to-r from-rose-50 via-rose-100/70 to-orange-50 border-2 border-rose-500 flex items-center gap-2.5 shadow-sm animate-in fade-in zoom-in-95">
                                  <div className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center font-black text-sm flex-none shadow-sm animate-bounce">
                                    ⏰
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs sm:text-sm font-black text-rose-600 uppercase tracking-wide leading-tight">
                                      TIME'S UP!
                                    </div>
                                    <div className="text-[10px] sm:text-[11px] font-semibold text-rose-800 leading-tight">
                                      5 seconds expired! Question marked incorrect.
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Options A, B, C Only */}
                            <div className="space-y-2 my-2">
                              {q.options.map((opt) => {
                                const isSelected = selectedAnswer === opt.key;
                                const isCorrectOption = q.correctAnswer === opt.key;

                                let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-amber-50 hover:border-amber-400 hover:text-slate-950';

                                if (selectedAnswer === 'TIMEOUT') {
                                  if (isCorrectOption) {
                                    btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold shadow-sm ring-1 ring-emerald-400';
                                  } else {
                                    btnStyle = 'bg-slate-100 border-slate-200 text-slate-400 opacity-60';
                                  }
                                } else if (selectedAnswer) {
                                  if (isCorrectOption) {
                                    btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold shadow-sm';
                                  } else if (isSelected && !isCorrectOption) {
                                    btnStyle = 'bg-rose-50 border-rose-400 text-rose-950 font-bold';
                                  } else {
                                    btnStyle = 'bg-slate-100 border-slate-200 text-slate-400 opacity-60';
                                  }
                                }

                                return (
                                  <button
                                    key={opt.key}
                                    onClick={() => handleSelectOption(idx, opt.key)}
                                    disabled={selectedAnswer !== undefined}
                                    className={`w-full flex items-center p-2.5 sm:p-3 rounded-xl border text-xs sm:text-sm text-left transition-all transform active:scale-[0.98] ${btnStyle}`}
                                  >
                                    <span className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center font-black mr-2 text-xs border flex-none ${
                                      selectedAnswer === 'TIMEOUT'
                                        ? isCorrectOption
                                          ? 'bg-emerald-600 text-white border-emerald-700'
                                          : 'bg-slate-300 text-slate-600 border-slate-400'
                                        : selectedAnswer && isCorrectOption
                                        ? 'bg-emerald-600 text-white border-emerald-700'
                                        : selectedAnswer && isSelected && !isCorrectOption
                                        ? 'bg-rose-600 text-white border-rose-700'
                                        : 'bg-amber-500 text-slate-950 border-amber-600'
                                    }`}>
                                      {opt.key}
                                    </span>
                                    <span className="flex-1 font-semibold leading-tight">{opt.text}</span>
                                    {selectedAnswer === 'TIMEOUT' && isCorrectOption && (
                                      <span className="text-emerald-600 text-xs font-bold ml-1">✓ Correct Answer</span>
                                    )}
                                    {selectedAnswer && selectedAnswer !== 'TIMEOUT' && isCorrectOption && (
                                      <span className="text-emerald-600 text-xs font-bold ml-1">✓</span>
                                    )}
                                    {selectedAnswer && selectedAnswer !== 'TIMEOUT' && isSelected && !isCorrectOption && (
                                      <span className="text-rose-600 text-xs font-bold ml-1">✕</span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Answer Note / Status */}
                            <div className="pt-2 border-t border-slate-200">
                              {selectedAnswer === 'TIMEOUT' ? (
                                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-300 text-[11px] sm:text-xs text-rose-950 leading-tight">
                                  <span className="font-extrabold text-rose-800 block mb-0.5">
                                    ⏰ Time Expired!
                                  </span>
                                  Correct answer was <strong className="font-bold text-rose-900">Option {q.correctAnswer}</strong>. {q.explanation}
                                </div>
                              ) : selectedAnswer ? (
                                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-[11px] sm:text-xs text-amber-950 leading-tight">
                                  <span className="font-extrabold text-amber-900 block mb-0.5">
                                    {isCorrect ? '✓ Correct!' : '✕ Note:'}
                                  </span>
                                  {q.explanation}
                                </div>
                              ) : (
                                <div className="text-center py-1 flex items-center justify-center gap-1.5 text-slate-500">
                                  <span className="text-[10px] uppercase font-bold tracking-widest flex items-center gap-1.5">
                                    {activeQuestionIndex === idx ? (
                                      <>
                                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                                        Answer within {timeLeft}s
                                      </>
                                    ) : (
                                      'Flip to answer question'
                                    )}
                                  </span>
                                </div>
                              )}
                            </div>

                          </div>

                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Bottom Bar Controls */}
          <div className="w-full max-w-7xl mx-auto flex items-center justify-center pt-2 pb-2 z-20">
            <button
              onClick={closeQuizOverlay}
              className="px-6 py-2 rounded-full text-xs sm:text-sm font-extrabold text-amber-200 bg-amber-950/70 border border-amber-500/40 hover:bg-amber-900/90 transition-all uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95"
            >
              Back to Box
            </button>
          </div>
        </div>
      )}

      {/* CONGRATULATORY REWARDS MODAL (When user gets 5/5 correct answers) */}
      {showRewardModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
          <div className="relative w-full max-w-[350px] sm:max-w-[390px] max-h-[92dvh] overflow-y-auto bg-white rounded-[28px] sm:rounded-[36px] shadow-[0_20px_60px_-10px_rgba(0,0,0,0.4)] p-5 sm:p-7 pt-5 pb-6 text-center border border-white/80 animate-in zoom-in-95 duration-250 my-auto select-text">
            
            {/* Close button */}
            <button
              onClick={() => setShowRewardModal(false)}
              className="absolute top-3.5 right-3.5 p-1.5 rounded-full text-slate-300 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer z-20"
              aria-label="Close modal"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {!isRewardClaimed ? (
              <div className="flex flex-col items-center">
                {/* Golden Trophy & Sparkles Illustration matching reference image */}
                <div className="w-full flex justify-center pt-1 pb-2">
                  <TrophySparkleIcon className="w-32 sm:w-36 h-auto overflow-visible select-none pointer-events-none drop-shadow-sm" />
                </div>

                {/* Celebration Heading */}
                <h3 className="text-2xl sm:text-[26px] font-black text-slate-800 tracking-tight mt-0.5 mb-1">
                  Outstanding!
                </h3>

                {/* Subtext description */}
                <p className="text-xs sm:text-[13px] text-slate-500 font-medium leading-relaxed max-w-[290px] mx-auto mb-3">
                  Enter your details for a chance to get rewarded! Follow our social media pages for weekly winner announcements.
                </p>

                {/* Social Media Icon Links */}
                <div className="flex items-center justify-center gap-3.5 mb-3.5">
                  {SOCIAL_MEDIA_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Music Max on ${social.name}`}
                      title={social.name}
                      className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center bg-slate-50 border border-slate-200/80 shadow-sm hover:scale-110 hover:shadow-md active:scale-95 transition-all"
                    >
                      <img
                        src={social.icon}
                        alt={social.name}
                        className="w-7 h-7 object-contain"
                      />
                    </a>
                  ))}
                </div>

                {/* Winner Details & Privacy Consent Form */}
                <form onSubmit={handleClaimRewardSubmit} className="w-full space-y-2.5 text-left">
                  <div>
                    <input
                      type="text"
                      value={userFullName}
                      onChange={(e) => {
                        setUserFullName(e.target.value);
                        if (claimError) setClaimError('');
                      }}
                      placeholder="Full Name"
                      autoComplete="name"
                      maxLength={120}
                      required
                      disabled={isSubmittingClaim}
                      aria-label="Full Name"
                      className="w-full px-4 py-2.5 rounded-full bg-slate-50 border border-slate-200 focus:border-amber-400 focus:bg-white text-slate-800 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all text-center font-medium shadow-inner disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      value={userEmail}
                      onChange={(e) => {
                        setUserEmail(e.target.value);
                        if (claimError) setClaimError('');
                      }}
                      placeholder="Email Address"
                      autoComplete="email"
                      required
                      disabled={isSubmittingClaim}
                      aria-label="Email Address"
                      className="w-full px-4 py-2.5 rounded-full bg-slate-50 border border-slate-200 focus:border-amber-400 focus:bg-white text-slate-800 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all text-center font-medium shadow-inner disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      value={userContactNumber}
                      onChange={(e) => {
                        setUserContactNumber(e.target.value);
                        if (claimError) setClaimError('');
                      }}
                      placeholder="Contact Number (e.g. 0917 123 4567)"
                      autoComplete="tel"
                      maxLength={24}
                      required
                      disabled={isSubmittingClaim}
                      aria-label="Contact Number"
                      className="w-full px-4 py-2.5 rounded-full bg-slate-50 border border-slate-200 focus:border-amber-400 focus:bg-white text-slate-800 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all text-center font-medium shadow-inner disabled:opacity-60"
                    />
                  </div>

                  {/* Data Privacy Act of 2012 (RA 10173) Consent Checkbox */}
                  <label
                    htmlFor="quiz-privacy-consent"
                    className="flex items-start gap-2.5 rounded-2xl bg-slate-50 border border-slate-200/90 px-3 py-2.5 cursor-pointer hover:border-amber-300 transition-colors"
                  >
                    <input
                      id="quiz-privacy-consent"
                      type="checkbox"
                      checked={privacyConsent}
                      onChange={(e) => {
                        setPrivacyConsent(e.target.checked);
                        if (claimError) setClaimError('');
                      }}
                      required
                      disabled={isSubmittingClaim}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-amber-500 focus:ring-amber-400 accent-[#ff6b00] shrink-0 cursor-pointer disabled:opacity-60"
                    />
                    <span className="text-[11px] leading-snug text-slate-600 font-medium">
                      I allow Music Max to collect and process my name, email address, and contact number for entry verification and winner notification in accordance with the{' '}
                      <strong className="text-slate-800 font-bold">Data Privacy Act of 2012 (RA 10173)</strong>.
                    </span>
                  </label>

                  {claimError && (
                    <p className="text-[11px] text-rose-500 font-bold text-center px-1">
                      {claimError}
                    </p>
                  )}

                  {/* Vibrant Orange Gradient Pill Button */}
                  <button
                    type="submit"
                    disabled={isSubmittingClaim}
                    className="w-full py-3 sm:py-3.5 px-6 rounded-full font-extrabold text-xs sm:text-sm tracking-wider text-white bg-gradient-to-b from-[#ffb400] to-[#ff6b00] hover:from-[#ffbe1a] hover:to-[#ff7711] shadow-[0_8px_20px_rgba(255,120,0,0.38)] transition-all transform active:scale-95 cursor-pointer uppercase disabled:opacity-70 disabled:cursor-not-allowed mt-1"
                  >
                    {isSubmittingClaim ? 'SUBMITTING...' : 'CLAIM REWARD'}
                  </button>
                </form>
              </div>
            ) : (
              /* Success State matching clean card design */
              <div className="flex flex-col items-center py-2">
                <div className="w-full flex justify-center pt-1 pb-2">
                  <TrophySparkleIcon className="w-36 sm:w-40 h-auto overflow-visible select-none pointer-events-none drop-shadow-sm" />
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight mt-1 mb-1">
                  Entry Submitted!
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed max-w-[290px] mx-auto mb-3">
                  Thank you, <strong className="text-slate-700">{userFullName}</strong>! We&apos;ve sent an entry confirmation to:
                  <span className="block font-bold text-amber-600 mt-1.5 mb-2 break-all bg-amber-50 py-1.5 px-3 rounded-xl border border-amber-200/80 text-xs">
                    {userEmail}
                    {userContactNumber && (
                      <span className="block text-[11px] text-slate-600 font-semibold mt-0.5">
                        {userContactNumber}
                      </span>
                    )}
                  </span>
                  Follow our social media pages for weekly winner announcements.
                </p>

                {/* Social Media Icon Links */}
                <div className="flex items-center justify-center gap-3.5 mb-4">
                  {SOCIAL_MEDIA_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Music Max on ${social.name}`}
                      title={social.name}
                      className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center bg-slate-50 border border-slate-200/80 shadow-sm hover:scale-110 hover:shadow-md active:scale-95 transition-all"
                    >
                      <img
                        src={social.icon}
                        alt={social.name}
                        className="w-7 h-7 object-contain"
                      />
                    </a>
                  ))}
                </div>

                <button
                  onClick={() => setShowRewardModal(false)}
                  className="w-full py-3 px-6 rounded-full font-extrabold text-xs sm:text-sm tracking-wider text-white bg-gradient-to-b from-[#ffb400] to-[#ff6b00] hover:from-[#ffbe1a] hover:to-[#ff7711] shadow-[0_8px_20px_rgba(255,120,0,0.35)] transition-all transform active:scale-95 cursor-pointer uppercase mt-1"
                >
                  CONTINUE
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TRY AGAIN NEXT WEEK APPRECIATION MODAL (When user has at least 1 wrong answer) */}
      {showTryAgainModal && quizCategoryData && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
          <div className="relative w-full max-w-[320px] sm:max-w-[340px] max-h-[92dvh] overflow-y-auto bg-white rounded-[28px] sm:rounded-[36px] shadow-[0_20px_60px_-10px_rgba(0,0,0,0.4)] p-5 sm:p-7 pt-5 pb-6 text-center border border-white/80 animate-in zoom-in-95 duration-250 my-auto">
            
            {/* Close button */}
            <button
              onClick={() => setShowTryAgainModal(false)}
              className="absolute top-3.5 right-3.5 p-1.5 rounded-full text-slate-300 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer z-20"
              aria-label="Close modal"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="flex flex-col items-center">
              {/* Cute Smiling Mascot & Heart Badge Illustration matching reference */}
              <div className="w-full flex justify-center pt-1 pb-1">
                <svg
                  viewBox="0 0 200 150"
                  className="w-36 sm:w-40 h-auto overflow-visible select-none pointer-events-none drop-shadow-sm"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="smileFaceGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ffe082" />
                      <stop offset="35%" stopColor="#ffd54f" />
                      <stop offset="100%" stopColor="#ffb300" />
                    </linearGradient>
                    <linearGradient id="smileHighlight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="smileHeartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ff5252" />
                      <stop offset="100%" stopColor="#ff1744" />
                    </linearGradient>
                    <radialGradient id="smileCheekGrad">
                      <stop offset="0%" stopColor="#ff8a80" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#ff8a80" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Celebratory Pastel Sparkles */}
                  <path d="M 154 22 Q 154 28 160 28 Q 154 28 154 34 Q 154 28 148 28 Q 154 28 154 22 Z" fill="#f48fb1" />
                  <path d="M 42 28 Q 42 33 47 33 Q 42 33 42 38 Q 42 33 37 33 Q 42 33 42 28 Z" fill="#ffe082" />
                  <path d="M 28 85 Q 28 89 32 89 Q 28 89 28 93 Q 28 89 24 89 Q 28 89 28 85 Z" fill="#80deea" />
                  <path d="M 172 74 Q 172 78 176 78 Q 172 78 172 82 Q 172 78 168 78 Q 172 78 172 74 Z" fill="#ffcc80" />
                  <path d="M 150 110 Q 150 113 153 113 Q 150 113 150 116 Q 150 113 147 113 Q 150 113 150 110 Z" fill="#f48fb1" />

                  {/* Soft Ground Shadow */}
                  <ellipse cx="100" cy="122" rx="42" ry="7.5" fill="#e2e8f0" opacity="0.65" />

                  {/* Smiley Main Head */}
                  <circle cx="100" cy="72" r="46" fill="url(#smileFaceGrad)" stroke="#ff9800" strokeWidth="2.5" />

                  {/* Top Specular Shine */}
                  <ellipse cx="100" cy="40" rx="30" ry="12" fill="url(#smileHighlight)" />

                  {/* Rosy Blush Cheeks */}
                  <circle cx="72" cy="79" r="11" fill="url(#smileCheekGrad)" />
                  <circle cx="128" cy="79" r="11" fill="url(#smileCheekGrad)" />

                  {/* Happy Curved Eyes */}
                  <path d="M 72 63 C 72 55.5 84 55.5 84 63" stroke="#374151" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <path d="M 116 63 C 116 55.5 128 55.5 128 63" stroke="#374151" strokeWidth="3.5" strokeLinecap="round" fill="none" />

                  {/* Cheerful Open Smile Mouth */}
                  <path d="M 80 75 Q 100 102 120 75" fill="#374151" />
                  {/* Pink Tongue inside mouth */}
                  <path d="M 89 85 Q 100 101 111 85 Q 100 89 89 85 Z" fill="#ff5252" />

                  {/* Floating Loving Heart badge on lower right */}
                  <g transform="translate(124, 76)">
                    <circle cx="16" cy="16" r="15" fill="#fff" filter="drop-shadow(0 3px 6px rgba(0,0,0,0.12))" />
                    <path d="M 16 23 C 16 23 8 18 8 13 C 8 10 10.5 8 13.5 8 C 15 8 16 9 16 9 C 16 9 17 8 18.5 8 C 21.5 8 24 10 24 13 C 24 18 16 23 16 23 Z" fill="url(#smileHeartGrad)" />
                  </g>
                </svg>
              </div>

              {/* Appreciation Heading */}
              <h3 className="text-2xl sm:text-[26px] font-black text-slate-800 tracking-tight mt-1 mb-1">
                Nice Effort!
              </h3>

              {/* Score pill */}
              <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/90 text-amber-900 text-[11px] font-black uppercase tracking-wider mb-2">
                <span>Score: {totalCorrect} / {quizCategoryData.questions.length}</span>
              </div>

              {/* Subtext Appreciation description */}
              <p className="text-xs sm:text-[13px] text-slate-500 font-medium leading-relaxed max-w-[250px] mx-auto mb-3.5">
                Thank you for playing this week's OPM Music Challenge! Don't worry—new questions and rewards will be ready for you next week.
              </p>

              {/* Social Media Icon Links */}
              <div className="flex items-center justify-center gap-3.5 mb-4">
                {SOCIAL_MEDIA_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Music Max on ${social.name}`}
                    title={social.name}
                    className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center bg-slate-50 border border-slate-200/80 shadow-sm hover:scale-110 hover:shadow-md active:scale-95 transition-all"
                  >
                    <img
                      src={social.icon}
                      alt={social.name}
                      className="w-7 h-7 object-contain"
                    />
                  </a>
                ))}
              </div>

              {/* Vibrant Orange Gradient Pill Button */}
              <button
                onClick={() => setShowTryAgainModal(false)}
                className="w-full py-3 sm:py-3.5 px-6 rounded-full font-extrabold text-xs sm:text-sm tracking-wider text-white bg-gradient-to-b from-[#ffb400] to-[#ff6b00] hover:from-[#ffbe1a] hover:to-[#ff7711] shadow-[0_8px_20px_rgba(255,120,0,0.38)] transition-all transform active:scale-95 cursor-pointer uppercase"
              >
                TRY AGAIN NEXT WEEK
              </button>
            </div>
          </div>
        </div>
      )}
      {/* MECHANICS & GUIDELINES POP-UP CARD (One-page modal matching Page 2 die-cut layout) */}
      <AnimatePresence>
        {showMechanicsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowMechanicsModal(false);
            }}
            className="fixed inset-0 z-[1001] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: -1.2 }}
              exit={{ opacity: 0, scale: 0.92, y: 16, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="mechanics-modal-title"
              className="relative w-full max-w-[calc(100vw-1.75rem)] sm:max-w-[540px] my-auto [filter:drop-shadow(0_28px_55px_rgba(0,0,0,0.85))]"
            >
              {/* Protruding Top-Left White-Bordered Icon Circle */}
              <div className="absolute -top-4 -left-2 sm:-top-6 sm:-left-5 z-30 w-[62px] h-[62px] sm:w-[80px] sm:h-[80px] rounded-full bg-white p-[6px] sm:p-[8px] flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#f47c4b] flex items-center justify-center">
                  <ScrollText className="w-6 h-6 sm:w-8 sm:h-8 text-[#2d0c04] stroke-[2.3]" aria-hidden="true" />
                </div>
              </div>

              {/* Outer Crisp White Die-Cut Frame */}
              <div className="relative bg-white rounded-[28px] sm:rounded-[32px] p-3 sm:p-4">
                <div className="relative">
                  {/* Inner Coral-Orange Card Surface */}
                  <div className="relative bg-[#f47c4b] rounded-[20px] sm:rounded-[22px] pt-5 sm:pt-6 pb-[74px] px-4 sm:px-6 text-[#2d0c04] overflow-hidden flex flex-col justify-between">
                    {/* Top Bar: Modal Eyebrow & Close Button */}
                    <div className="flex items-center justify-between gap-2 pl-12 sm:pl-14">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#2d0c04]/10 text-[#2d0c04] text-[10px] font-black uppercase tracking-wider">
                        <span>OPM Quiz Challenge</span>
                        <span>·</span>
                        <span>Official Rules</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => setShowMechanicsModal(false)}
                        className="w-7 h-7 rounded-full bg-[#2d0c04]/12 hover:bg-[#2d0c04]/22 text-[#2d0c04] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        aria-label="Close mechanics and guidelines modal"
                      >
                        <X className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    </div>

                    {/* Title & All 7 Guidelines on One Page */}
                    <div className="pt-2.5 pb-1 text-left">
                      <h3
                        id="mechanics-modal-title"
                        className="text-xl sm:text-[25px] font-black font-display tracking-tight text-[#2d0c04] leading-[1.12] mb-2.5"
                      >
                        Mechanics &amp; Guidelines
                      </h3>

                      <div className="rounded-2xl bg-[#2d0c04]/8 border border-[#2d0c04]/15 divide-y divide-[#2d0c04]/10 max-h-[55dvh] sm:max-h-none overflow-y-auto">
                        {GAME_MECHANICS_GUIDELINES.map((item) => (
                          <div
                            key={item.number}
                            className="flex items-start gap-2.5 px-3 py-2 text-[11.5px] sm:text-[12.5px] leading-snug"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#2d0c04] text-[#f47c4b] font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                              {item.number}
                            </span>
                            <p className="text-[#2d0c04]/95">
                              <span className="font-black text-[#2d0c04]">{item.title}:</span>{' '}
                              <span className="font-semibold">{item.description}</span>
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom-Left Dark CTA Pill */}
                    <button
                      type="button"
                      onClick={() => setShowMechanicsModal(false)}
                      className="absolute bottom-3.5 left-4 sm:left-6 z-20 inline-flex items-center gap-2 bg-[#18171c] hover:bg-[#25232b] text-white px-4 py-2 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
                    >
                      <span>Got It, Let&apos;s Play!</span>
                    </button>
                  </div>

                  {/* Bottom-Right White Cutout Notch with Outlined Checkmark */}
                  <div className="absolute -bottom-[2px] -right-[2px] z-20 w-[88px] h-[74px] pointer-events-none">
                    <svg
                      viewBox="0 0 88 74"
                      className="w-full h-full block"
                      aria-hidden="true"
                    >
                      <path
                        d="M 88 0 L 86 0 A 18 18 0 0 1 68 18 L 40 18 A 22 22 0 0 0 18 40 L 18 54 A 18 18 0 0 1 0 72 L 0 74 L 88 74 Z"
                        fill="#ffffff"
                      />
                    </svg>

                    <button
                      type="button"
                      onClick={() => setShowMechanicsModal(false)}
                      title="Acknowledge mechanics and guidelines"
                      aria-label="Acknowledge mechanics and guidelines"
                      className="pointer-events-auto absolute bottom-[6px] right-[6px] w-[58px] h-[44px] rounded-xl flex items-center justify-center hover:bg-orange-50 active:scale-95 transition-all cursor-pointer"
                    >
                      <svg
                        viewBox="0 0 28 22"
                        className="w-7 h-5.5"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 11.5L10 18.5L25 3.5"
                          stroke="#5c5350"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M3 11.5L10 18.5L25 3.5"
                          stroke="#ffffff"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LOCKED CARD NOTICE POP-UP (Shown when clicking a card before its scheduled release date) */}
      <AnimatePresence>
        {lockedCardModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLockedCardModal(null);
            }}
            className="fixed inset-0 z-[1001] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: -1.2 }}
              exit={{ opacity: 0, scale: 0.92, y: 16, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="locked-card-modal-title"
              className="relative w-full max-w-[calc(100vw-2rem)] sm:max-w-[440px] my-auto [filter:drop-shadow(0_28px_55px_rgba(0,0,0,0.85))]"
            >
              {/* Protruding Top-Left White-Bordered Lock Circle */}
              <div className="absolute -top-4 -left-2 sm:-top-6 sm:-left-5 z-30 w-[62px] h-[62px] sm:w-[80px] sm:h-[80px] rounded-full bg-white p-[6px] sm:p-[8px] flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#f47c4b] flex items-center justify-center">
                  <Lock className="w-6 h-6 sm:w-8 sm:h-8 text-[#2d0c04] stroke-[2.4]" aria-hidden="true" />
                </div>
              </div>

              {/* Outer Crisp White Die-Cut Frame */}
              <div className="relative bg-white rounded-[28px] sm:rounded-[32px] p-3 sm:p-4">
                <div className="relative">
                  {/* Inner Coral-Orange Card Surface */}
                  <div className="relative bg-[#f47c4b] rounded-[20px] sm:rounded-[22px] pt-5 sm:pt-6 pb-[74px] px-5 sm:px-6 text-[#2d0c04] overflow-hidden flex flex-col justify-between">
                    {/* Top Bar */}
                    <div className="flex items-center justify-between gap-2 pl-12 sm:pl-14">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#2d0c04]/10 text-[#2d0c04] text-[10px] font-black uppercase tracking-wider">
                        <span>{lockedCardModal.weekLabel}</span>
                        <span>·</span>
                        <span>Locked</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => setLockedCardModal(null)}
                        className="w-7 h-7 rounded-full bg-[#2d0c04]/12 hover:bg-[#2d0c04]/22 text-[#2d0c04] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        aria-label="Close locked card notice"
                      >
                        <X className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    </div>

                    {/* Locked Card Schedule Details */}
                    <div className="py-5 text-left flex flex-col gap-3">
                      <h3
                        id="locked-card-modal-title"
                        className="text-xl sm:text-[26px] font-black font-display tracking-tight text-[#2d0c04] leading-[1.12]"
                      >
                        {lockedCardModal.weekLabel} Locked
                      </h3>

                      <p className="text-[13px] sm:text-sm font-semibold text-[#2d0c04]/90 leading-relaxed">
                        This weekly OPM quiz challenge is currently locked and will automatically open on its scheduled release date.
                      </p>

                      <div className="rounded-xl bg-[#2d0c04]/8 border border-[#2d0c04]/15 overflow-hidden divide-y divide-[#2d0c04]/10">
                        <div className="flex items-center justify-between gap-2 px-3.5 py-2 text-xs">
                          <span className="font-semibold text-[#2d0c04]/80">Release Date</span>
                          <span className="font-black text-[#2d0c04] px-2 py-0.5 rounded bg-white/45">
                            {lockedCardModal.fullDateLabel}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 px-3.5 py-2 text-xs">
                          <span className="font-semibold text-[#2d0c04]/80">Opens Automatically In</span>
                          <span className="font-black text-[#2d0c04] tabular-nums">
                            {formatTimeUntilUnlock(
                              getCardUnlockTimestamp(lockedCardModal),
                              nowMs
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom-Left Dark CTA Pill */}
                    <button
                      type="button"
                      onClick={() => setLockedCardModal(null)}
                      className="absolute bottom-3.5 left-5 sm:left-6 z-20 inline-flex items-center gap-2 bg-[#18171c] hover:bg-[#25232b] text-white px-4 py-2 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
                    >
                      <span>Back to Box</span>
                    </button>
                  </div>

                  {/* Bottom-Right White Cutout Notch with Outlined Checkmark */}
                  <div className="absolute -bottom-[2px] -right-[2px] z-20 w-[88px] h-[74px] pointer-events-none">
                    <svg
                      viewBox="0 0 88 74"
                      className="w-full h-full block"
                      aria-hidden="true"
                    >
                      <path
                        d="M 88 0 L 86 0 A 18 18 0 0 1 68 18 L 40 18 A 22 22 0 0 0 18 40 L 18 54 A 18 18 0 0 1 0 72 L 0 74 L 88 74 Z"
                        fill="#ffffff"
                      />
                    </svg>

                    <button
                      type="button"
                      onClick={() => setLockedCardModal(null)}
                      title="Back to box"
                      aria-label="Back to box"
                      className="pointer-events-auto absolute bottom-[6px] right-[6px] w-[58px] h-[44px] rounded-xl flex items-center justify-center hover:bg-orange-50 active:scale-95 transition-all cursor-pointer"
                    >
                      <svg
                        viewBox="0 0 28 22"
                        className="w-7 h-5.5"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 11.5L10 18.5L25 3.5"
                          stroke="#5c5350"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M3 11.5L10 18.5L25 3.5"
                          stroke="#ffffff"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MiniGamesPage;
