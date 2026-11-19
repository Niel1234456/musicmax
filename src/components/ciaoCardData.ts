import card1Img from '../assets/images/public/1.png';
import card2Img from '../assets/images/public/2.png';
import card3Img from '../assets/images/public/3.png';
import card4Img from '../assets/images/public/4.png';

export interface CiaoCardData {
  className: string;
  aspectRatio: string;
  src: string;
  alt: string;
  weekNumber: number;
  weekLabel: string;
  shortDateLabel: string;
  fullDateLabel: string;
  unlockDate: {
    year: number;
    month: number; // 1-indexed (11 = November, 12 = December)
    day: number;
  };
  forceUnlocked?: boolean;
}

export const CIAO_CARDS: CiaoCardData[] = [
  {
    className: 'easy',
    aspectRatio: '640 / 785',
    src: card1Img,
    alt: 'Week 1',
    weekNumber: 1,
    weekLabel: 'Week 1',
    shortDateLabel: 'Nov 23',
    fullDateLabel: 'November 23, 2026',
    unlockDate: { year: 2026, month: 11, day: 23 },
    forceUnlocked: true,
  },
  {
    className: 'normal',
    aspectRatio: '640 / 785',
    src: card2Img,
    alt: 'Week 2',
    weekNumber: 2,
    weekLabel: 'Week 2',
    shortDateLabel: 'Nov 30',
    fullDateLabel: 'November 30, 2026',
    unlockDate: { year: 2026, month: 11, day: 30 },
  },
  {
    className: 'medium',
    aspectRatio: '640 / 785',
    src: card3Img,
    alt: 'Week 3',
    weekNumber: 3,
    weekLabel: 'Week 3',
    shortDateLabel: 'Dec 7',
    fullDateLabel: 'December 7, 2026',
    unlockDate: { year: 2026, month: 12, day: 7 },
  },
  {
    className: 'hard',
    aspectRatio: '640 / 785',
    src: card4Img,
    alt: 'Week 4',
    weekNumber: 4,
    weekLabel: 'Week 4',
    shortDateLabel: 'Dec 13',
    fullDateLabel: 'December 13, 2026',
    unlockDate: { year: 2026, month: 12, day: 13 },
  },
];

export const getCardUnlockTimestamp = (card: CiaoCardData): number => {
  const { year, month, day } = card.unlockDate;
  return new Date(year, month - 1, day, 0, 0, 0, 0).getTime();
};

export const isCardUnlocked = (
  card: CiaoCardData,
  nowMs: number = Date.now()
): boolean => {
  if (card.forceUnlocked) return true;
  return nowMs >= getCardUnlockTimestamp(card);
};

export const formatTimeUntilUnlock = (
  unlockMs: number,
  nowMs: number = Date.now()
): string => {
  const diff = Math.max(0, unlockMs - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`;
  }
  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }
  return `${minutes}m ${seconds}s`;
};
