export interface QuizQuestion {
  id: number;
  question: string;
  artist: string;
  options: { key: 'A' | 'B' | 'C'; text: string }[];
  correctAnswer: 'A' | 'B' | 'C';
  explanation: string;
}

export interface CategoryQuestions {
  title: string;
  badge: string;
  color: string;
  borderColor: string;
  questions: QuizQuestion[];
}

export const OPM_QUIZ_DATA: Record<string, CategoryQuestions> = {
  easy: {
    title: 'Week 1 OPM Quiz',
    badge: 'Popular Hits',
    color: 'from-amber-500 to-orange-500',
    borderColor: 'border-amber-400',
    questions: [
      {
        id: 1,
        question: "Which iconic OPM rock band sang the timeless hit 'Ang Huling El Bimbo'?",
        artist: 'Eraserheads',
        options: [
          { key: 'A', text: 'Rivermaya' },
          { key: 'B', text: 'Eraserheads' },
          { key: 'C', text: 'Parokya ni Edgar' },
        ],
        correctAnswer: 'B',
        explanation: "'Ang Huling El Bimbo' was released in 1995 on the album Cutterpillow by the Eraserheads.",
      },
      {
        id: 2,
        question: "Who is widely celebrated as 'Asia's Songbird' in the Philippines?",
        artist: 'Regine Velasquez',
        options: [
          { key: 'A', text: 'Sarah Geronimo' },
          { key: 'B', text: 'Moira Dela Torre' },
          { key: 'C', text: 'Regine Velasquez' },
        ],
        correctAnswer: 'C',
        explanation: 'Regine Velasquez-Alcasid earned the title for her vocal range and iconic OPM ballad hits.',
      },
      {
        id: 3,
        question: "Which P-Pop girl group achieved viral international success with 'Pantropiko' & 'Salamin, Salamin'?",
        artist: 'BINI',
        options: [
          { key: 'A', text: 'BINI' },
          { key: 'B', text: 'KAIA' },
          { key: 'C', text: 'MNL48' },
        ],
        correctAnswer: 'A',
        explanation: "BINI is known as the 'Nation's Girl Group' behind the viral hits 'Pantropiko' and 'Salamin, Salamin'.",
      },
      {
        id: 4,
        question: "Which male solo artist sang the chart-topping hit 'Ere' in 2023?",
        artist: 'Juan Karlos',
        options: [
          { key: 'A', text: 'Zack Tabudlo' },
          { key: 'B', text: 'Juan Karlos' },
          { key: 'C', text: 'Adie' },
        ],
        correctAnswer: 'B',
        explanation: "'Ere' by Juan Karlos became the first OPM song to enter the Spotify Global Top 100 chart.",
      },
      {
        id: 5,
        question: "Which twin-fronted indie folk-pop band released 'Kathang Isip' and 'Sa Susunod na Habang Buhay'?",
        artist: 'Ben&Ben',
        options: [
          { key: 'A', text: 'Ben&Ben' },
          { key: 'B', text: 'Autotelic' },
          { key: 'C', text: 'December Avenue' },
        ],
        correctAnswer: 'A',
        explanation: 'Ben&Ben was formed by twin brothers Paolo and Miguel Benjamin along with their 9-piece band.',
      },
    ],
  },
  normal: {
    title: 'Week 2 OPM Quiz',
    badge: 'Modern & Nostalgic',
    color: 'from-orange-500 to-amber-600',
    borderColor: 'border-orange-400',
    questions: [
      {
        id: 1,
        question: "Which P-Pop group made history as the first Southeast Asian act nominated at the Billboard Music Awards with 'GENTO'?",
        artist: 'SB19',
        options: [
          { key: 'A', text: 'ALAMAT' },
          { key: 'B', text: 'SB19' },
          { key: 'C', text: 'BGYO' },
        ],
        correctAnswer: 'B',
        explanation: 'SB19 broke barriers globally with their hit single GENTO and historic Billboard music nominations.',
      },
      {
        id: 2,
        question: "Which band performed the romantic hit song 'Pasilyo' that topped Spotify Philippines in 2022?",
        artist: 'SunKissed Lola',
        options: [
          { key: 'A', text: 'SunKissed Lola' },
          { key: 'B', text: 'Cup of Joe' },
          { key: 'C', text: 'Lola Amour' },
        ],
        correctAnswer: 'A',
        explanation: "'Pasilyo' by OPM band SunKissed Lola set Spotify records as one of the most streamed Filipino tracks.",
      },
      {
        id: 3,
        question: "Which band sang the classic fun OPM tracks 'Harana', 'Buloy', and 'Your Song'?",
        artist: 'Parokya ni Edgar',
        options: [
          { key: 'A', text: 'Parokya ni Edgar' },
          { key: 'B', text: 'Sponge Cola' },
          { key: 'C', text: 'Kamikazee' },
        ],
        correctAnswer: 'A',
        explanation: "Parokya ni Edgar, led by Chito Miranda, earned the title 'Pambansang Banda ng Pilipinas'.",
      },
      {
        id: 4,
        question: "Who is known as the 'King of OPM' who composed timeless love songs like 'Be My Lady' and 'Beautiful Girl'?",
        artist: 'Jose Mari Chan',
        options: [
          { key: 'A', text: 'Ogie Alcasid' },
          { key: 'B', text: 'Jose Mari Chan' },
          { key: 'C', text: 'Martin Nievera' },
        ],
        correctAnswer: 'B',
        explanation: 'Jose Mari Chan is one of the most celebrated singer-songwriters in Philippine pop music history.',
      },
      {
        id: 5,
        question: "Which OPM rock band released the brass-driven anthem 'Raining in Manila' in 2023?",
        artist: 'Lola Amour',
        options: [
          { key: 'A', text: 'Lola Amour' },
          { key: 'B', text: 'Any Name\'s Okay' },
          { key: 'C', text: 'Over October' },
        ],
        correctAnswer: 'A',
        explanation: "'Raining in Manila' by Lola Amour became an anthem played by local and K-pop stars alike.",
      },
    ],
  },
  medium: {
    title: 'Week 3 OPM Quiz',
    badge: 'Band Classics & Lore',
    color: 'from-amber-600 to-red-600',
    borderColor: 'border-amber-500',
    questions: [
      {
        id: 1,
        question: "Which legendary 90s OPM rock group featured both Rico Blanco and Bamboo Mañalac in its original lineup?",
        artist: 'Rivermaya',
        options: [
          { key: 'A', text: 'Rivermaya' },
          { key: 'B', text: 'Wolfgang' },
          { key: 'C', text: 'Razorback' },
        ],
        correctAnswer: 'A',
        explanation: 'Rivermaya launched in 1994 with Bamboo on lead vocals and Rico Blanco on keyboards/guitar.',
      },
      {
        id: 2,
        question: "Who is revered as the 'Master Rapper' of OPM, famous for 'Kaleidoscope World' and '3 Stars and a Sun'?",
        artist: 'Francis Magalona',
        options: [
          { key: 'A', text: 'Gloc-9' },
          { key: 'B', text: 'Francis Magalona' },
          { key: 'C', text: 'Andrew E.' },
        ],
        correctAnswer: 'B',
        explanation: 'FrancisM pioneered patriotic Hip-Hop and OPM rap music across the Philippines.',
      },
      {
        id: 3,
        question: "Which Moira Dela Torre track won Grand Winner at Himig Handog 2017?",
        artist: 'Moira Dela Torre',
        options: [
          { key: 'A', text: 'Titibo-Tibo' },
          { key: 'B', text: 'Malaya' },
          { key: 'C', text: 'Paubaya' },
        ],
        correctAnswer: 'A',
        explanation: "'Titibo-Tibo' composed by Libertine Amistoso and interpreted by Moira won Himig Handog 2017.",
      },
      {
        id: 4,
        question: "Which OPM band collaborated with Moira Dela Torre on the emotional hit 'Kung 'Di Rin Lang Ikaw'?",
        artist: 'December Avenue',
        options: [
          { key: 'A', text: 'Silent Sanctuary' },
          { key: 'B', text: 'December Avenue' },
          { key: 'C', text: 'Callalily' },
        ],
        correctAnswer: 'B',
        explanation: "'Kung 'Di Rin Lang Ikaw' by December Avenue feat. Moira became one of the most played OPM songs.",
      },
      {
        id: 5,
        question: "Which OPM acoustic band sang 'Forevermore' and 'Hold On' in the 1990s?",
        artist: 'Side A',
        options: [
          { key: 'A', text: 'South Border' },
          { key: 'B', text: 'Side A' },
          { key: 'C', text: 'True Faith' },
        ],
        correctAnswer: 'B',
        explanation: "Side A's 'Forevermore' composed by Joey Benin won Song of the Year at the 1996 Awit Awards.",
      },
    ],
  },
  hard: {
    title: 'Week 4 OPM Quiz',
    badge: 'OPM Connoisseur',
    color: 'from-red-600 to-rose-700',
    borderColor: 'border-red-500',
    questions: [
      {
        id: 1,
        question: "Which OPM legend wrote and sang 'Anak' in 1978, translated into over 26 languages worldwide?",
        artist: 'Freddie Aguilar',
        options: [
          { key: 'A', text: 'Freddie Aguilar' },
          { key: 'B', text: 'Florante' },
          { key: 'C', text: 'Heber Bartolome' },
        ],
        correctAnswer: 'A',
        explanation: "'Anak' by Ka Freddie Aguilar became a global hit single released in over 50 countries.",
      },
      {
        id: 2,
        question: "Which 1970s Manila Sound group released iconic dance hits like 'Manila' and 'Bakit Ba Ganyan'?",
        artist: 'HOTDOG',
        options: [
          { key: 'A', text: 'The Boyfriends' },
          { key: 'B', text: 'HOTDOG' },
          { key: 'C', text: 'Cinderella' },
        ],
        correctAnswer: 'B',
        explanation: 'Hotdog, formed by Dennis and René Garcia, pioneered the original 1970s Manila Sound genre.',
      },
      {
        id: 3,
        question: "What was the name of Ely Buendia's post-Eraserheads alternative rock band formed in 2005?",
        artist: 'Pupil',
        options: [
          { key: 'A', text: 'Pupil' },
          { key: 'B', text: 'Oktoves' },
          { key: 'C', text: 'The Itchyworms' },
        ],
        correctAnswer: 'A',
        explanation: 'Pupil released acclaimed rock albums such as Beautiful Machines and Wild Life.',
      },
      {
        id: 4,
        question: "Which song by UP Dharma Down won Best Song at the 2006 AVIMA Awards?",
        artist: 'UDD (UP Dharma Down)',
        options: [
          { key: 'A', text: 'Tadhana' },
          { key: 'B', text: 'Oo' },
          { key: 'C', text: 'Indak' },
        ],
        correctAnswer: 'B',
        explanation: "'Oo' was the breakout single from UDD's debut album Fragmented in 2006.",
      },
      {
        id: 5,
        question: "Which National Artist for Music composed the 1995 World Youth Day theme song 'Tell the World of His Love'?",
        artist: 'Ryan Cayabyab',
        options: [
          { key: 'A', text: 'Ryan Cayabyab' },
          { key: 'B', text: 'Louie Ocampo' },
          { key: 'C', text: 'George Canseco' },
        ],
        correctAnswer: 'A',
        explanation: "'Mr. C' Maestro Ryan Cayabyab composed the inspirational theme for Pope John Paul II's Manila visit.",
      },
    ],
  },
};
