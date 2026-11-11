import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Award, CheckCircle2, XCircle, ArrowRight, Flame } from 'lucide-react';
import bgVideo from '../assets/images/public/Image Crop with Black Footer.mp4';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index 0-3
  explanation: string;
}

interface DifficultyData {
  id: 'easy' | 'medium' | 'hard';
  name: string;
  label: string;
  description: string;
  color: string;
  badgeBg: string;
  borderGlow: string;
  questions: Question[];
}

const QUIZ_DATA: Record<'easy' | 'medium' | 'hard', DifficultyData> = {
  easy: {
    id: 'easy',
    name: 'EASY',
    label: 'OPM Classics & Pop Hits',
    description: 'Perfect for casual listeners! Test your knowledge on chart-topping hits and popular bands.',
    color: 'from-emerald-500 to-teal-400',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    borderGlow: 'hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.3)]',
    questions: [
      {
        id: 1,
        question: 'Which iconic 90s OPM band released the legendary hit "Ang Huling El Bimbo"?',
        options: ['Parokya ni Edgar', 'Eraserheads', 'Rivermaya', 'Sponge Cola'],
        correctAnswer: 1,
        explanation: '"Ang Huling El Bimbo" was released by Eraserheads in 1995 on their landmark album Cutterpillow.'
      },
      {
        id: 2,
        question: 'What is the official fandom name of the P-Pop kings SB19?',
        options: ['A\'TIN', 'Bloom', 'Army', 'Blink'],
        correctAnswer: 0,
        explanation: 'SB19 fans are known as A\'TIN, signifying that "19" won\'t exist without "18" (A\'TIN).'
      },
      {
        id: 3,
        question: 'Which 2024 viral summer anthem was released by the P-Pop group BINI?',
        options: ['Pantropiko', 'Tala', 'Raining in Manila', 'Pasilyo'],
        correctAnswer: 0,
        explanation: '"Pantropiko" became a massive viral summer hit for BINI across Asia and worldwide.'
      },
      {
        id: 4,
        question: '"Raining in Manila" is a viral hit track by which Filipino indie band?',
        options: ['Lola Amour', 'Ben&Ben', 'SunKissed Lola', 'Dilaw'],
        correctAnswer: 0,
        explanation: 'Lola Amour released "Raining in Manila" in 2023, capturing nationwide praise.'
      },
      {
        id: 5,
        question: 'Which indie folk-pop band composed the beloved wedding anthem "Pasilyo"?',
        options: ['SunKissed Lola', 'Cup of Joe', 'Munimuni', 'Over October'],
        correctAnswer: 0,
        explanation: '"Pasilyo" was released by Olongapo-based band SunKissed Lola in 2022.'
      }
    ]
  },
  medium: {
    id: 'medium',
    name: 'MEDIUM',
    label: 'Indie Beats & Album Lore',
    description: 'For true OPM fans! Deep dive into indie favorites, album release lore, and songwriting.',
    color: 'from-amber-500 to-orange-400',
    badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    borderGlow: 'hover:border-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.3)]',
    questions: [
      {
        id: 1,
        question: 'Which indie band pioneered "Maka-buhay" soul music with tracks like "Sa Hindi Pag-Alala"?',
        options: ['Munimuni', 'Autotelic', 'Sud', 'Ransom Collective'],
        correctAnswer: 0,
        explanation: 'Munimuni coined the genre term "Maka-buhay" music for their melancholic folk songs.'
      },
      {
        id: 2,
        question: 'In what year was Eraserheads\' highest-selling album "Cutterpillow" officially released?',
        options: ['1993', '1995', '1997', '1999'],
        correctAnswer: 1,
        explanation: 'Cutterpillow was released in 1995 and remains one of the highest-selling OPM albums of all time.'
      },
      {
        id: 3,
        question: 'Maki\'s breakout emotional track "Dilaw" symbolizes what feeling in its lyrics?',
        options: ['Warmth & safe love', 'Deep jealousy', 'Heartbreak grief', 'Nostalgic anger'],
        correctAnswer: 0,
        explanation: '"Dilaw" uses the color yellow to represent someone who brings warmth, safety, and joy to your life.'
      },
      {
        id: 4,
        question: 'Which OPM anthem by Freddie Aguilar has been translated into over 20 international languages?',
        options: ['Anak', 'Magdalena', 'Ipagpatawad Mo', 'Bayan Ko'],
        correctAnswer: 0,
        explanation: '"Anak" (1978) achieved global acclaim and was recorded in over 20 languages worldwide.'
      },
      {
        id: 5,
        question: 'Before launching his solo career, Bamboo Mañalac was the frontman for which iconic 90s band?',
        options: ['Rivermaya', 'Wolfgang', 'Siakol', 'Razorback'],
        correctAnswer: 0,
        explanation: 'Bamboo Mañalac served as lead vocalist for Rivermaya from 1994 until 1998.'
      }
    ]
  },
  hard: {
    id: 'hard',
    name: 'HARD',
    label: 'OPM History & Deep Cuts',
    description: 'The ultimate test! Master 70s Manila Sound, regional rock classics, and underground vinyl history.',
    color: 'from-rose-500 to-red-400',
    badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    borderGlow: 'hover:border-rose-400 hover:shadow-[0_0_25px_rgba(244,63,94,0.3)]',
    questions: [
      {
        id: 1,
        question: 'Which legendary 1970s band popularized the "Manila Sound" with the timeless track "Manila"?',
        options: ['Hotdog', 'VST & Company', 'Boyfriends', 'Cinderella'],
        correctAnswer: 0,
        explanation: 'Hotdog (formed by Dennis & Rene Garcia) pioneered the Manila Sound fusion in 1974.'
      },
      {
        id: 2,
        question: 'Which Cebuano Bisrock pioneer band became famous for the anthem "Alumnos"?',
        options: ['Missing Filemon', 'Junior Kilat', 'Franco', 'Phobos'],
        correctAnswer: 0,
        explanation: 'Missing Filemon is celebrated as a major catalyst of the Visayan Bisrock revolution.'
      },
      {
        id: 3,
        question: 'The famous protest song "Tatsulok", covered by Bamboo, was originally composed by which 80s folk group?',
        options: ['Buklod', 'Asin', 'Banyuhay', 'Patatag'],
        correctAnswer: 0,
        explanation: '"Tatsulok" was written by Rom Dongeto and recorded by the activist folk group Buklod in 1991.'
      },
      {
        id: 4,
        question: 'In what legendary Quezon City venue did early 90s alternative bands like Eraserheads first gig?',
        options: ['Club Dredd', 'Mayric\'s', '70s Bistro', 'Freedom Bar'],
        correctAnswer: 0,
        explanation: 'Club Dredd in QC was the incubator for 90s OPM alternative rock legends.'
      },
      {
        id: 5,
        question: 'Which 1970s rock group recorded the groundbreaking Pinoy Rock album "Himig Natin"?',
        options: ['Juan de la Cruz Band', 'Sampaguita', 'Maria Kafra', 'Klingons'],
        correctAnswer: 0,
        explanation: 'Juan de la Cruz Band (featuring Joey "Pepe" Smith) released "Himig Natin" in 1973, birthing Pinoy Rock.'
      }
    ]
  }
};

