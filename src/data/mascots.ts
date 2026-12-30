export interface MascotAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: 'lineup' | 'stage' | 'think' | 'create' | 'lead' | 'one-pack';
  label: string;
}

/**
 * Centralized catalog of visually verified, transparent RGBA mascot illustrations
 * from `public/MASCOTS/`. Every entry matches its actual visual pose rather than
 * relying solely on its source filename.
 */
export const MASCOT_CATALOG = {
  // ── FULL DEVELOPMENTAL LINEUP (03-Lineup) ──
  fiveStagesLineup: {
    src: '/MASCOTS/03-Lineup/TSE-32-01-Applications-Five-Stages.png',
    alt: 'The five stages of the TSE Wolf growing from Early Years cub in a hoodie to Senior School scholar in a navy and gold blazer',
    width: 4096,
    height: 2152,
    category: 'lineup',
    label: 'Five Stages Lineup',
  },

  // ── CURATED STAGE HERO POSES (01-Mascots) ──
  stageEarlyYears: {
    src: '/MASCOTS/01-Mascots/Early-Years/Poses/TSE-08-01-Early-Years-Seated-Hero.png',
    alt: 'Early Years TSE Wolf cub seated in a navy TSE hoodie with a gentle smile',
    width: 1592,
    height: 2048,
    category: 'stage',
    label: 'Early Years',
  },
  stagePrimary: {
    src: '/MASCOTS/01-Mascots/Primary/Poses/TSE-10-01-Primary-Raised-Fist.png',
    alt: 'Primary TSE Wolf wearing a school polo and backpack with an enthusiastic raised fist',
    width: 1639,
    height: 2048,
    category: 'stage',
    label: 'Primary School',
  },
  stageMiddle: {
    src: '/MASCOTS/01-Mascots/Middle-School/Poses/TSE-12-01-Middle-School-Front.png',
    alt: 'Middle School TSE Wolf standing confidently in a navy and gold zip hoodie',
    width: 1262,
    height: 2048,
    category: 'stage',
    label: 'Lower Secondary',
  },
  stageHigh: {
    src: '/MASCOTS/01-Mascots/High-School/Poses/TSE-14-01-High-School-Front.png',
    alt: 'High School TSE Wolf smiling brightly with arms folded in a navy and gold school polo',
    width: 1411,
    height: 2048,
    category: 'stage',
    label: 'Upper Secondary',
  },
  stageSenior: {
    src: '/MASCOTS/01-Mascots/Senior-School/Poses/TSE-16-02-Senior-School-Front.png',
    alt: 'Senior School TSE Wolf standing tall in a tailored navy blazer with gold trim and striped tie',
    width: 1346,
    height: 2048,
    category: 'stage',
    label: 'Advance (AS & A Level)',
  },
  seniorBookHero: {
    src: '/MASCOTS/01-Mascots/Senior-School/Poses/TSE-16-01-Senior-School-Book.png',
    alt: 'Senior School TSE Wolf in a navy and gold blazer holding a TSE book with a welcoming gesture',
    width: 1440,
    height: 2048,
    category: 'stage',
    label: 'TSE Wolf Scholar',
  },

  // ── THINK ACTIVITIES (02-Activities/Think) ──
  reading: {
    src: '/MASCOTS/02-Activities/Think/TSE-23-01-Think-Reading.png',
    alt: 'Young TSE Wolf seated and reading a navy and gold hardcover book',
    width: 1490,
    height: 2048,
    category: 'think',
    label: 'Reading',
  },
  thinking: {
    src: '/MASCOTS/02-Activities/Think/TSE-23-02-Think-Thinking.png',
    alt: 'Thoughtful TSE Wolf resting a paw on its chin while reflecting',
    width: 1412,
    height: 2048,
    category: 'think',
    label: 'Thinking',
  },
  askingQuestions: {
    src: '/MASCOTS/02-Activities/Think/TSE-23-03-Think-Asking-Questions.png',
    alt: 'Curious TSE Wolf raising a paw beside a glowing golden question mark',
    width: 1490,
    height: 2048,
    category: 'think',
    label: 'Asking Questions',
  },
  observing: {
    src: '/MASCOTS/02-Activities/Think/TSE-23-04-Think-Observing.png',
    alt: 'Focused TSE Wolf peering closely through binoculars to discover something new',
    width: 1412,
    height: 2048,
    category: 'think',
    label: 'Observing',
  },
  studying: {
    src: '/MASCOTS/02-Activities/Think/TSE-23-05-Think-Studying.png',
    alt: 'Attentive TSE Wolf writing notes with a gold pen beside a TSE water bottle',
    width: 1490,
    height: 2048,
    category: 'think',
    label: 'Studying',
  },

  // ── CREATE ACTIVITIES (02-Activities/Create) ──
  drawing: {
    src: '/MASCOTS/02-Activities/Create/TSE-24-01-Create-Drawing.png',
    alt: 'Seated TSE Wolf cub sketching a rocket in a notebook beside a TSE pencil cup',
    width: 1490,
    height: 2048,
    category: 'create',
    label: 'Drawing',
  },
  building: {
    src: '/MASCOTS/02-Activities/Create/TSE-24-02-Create-Building.png',
    alt: 'Playful TSE Wolf cub stacking wooden arch blocks with focus',
    width: 1376,
    height: 2048,
    category: 'create',
    label: 'Building',
  },
  experimenting: {
    src: '/MASCOTS/02-Activities/Create/TSE-24-03-Create-Experimenting.png',
    alt: 'TSE Wolf wearing safety goggles with a science flask, test tubes, and microscope',
    width: 1412,
    height: 2048,
    category: 'create',
    label: 'Experimenting',
  },
  innovating: {
    src: '/MASCOTS/02-Activities/Create/TSE-24-04-Create-Innovating.png',
    alt: 'TSE Wolf working on a TSE laptop with books and a glowing lightbulb idea overhead',
    width: 1436,
    height: 2048,
    category: 'create',
    label: 'Innovating',
  },
  exploring: {
    src: '/MASCOTS/02-Activities/Create/TSE-24-05-Create-Exploring.png',
    alt: 'TSE Wolf with a backpack and binoculars standing on a rock exploring the outdoors',
    width: 1551,
    height: 2048,
    category: 'create',
    label: 'Exploring',
  },

  // ── LEAD ACTIVITIES (02-Activities/Lead) ──
  presenting: {
    src: '/MASCOTS/02-Activities/Lead/TSE-25-01-Lead-Presenting.png',
    alt: 'TSE Wolf holding a crested school book while gesturing warmly with an open hand',
    width: 1373,
    height: 2048,
    category: 'lead',
    label: 'Presenting',
  },
  guiding: {
    src: '/MASCOTS/02-Activities/Lead/TSE-25-02-Lead-Guiding.png',
    alt: 'Cheerful TSE Wolf wearing a school backpack and pointing forward to guide the way',
    width: 1373,
    height: 2048,
    category: 'lead',
    label: 'Guiding',
  },
  mentoring: {
    src: '/MASCOTS/02-Activities/Lead/TSE-25-03-Lead-Mentoring.png',
    alt: 'Older TSE Wolf reading a school book together with two smiling younger cubs',
    width: 1850,
    height: 2048,
    category: 'lead',
    label: 'Mentoring',
  },
  celebrating: {
    src: '/MASCOTS/02-Activities/Lead/TSE-25-04-Lead-Celebrating.png',
    alt: 'Joyful TSE Wolf leaping in celebration with both arms raised',
    width: 1373,
    height: 2048,
    category: 'lead',
    label: 'Celebrating',
  },
  standingConfidently: {
    src: '/MASCOTS/02-Activities/Lead/TSE-25-05-Lead-Standing-Confidently.png',
    alt: 'Calm, confident TSE Wolf standing with folded arms in a navy and gold hoodie polo',
    width: 1373,
    height: 2048,
    category: 'lead',
    label: 'Confident Leader',
  },

  // ── ONE-PACK ACTIVITIES (02-Activities/One-Pack) ──
  waving: {
    src: '/MASCOTS/02-Activities/One-Pack/TSE-26-01-One-Pack-Waving.png',
    alt: 'Friendly TSE Wolf wearing a navy and gold backpack waving hello',
    width: 1412,
    height: 2048,
    category: 'one-pack',
    label: 'Waving Hello',
  },
  welcoming: {
    src: '/MASCOTS/02-Activities/One-Pack/TSE-26-02-One-Pack-Welcoming.png',
    alt: 'Smiling TSE Wolf opening both arms wide in a warm welcome',
    width: 1490,
    height: 2048,
    category: 'one-pack',
    label: 'Welcoming',
  },
  helping: {
    src: '/MASCOTS/02-Activities/One-Pack/TSE-26-03-One-Pack-Helping.png',
    alt: 'Kind TSE Wolf kneeling and extending a helping paw',
    width: 1412,
    height: 2048,
    category: 'one-pack',
    label: 'Helping',
  },
  // Source filename is TSE-26-04-One-Pack-Collaborating.png; visually depicts a solo wolf using a TSE laptop atop books.
  laptopDigital: {
    src: '/MASCOTS/02-Activities/One-Pack/TSE-26-04-One-Pack-Collaborating.png',
    alt: 'TSE Wolf seated on stacked books using a TSE-crested laptop',
    width: 1412,
    height: 2048,
    category: 'one-pack',
    label: 'Digital Learning',
  },
  encouraging: {
    src: '/MASCOTS/02-Activities/One-Pack/TSE-26-05-One-Pack-Encouraging.png',
    alt: 'Encouraging TSE Wolf raising a fist with golden spark accents',
    width: 1412,
    height: 2048,
    category: 'one-pack',
    label: 'Encouraging',
  },
} as const satisfies Record<string, MascotAsset>;

export type MascotId = keyof typeof MASCOT_CATALOG;
