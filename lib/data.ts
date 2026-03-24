export const options = [
  {
    id: 'drift-experience',
    title: 'DRIFT EXPERIENCE',
    from: '¥35,000',
    flatRate: false,
    recommended: true,
    dark: true,
    icon: 'lightning' as const,
    description: 'Action-packed arrive and drive experience guaranteed to have you smiling from ear to ear.',
    features: [
      '3-hour track session with instructor',
      'Photos and videos included',
      'Best for first-timers',
      'Automatic drift car',
    ],
  },
  {
    id: 'school-lvl1',
    title: 'DRIFT SCHOOL: LVL 1',
    from: '¥35,000',
    flatRate: false,
    recommended: false,
    dark: false,
    icon: 'school' as const,
    description: 'Learn the fundamentals in an automatic drift car: weight transfer, throttle control, donuts, and figure 8s.',
    features: [
      '3-hour track session with instructor',
      'Structured drills + real-time feedback',
      'Photos and videos included',
      'Suitable for first-timers',
    ],
  },
  {
    id: 'school-lvl2',
    title: 'DRIFT SCHOOL: LVL 2',
    from: '¥60,000',
    flatRate: true,
    recommended: false,
    dark: false,
    icon: 'school' as const,
    description: 'Level up after completing LVL 1. Learn to link corners consistently and improve your driving.',
    features: [
      '3-hour track session with instructor',
      'Customized coaching program',
      'Photos and videos included',
      'Option for manual drift car',
    ],
  },
]

export const pricing = [
  {
    title: 'DRIFT EXPERIENCE/SCHOOL LVL 1',
    description: 'Arrive and drive. Choose between a pure drift experience or structured LVL 1 coaching.',
    standard: { price: '¥45,000', deposit: '¥10,000', balance: '¥35,000' },
    group: { price: '¥35,000', label: 'per person (3 people)', deposit: '¥10,000', balance: '¥25,000' },
    includes: [
      'Drift experience or Level 1 coaching',
      'Drift car',
      'Pre-drive safety briefing',
      '3 hour track session',
      'Tyres',
      'Helmet',
      'Ride-along demo lap',
      'Photos and videos from your session',
    ],
  },
  {
    title: 'DRIFT SCHOOL LVL 2',
    description: 'Progress beyond the basics. LVL 2 focuses on consistency - longer holds, smoother transitions, and linking corners with control.',
    standard: { price: '¥60,000', deposit: '¥10,000', balance: '¥50,000' },
    group: null,
    includes: [
      'Level 2 coaching (advanced progression)',
      'Drift car (manual or automatic option)',
      'Pre-drive safety briefing',
      '3 hour track session',
      'Tyres',
      'Helmet',
      'Ride-along demo lap',
      'Photos and videos from your session',
    ],
  },
]

export const schedule = [
  { date: 'Mar 1',  day: 'Sun', morning: 'Drift session',  afternoon: 'Drift session' },
  { date: 'Mar 2',  day: 'Mon', morning: 'Drift session',  afternoon: 'Not available' },
  { date: 'Mar 6',  day: 'Fri', morning: 'Drift session',  afternoon: 'Drift session' },
  { date: 'Mar 7',  day: 'Sat', morning: 'Drift session',  afternoon: 'Drift session' },
  { date: 'Mar 9',  day: 'Mon', morning: 'Drift session',  afternoon: 'Drift session' },
  { date: 'Mar 10', day: 'Tue', morning: 'Drift session',  afternoon: 'Drift session' },
  { date: 'Mar 11', day: 'Wed', morning: 'Drift session',  afternoon: 'Drift session' },
  { date: 'Mar 13', day: 'Fri', morning: 'Drift session',  afternoon: 'Drift session' },
  { date: 'Mar 16', day: 'Mon', morning: 'Drift session',  afternoon: 'Drift session' },
  { date: 'Mar 17', day: 'Tue', morning: 'Drift session',  afternoon: 'Drift session' },
  { date: 'Mar 18', day: 'Wed', morning: 'Not available',  afternoon: 'Drift session' },
  { date: 'Mar 19', day: 'Thu', morning: 'Drift session',  afternoon: 'Not available' },
  { date: 'Mar 20', day: 'Fri', morning: 'Drift session',  afternoon: 'Not available' },
  { date: 'Mar 23', day: 'Mon', morning: 'Drift session',  afternoon: 'Drift session' },
  { date: 'Mar 24', day: 'Tue', morning: 'Drift session',  afternoon: 'Drift session' },
  { date: 'Mar 25', day: 'Wed', morning: 'Not available',  afternoon: 'Drift session' },
  { date: 'Mar 26', day: 'Thu', morning: 'Drift session',  afternoon: 'Drift session' },
]

export const cars = [
  {
    name: 'NISSAN 350Z',
    image: '/images/nissan-350z.png',
    specs: [
      'Manual transmission',
      'Drift-prepped and track-ready',
      'Tried and tested platform',
    ],
  },
  {
    name: 'TOYOTA GT86',
    image: '/images/gt86.png',
    specs: [
      'Manual transmission',
      'Drift-prepped and track-ready',
      'Light, balanced chassis',
    ],
  },
  {
    name: 'NISSAN SKYLINE',
    image: '/images/skyline.png',
    specs: [
      'Automatic transmission',
      'Drift-prepped and track-ready',
      'Focus on throttle control and steering',
    ],
  },
]

export const faqs = [
  {
    question: 'Do I need prior drifting experience?',
    answer: 'No prior experience is required for our Drift Experience or School LVL 1 sessions. Our instructors will guide you through everything from the basics, and the automatic drift car makes it easy to focus on technique.',
  },
  {
    question: "What's included in the drift experience package?",
    answer: 'Every package includes the drift car, pre-drive safety briefing, 3-hour track session with instructor, tyres, helmet, a ride-along demo lap, and photos and videos from your session.',
  },
  {
    question: 'Can I choose between manual and automatic transmission?',
    answer: 'Manual transmission is available for LVL 2 students and car rental clients. LVL 1 and Drift Experience sessions use our automatic drift car, which is ideal for beginners.',
  },
  {
    question: 'Is there a discount for groups?',
    answer: 'Yes! Groups of 3 or more people qualify for our group rate of ¥35,000 per person for the Drift Experience/School LVL 1 package. Contact us to arrange a group booking.',
  },
  {
    question: 'What should I bring to my session?',
    answer: 'Bring comfortable clothing with long sleeves and closed-toe shoes, and your excitement! Long sleeves are required for safety on track. Everything else — including helmet and tyres — is provided.',
  },
  {
    question: 'Where is STAYDRIFTN located and how do I get there?',
    answer: 'We are located at Motor Sports Multifield Okinawa, 152-8 Kurashiki, Okinawa, 904-2145. By car it is approximately 45 minutes from Naha. We recommend using Google Maps or a local navigation app for directions.',
  },
  {
    question: 'What language is instruction provided in?',
    answer: 'Instruction is provided in English. Our instructors are experienced at working with international students and will make sure you fully understand every technique before hitting the track.',
  },
]