interface MiniGamesPageProps {
  isActivePage: boolean;
  onGoToNext?: () => void;
  onGoToPrev?: () => void;
}

export const MiniGamesPage: React.FC<MiniGamesPageProps> = ({
  isActivePage,
  onGoToNext,
  onGoToPrev,
}) => {
  // Phase state: 'intro' -> 'categories' -> 'playing' -> 'results'
  const [phase, setPhase] = useState<'intro' | 'categories' | 'playing' | 'results'>('intro');
  const [showTitleText, setShowTitleText] = useState(false);
  const [showSubText, setShowSubText] = useState(false);
  const [showCategoryButtons, setShowCategoryButtons] = useState(false);

  // Selected Quiz game state
  const [selectedDifficulty, setSelectedDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);

  const videoRef = useRef<HTMLVideoElement>(null);
  const hasPlayedVideoRef = useRef(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Trigger smooth staggered entrance transition when active page is shown
  useEffect(() => {
    if (isActivePage) {
      setPhase('intro');
      setShowTitleText(false);
      setShowSubText(false);
      setShowCategoryButtons(false);

      // Ensure video plays strictly once upon initial page entry
      if (videoRef.current && !hasPlayedVideoRef.current) {
        hasPlayedVideoRef.current = true;
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }

      // Step 1: Reveal Title text after 300ms
      const titleTimer = setTimeout(() => {
        setShowTitleText(true);
      }, 300);

      // Step 2: Reveal Sub text after 1000ms
      const subTimer = setTimeout(() => {
        setShowSubText(true);
      }, 1000);

      // Step 3: Automatically transition to Category selection buttons after 2500ms
      const categoryTimer = setTimeout(() => {
        setShowCategoryButtons(true);
        setPhase('categories');
      }, 2600);

      return () => {
        clearTimeout(titleTimer);
        clearTimeout(subTimer);
        clearTimeout(categoryTimer);
      };
    }
  }, [isActivePage]);

  // Quiz timer count down when playing
  useEffect(() => {
    if (phase === 'playing' && !isAnswered && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (phase === 'playing' && !isAnswered && timeLeft === 0) {
      // Time expired for current question
      handleOptionSelect(-1);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [phase, isAnswered, timeLeft]);

  // Start Quiz with chosen category
  const handleSelectCategory = (difficulty: 'easy' | 'medium' | 'hard') => {
    setSelectedDifficulty(difficulty);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setStreak(0);
    setTimeLeft(15);
    setPhase('playing');
  };

  // Handle Option Click
  const handleOptionSelect = (optionIdx: number) => {
    if (isAnswered) return;

    if (timerRef.current) clearTimeout(timerRef.current);

    setSelectedOption(optionIdx);
    setIsAnswered(true);

    const currentQ = QUIZ_DATA[selectedDifficulty].questions[currentQuestionIndex];
    const isCorrect = optionIdx === currentQ.correctAnswer;

    if (isCorrect) {
      const timeBonus = Math.floor(timeLeft * 10);
      const streakBonus = streak * 20;
      setScore((prev) => prev + 100 + timeBonus + streakBonus);
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }

    // Auto proceed to next question after 1.8s
    setTimeout(() => {
      if (currentQuestionIndex + 1 < QUIZ_DATA[selectedDifficulty].questions.length) {
        setCurrentQuestionIndex((prev) => prev + 1);
        setSelectedOption(null);
        setIsAnswered(false);
        setTimeLeft(15);
      } else {
        setPhase('results');
      }
    }, 1800);
  };

  // Replay transition or back to category selection
  const handleBackToCategories = () => {
    setPhase('categories');
    setShowCategoryButtons(true);
  };

  const currentQuestions = QUIZ_DATA[selectedDifficulty].questions;
  const currentQ = currentQuestions[currentQuestionIndex] || currentQuestions[0];

  return (
    <div className="relative w-full h-full min-h-screen overflow-hidden flex flex-col items-center justify-between px-4 sm:px-8 py-6 select-none bg-slate-950 text-white font-sans">
      {/* Background Video Player (Plays once upon entering, non-looping) */}
      <video
        ref={videoRef}
        muted
        playsInline
        onEnded={() => {
          if (videoRef.current) {
            videoRef.current.pause();
          }
        }}
        className="absolute inset-0 w-full h-full object-cover z-0 filter brightness-[0.7] contrast-[1.1]"
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Scrim overlay for crisp visual contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90 pointer-events-none z-1" />

      {/* Main Interactive Screen Content */}
      <div className="relative z-10 w-full max-w-4xl my-auto flex flex-col items-center justify-center text-center py-4">
        {/* PHASE 1 & 2: Intro & Category Selection */}
        {(phase === 'intro' || phase === 'categories') && (
          <div className="w-full flex flex-col items-center gap-6 sm:gap-8">
            {/* Title & Subtext Container with Smooth Transition Animations */}
            <div className="flex flex-col items-center gap-3 max-w-2xl px-2">
              <div
                className={`transition-all duration-1000 transform ${
                  showTitleText ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'
                }`}
              >
                <span className="inline-block px-3 py-1 mb-2 rounded-full text-xs font-black tracking-widest uppercase bg-orange-500/20 border border-orange-500/40 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                  INTERACTIVE TRIVIA ARENA
                </span>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white leading-tight uppercase drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                  TEST YOUR OPM KNOWLEDGE
                </h1>
              </div>

              <div
                className={`transition-all duration-1000 delay-300 transform ${
                  showSubText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed drop-shadow-md max-w-xl mx-auto">
                  From 90s garage anthems to viral P-Pop chart-toppers and underground indie beats. Choose your category and prove your OPM status!
                </p>
              </div>
            </div>

            {/* Category Buttons Reveal Transition */}
            <div
              className={`w-full max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 px-2 transition-all duration-700 ${
                showCategoryButtons ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95 pointer-events-none'
              }`}
            >
              {(['easy', 'medium', 'hard'] as const).map((diffKey) => {
                const diff = QUIZ_DATA[diffKey];
                return (
                  <button
                    key={diff.id}
                    onClick={() => handleSelectCategory(diff.id)}
                    className={`group relative p-6 rounded-3xl bg-neutral-950/80 backdrop-blur-xl border border-white/15 flex flex-col items-center text-center gap-4 transition-all duration-300 hover:scale-[1.04] active:scale-95 cursor-pointer shadow-xl ${diff.borderGlow}`}
                  >
                    {/* Badge */}
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border ${diff.badgeBg}`}>
                      {diff.name}
                    </span>

                    <div className="flex flex-col items-center gap-1">
                      <h3 className="text-lg font-extrabold text-white group-hover:text-orange-400 transition-colors font-display">
                        {diff.label}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed font-normal">
                        {diff.description}
                      </p>
                    </div>

                    <div className="mt-auto pt-2 flex items-center gap-2 text-xs font-bold text-orange-400 group-hover:translate-x-1 transition-transform">
                      <span>Start Quiz</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* PHASE 3: Active Quiz Gameplay */}
        {phase === 'playing' && (
          <div className="w-full max-w-2xl bg-neutral-950/85 backdrop-blur-2xl border border-orange-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col gap-6 animate-in fade-in duration-300">
            {/* Quiz Progress & Timer Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider border ${QUIZ_DATA[selectedDifficulty].badgeBg}`}>
                  {selectedDifficulty.toUpperCase()}
                </span>
                <span className="text-xs font-bold text-slate-400">
                  Question {currentQuestionIndex + 1} of {currentQuestions.length}
                </span>
              </div>

              {/* Score & Streak */}
              <div className="flex items-center gap-4">
                {streak > 1 && (
                  <div className="flex items-center gap-1 text-xs font-black text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/30">
                    <Flame className="w-3.5 h-3.5 fill-amber-400 animate-bounce" />
                    <span>{streak}x Streak</span>
                  </div>
                )}
                <div className="text-sm font-black text-orange-400 font-mono tracking-wider">
                  {score} PTS
                </div>
              </div>
            </div>

            {/* Timer Progress Bar */}
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-500 to-amber-400 h-full transition-all duration-1000 ease-linear rounded-full"
                style={{ width: `${(timeLeft / 15) * 100}%` }}
              />
            </div>

            {/* Question Text */}
            <div className="py-2 text-left">
              <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug font-display">
                {currentQ.question}
              </h3>
            </div>

            {/* Answer Options */}
            <div className="grid grid-cols-1 gap-3">
              {currentQ.options.map((opt, idx) => {
                let btnStyle = "bg-white/5 border-white/15 text-white hover:bg-white/15 hover:border-orange-500/50";

                if (isAnswered) {
                  if (idx === currentQ.correctAnswer) {
                    btnStyle = "bg-emerald-500/25 border-emerald-500 text-emerald-300 font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]";
                  } else if (selectedOption === idx) {
                    btnStyle = "bg-rose-500/25 border-rose-500 text-rose-300 font-bold";
                  } else {
                    btnStyle = "bg-white/5 border-white/10 text-white/40 opacity-60";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleOptionSelect(idx)}
                    className={`w-full p-4 rounded-2xl border text-left text-sm font-semibold transition-all duration-200 flex items-center justify-between cursor-pointer ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && idx === currentQ.correctAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    )}
                    {isAnswered && selectedOption === idx && idx !== currentQ.correctAnswer && (
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation box after answer */}
            {isAnswered && (
              <div className="p-3.5 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-xs text-orange-200 text-left leading-relaxed animate-in fade-in duration-200">
                <span className="font-bold text-orange-400">OPM Fact: </span>
                {currentQ.explanation}
              </div>
            )}
          </div>
        )}

        {/* PHASE 4: Quiz Results Screen */}
        {phase === 'results' && (
          <div className="w-full max-w-md bg-neutral-950/90 backdrop-blur-2xl border border-orange-500/40 rounded-3xl p-8 shadow-2xl flex flex-col items-center text-center gap-6 animate-in zoom-in-95 duration-300">
            <div className="p-4 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-slate-950 shadow-[0_0_30px_rgba(249,115,22,0.6)]">
              <Award className="w-10 h-10" />
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-xs font-black uppercase tracking-widest text-orange-400">
                QUIZ COMPLETED!
              </span>
              <h3 className="text-2xl sm:text-3xl font-black font-display text-white uppercase">
                {score >= 400 ? 'OPM SUPERFAN' : score >= 250 ? 'CERTIFIED MUSIC GURU' : 'OPM ENTHUSIAST'}
              </h3>
            </div>

            <div className="w-full py-4 px-6 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-around font-mono">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-sans">FINAL SCORE</span>
                <span className="text-2xl font-black text-orange-400">{score}</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-sans">CATEGORY</span>
                <span className="text-sm font-bold text-white capitalize">{selectedDifficulty}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <button
                onClick={() => handleSelectCategory(selectedDifficulty)}
                className="flex-1 py-3 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Try Again</span>
              </button>
              <button
                onClick={handleBackToCategories}
                className="flex-1 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-black text-xs uppercase tracking-wider transition-all cursor-pointer border border-white/15"
              >
                Categories
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation Hints */}
      <div className="relative z-10 w-full max-w-6xl flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-white/10">
        <button
          onClick={onGoToPrev}
          aria-label="Scroll back to Top Artist"
          className="hover:text-white transition-colors cursor-pointer flex items-center gap-1"
        >
          ↑ Scroll up for TOP ARTIST
        </button>

        <span className="text-[11px] text-slate-300 font-medium hidden sm:inline">
          MusicMax Interactive Platform
        </span>

        <button
          onClick={onGoToNext}
          aria-label="Scroll down to Directory Map"
          className="hover:text-white transition-colors cursor-pointer flex items-center gap-1"
        >
          Scroll down for DIRECTORY ↓
        </button>
      </div>
    </div>
  );
};

export default MiniGamesPage;
