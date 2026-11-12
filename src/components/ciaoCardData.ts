import card1Img from '../assets/images/public/1.png';
import card2Img from '../assets/images/public/2.png';
import card3Img from '../assets/images/public/3.png';
import card4Img from '../assets/images/public/4.png';

export interface CiaoCardData {
  className: string;
  aspectRatio: string;
  src: string;
  alt: string;
}

export const CIAO_CARDS: CiaoCardData[] = [
  {
    className: 'easy',
    aspectRatio: '640 / 785',
    src: card1Img,
    alt: 'Easy Tier',
  },
  {
    className: 'normal',
    aspectRatio: '640 / 785',
    src: card2Img,
    alt: 'Normal Tier',
  },
  {
    className: 'medium',
    aspectRatio: '640 / 785',
    src: card3Img,
    alt: 'Medium Tier',
  },
  {
    className: 'hard',
    aspectRatio: '640 / 785',
    src: card4Img,
    alt: 'Hard Tier',
  },
];
