export interface Tutor {
  id: number;
  slug: string;
  name: string;
  photo: string;
  qualifications: string;
  subjects: string[];
  experience: number;
  rating: number;
  reviewCount: number;
  languages: string[];
  hourlyFee: number;
  modes: ('online' | 'offline')[];
  location: string;
  verified: boolean;
  headline: string;
  about: string;
  methodology: string;
  boards: string[];
  classes: string[];
  exams: string[];
  availability: string[];
  reviews: { name: string; class: string; rating: number; text: string }[];
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
  categories: string[];
}

export const SUBJECTS: Subject[] = [
  { id: 'mathematics', name: 'Mathematics', description: 'Algebra, calculus, geometry and problem solving', icon: 'Sigma', color: 'text-electric-500', bgColor: 'bg-electric-50', categories: ['Class 9','Class 10','Class 11','Class 12','CBSE','ICSE','State Board','JEE'] },
  { id: 'physics', name: 'Physics', description: 'Mechanics, optics, electromagnetism and beyond', icon: 'Atom', color: 'text-violet2-500', bgColor: 'bg-violet2-50', categories: ['Class 11','Class 12','CBSE','JEE','NEET'] },
  { id: 'chemistry', name: 'Chemistry', description: 'Organic, inorganic and physical chemistry', icon: 'FlaskConical', color: 'text-orange2-500', bgColor: 'bg-orange2-50', categories: ['Class 11','Class 12','CBSE','JEE','NEET'] },
  { id: 'biology', name: 'Biology', description: 'Life processes, genetics, ecology and anatomy', icon: 'Dna', color: 'text-lime2-600', bgColor: 'bg-lime2-50', categories: ['Class 11','Class 12','CBSE','NEET'] },
  { id: 'english', name: 'English', description: 'Grammar, literature and writing skills', icon: 'BookOpen', color: 'text-sky2-500', bgColor: 'bg-sky2-50', categories: ['Class 9','Class 10','Class 11','Class 12','CBSE','ICSE','State Board'] },
  { id: 'computer-science', name: 'Computer Science', description: 'Data structures, algorithms and computer basics', icon: 'Cpu', color: 'text-electric-600', bgColor: 'bg-electric-50', categories: ['Class 11','Class 12','CBSE','CUET'] },
  { id: 'programming', name: 'Programming', description: 'Python, JavaScript and app development', icon: 'Code2', color: 'text-violet2-600', bgColor: 'bg-violet2-50', categories: ['Class 9','Class 10','Class 11','Class 12'] },
  { id: 'spoken-english', name: 'Spoken English', description: 'Fluency, pronunciation and confidence', icon: 'MessagesSquare', color: 'text-orange2-600', bgColor: 'bg-orange2-50', categories: ['Class 9','Class 10','Class 11','Class 12'] },
  { id: 'music', name: 'Music', description: 'Guitar, keyboard, vocals and theory', icon: 'Music', color: 'text-electric-500', bgColor: 'bg-electric-50', categories: ['Class 9','Class 10','Class 11','Class 12'] },
  { id: 'arts', name: 'Arts', description: 'Sketching, painting and digital design', icon: 'Palette', color: 'text-violet2-500', bgColor: 'bg-violet2-50', categories: ['Class 9','Class 10','Class 11','Class 12'] },
  { id: 'competitive-exams', name: 'Competitive Exams', description: 'JEE, NEET and CUET focused preparation', icon: 'Trophy', color: 'text-lime2-600', bgColor: 'bg-lime2-50', categories: ['JEE','NEET','CUET'] },
];

export const LEARNING_GOALS = [
  { name: 'Class 9', icon: 'BookMarked', blurb: 'Build strong foundations' },
  { name: 'Class 10', icon: 'GraduationCap', blurb: 'Board exam readiness' },
  { name: 'Class 11', icon: 'Layers', blurb: 'Stream-specialised depth' },
  { name: 'Class 12', icon: 'School', blurb: 'Boards plus entrance prep' },
  { name: 'CBSE', icon: 'Landmark', blurb: 'NCERT-aligned coaching' },
  { name: 'ICSE', icon: 'Library', blurb: 'Detailed application focus' },
  { name: 'State Board', icon: 'MapPin', blurb: 'Regional syllabus experts' },
  { name: 'JEE', icon: 'Target', blurb: 'Engineering entrance training' },
  { name: 'NEET', icon: 'Stethoscope', blurb: 'Medical entrance mastery' },
  { name: 'CUET', icon: 'ClipboardCheck', blurb: 'University entrance prep' },
];

const AVATAR_BASE = 'https://api.dicebear.com/9.x/avataaars/svg?seed=';
export const tutorAvatar = (seed: string) => `${AVATAR_BASE}${encodeURIComponent(seed)}`;

export const TUTORS: Tutor[] = [
  {
    id: 1,
    slug: 'rajesh-kumar',
    name: 'Rajesh Kumar',
    photo: tutorAvatar('RajeshKumar'),
    qualifications: 'M.Sc. Mathematics, IIT Delhi',
    subjects: ['Mathematics', 'Physics', 'Competitive Exams'],
    experience: 12,
    rating: 4.9,
    reviewCount: 342,
    languages: ['Hindi', 'English'],
    hourlyFee: 850,
    modes: ['online', 'offline'],
    location: 'New Delhi',
    verified: true,
    headline: 'Making maths intuitive for 12+ years — JEE maths specialist',
    about:
      'I have spent over a decade helping students move from fearing maths to genuinely enjoying it. My classes focus on building conceptual clarity first, then layering speed and accuracy for exams. I have mentored hundreds of students through Class 10 boards and the JEE, with many scoring in the top percentiles. Every session ends with a short recap quiz so nothing learns to hide in the corners of your notebook.',
    methodology:
      'Concept-first teaching with visual explanations, weekly problem marathons, and personalised doubt-clearing. I track every student against a growth plan shared with parents each month.',
    boards: ['CBSE', 'ICSE', 'State Board'],
    classes: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
    exams: ['JEE'],
    availability: ['Mon 5–7 PM', 'Wed 5–7 PM', 'Sat 10 AM–1 PM'],
    reviews: [
      { name: 'Aarav S.', class: 'Class 12', rating: 5, text: 'Rajesh sir made calculus finally click for me. His problem marathons are brilliant.' },
      { name: 'Diya M.', class: 'Class 10', rating: 5, text: 'Scored 96 in my boards after a year of his classes. Very patient teacher.' },
      { name: 'Kabir R.', class: 'JEE dropper', rating: 4, text: 'Great for JEE mains prep. Homework load is high but worth it.' },
    ],
  },
  {
    id: 2,
    slug: 'priya-sharma',
    name: 'Priya Sharma',
    photo: tutorAvatar('PriyaSharma'),
    qualifications: 'M.Sc. Physics, Fergusson College; B.Ed.',
    subjects: ['Physics', 'Chemistry'],
    experience: 9,
    rating: 4.8,
    reviewCount: 218,
    languages: ['English', 'Hindi', 'Marathi'],
    hourlyFee: 700,
    modes: ['online', 'offline'],
    location: 'Pune',
    verified: true,
    headline: 'Physics taught with real experiments and everyday examples',
    about:
      'Physics is not a collection of formulas — it is a way of seeing the world. I bring simple, do-at-home experiments into my lessons and connect every concept to something students already know. I teach across boards and have a strong record with NEET physics.',
    methodology:
      'Demonstration-led lessons, structured revision cycles and exam-pattern practice. Students keep a personal "concept map" that grows through the year.',
    boards: ['CBSE', 'ICSE', 'State Board'],
    classes: ['Class 11', 'Class 12'],
    exams: ['NEET'],
    availability: ['Tue 4–6 PM', 'Thu 4–6 PM', 'Sun 11 AM–2 PM'],
    reviews: [
      { name: 'Ananya K.', class: 'Class 12', rating: 5, text: 'The experiments make every chapter memorable. Physics is my favourite subject now.' },
      { name: 'Rohan P.', class: 'Class 11', rating: 4, text: 'Explains slowly and clearly. Great for building basics.' },
    ],
  },
  {
    id: 3,
    slug: 'sunita-reddy',
    name: 'Sunita Reddy',
    photo: tutorAvatar('SunitaReddy'),
    qualifications: 'MBBS, MD (Physiology); NEET mentor',
    subjects: ['Biology', 'Chemistry'],
    experience: 8,
    rating: 4.9,
    reviewCount: 276,
    languages: ['English', 'Telugu', 'Hindi'],
    hourlyFee: 950,
    modes: ['online'],
    location: 'Hyderabad',
    verified: true,
    headline: 'NEET biology coach with diagram-first learning',
    about:
      'As a practising doctor, I bring real clinical stories into biology lessons, which makes NCERT come alive. My NEET students consistently clear the medical entrance with strong biology scores. I focus on NCERT line-by-line mastery plus high-yield revision sheets.',
    methodology:
      'Diagram-first learning, NCERT line-by-line coverage, weekly MCQ sprints and spaced-repetition revision plans.',
    boards: ['CBSE', 'State Board'],
    classes: ['Class 11', 'Class 12'],
    exams: ['NEET'],
    availability: ['Mon 6–8 PM', 'Fri 6–8 PM', 'Sun 9 AM–12 PM'],
    reviews: [
      { name: 'Meghana T.', class: 'NEET 2025', rating: 5, text: 'Cleared NEET with 660+ in biology. Ma’am’s clinical stories made everything stick.' },
      { name: 'Aditya V.', class: 'Class 11', rating: 5, text: 'Very systematic. The revision sheets are gold.' },
    ],
  },
  {
    id: 4,
    slug: 'vikram-mehta',
    name: 'Vikram Mehta',
    photo: tutorAvatar('VikramMehta'),
    qualifications: 'B.Tech CS, NSIT; ex-software engineer',
    subjects: ['Programming', 'Computer Science'],
    experience: 6,
    rating: 4.7,
    reviewCount: 154,
    languages: ['English', 'Hindi'],
    hourlyFee: 800,
    modes: ['online'],
    location: 'Bengaluru',
    verified: true,
    headline: 'Learn to code by building real projects, not just syntax',
    about:
      'I teach Python and web development through projects students actually care about — games, apps and websites. Six years of mentoring teenagers has taught me that curiosity does the heavy lifting; my job is to keep it alive while sneaking in computer science fundamentals.',
    methodology:
      'Project-based curriculum, pair-programming sessions, and a friendly code review culture. Every student ships a portfolio project each term.',
    boards: ['CBSE', 'ICSE'],
    classes: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
    exams: [],
    availability: ['Wed 5–7 PM', 'Sat 3–6 PM'],
    reviews: [
      { name: 'Ishaan B.', class: 'Class 10', rating: 5, text: 'Built my own game in 3 months! Best classes ever.' },
      { name: 'Nisha G.', class: 'Class 12', rating: 4, text: 'Very practical for CS board practicals too.' },
    ],
  },
  {
    id: 5,
    slug: 'anita-desai',
    name: 'Anita Desai',
    photo: tutorAvatar('AnitaDesai'),
    qualifications: 'M.A. English Literature, St. Xavier’s; CELTA',
    subjects: ['English', 'Spoken English'],
    experience: 14,
    rating: 4.8,
    reviewCount: 389,
    languages: ['English', 'Hindi', 'Gujarati'],
    hourlyFee: 650,
    modes: ['online', 'offline'],
    location: 'Mumbai',
    verified: true,
    headline: 'Confidence in English, from grammar to stage speech',
    about:
      'Fourteen years of teaching English across schools and corporate training programmes have shown me one thing: confidence grows from small wins. My classes mix literature, grammar drills and lots of speaking practice in a safe, encouraging space.',
    methodology:
      'Communicative approach with role-plays, debate circles and guided writing journals. Personal accent-neutrality and fluency plans for spoken English learners.',
    boards: ['CBSE', 'ICSE', 'State Board'],
    classes: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
    exams: ['CUET'],
    availability: ['Mon 4–6 PM', 'Thu 4–6 PM', 'Sat 11 AM–1 PM'],
    reviews: [
      { name: 'Sara N.', class: 'Class 9', rating: 5, text: 'I used to hide during English class. Now I lead the debates!' },
      { name: 'Yash D.', class: 'Class 12', rating: 5, text: 'Her feedback on essays is incredibly detailed.' },
    ],
  },
  {
    id: 6,
    slug: 'arvind-iyer',
    name: 'Arvind Iyer',
    photo: tutorAvatar('ArvindIyer'),
    qualifications: 'M.Sc. Chemistry, IIT Madras',
    subjects: ['Chemistry', 'Mathematics'],
    experience: 11,
    rating: 4.9,
    reviewCount: 267,
    languages: ['English', 'Tamil', 'Hindi'],
    hourlyFee: 900,
    modes: ['online', 'offline'],
    location: 'Chennai',
    verified: true,
    headline: 'Organic chemistry made logical — reaction mechanisms without fear',
    about:
      'Organic chemistry rewards understanding over memorisation. I teach reaction mechanisms as stories of electron movement, which makes the subject logical and even fun. Eleven years of JEE and board teaching experience across three boards.',
    methodology:
      'Mechanism-first teaching, daily practice sheets, weekly cumulative tests with detailed error analysis.',
    boards: ['CBSE', 'State Board'],
    classes: ['Class 11', 'Class 12'],
    exams: ['JEE'],
    availability: ['Tue 5–8 PM', 'Sat 9 AM–12 PM'],
    reviews: [
      { name: 'Karthik S.', class: 'JEE 2025', rating: 5, text: 'Organic went from my weakest to strongest section. Sir’s mechanisms approach is magic.' },
      { name: 'Lakshmi R.', class: 'Class 12', rating: 5, text: 'Extremely thorough with fundamentals.' },
    ],
  },
  {
    id: 7,
    slug: 'farah-khan',
    name: 'Farah Khan',
    photo: tutorAvatar('FarahKhan2'),
    qualifications: 'BFA, Jamia Millia Islamia; practising artist',
    subjects: ['Arts', 'Music'],
    experience: 7,
    rating: 4.6,
    reviewCount: 98,
    languages: ['English', 'Hindi', 'Urdu'],
    hourlyFee: 550,
    modes: ['online', 'offline'],
    location: 'New Delhi',
    verified: true,
    headline: 'From sketchbook basics to a portfolio you are proud of',
    about:
      'I am a practising artist and illustrator. My classes cover sketching, watercolour, digital illustration and portfolio building for design entrances. Music sessions cover guitar and music theory for beginners.',
    methodology:
      'Studio-style sessions with personal feedback, monthly showcase projects, and gentle but honest critique that builds skill and confidence.',
    boards: ['CBSE'],
    classes: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
    exams: [],
    availability: ['Fri 4–7 PM', 'Sun 10 AM–1 PM'],
    reviews: [
      { name: 'Zoya A.', class: 'Class 11', rating: 5, text: 'My portfolio got shortlisted at two design schools. Farah ma’am’s feedback is priceless.' },
      { name: 'Rehan M.', class: 'Class 9', rating: 4, text: 'Fun classes, I look forward to Sundays now.' },
    ],
  },
  {
    id: 8,
    slug: 'deepak-verma',
    name: 'Deepak Verma',
    photo: tutorAvatar('DeepakVerma'),
    qualifications: 'M.Com, B.Ed.; CUET & board specialist',
    subjects: ['Mathematics', 'English', 'Competitive Exams'],
    experience: 15,
    rating: 4.7,
    reviewCount: 431,
    languages: ['Hindi', 'English'],
    hourlyFee: 600,
    modes: ['online', 'offline'],
    location: 'Lucknow',
    verified: true,
    headline: 'Fifteen years of board-exam strategy and CUET guidance',
    about:
      'I help students plan their entire exam year: syllabus mapping, revision cycles, previous-year patterns and stress management. My students call my notes their exam bible. I teach maths and English across boards with a strong CUET track record.',
    methodology:
      'Exam-strategy driven: PYQ analysis, time-management drills, weekly mock tests and one-on-one progress reviews with parents.',
    boards: ['CBSE', 'ICSE', 'State Board'],
    classes: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
    exams: ['CUET'],
    availability: ['Mon 5–7 PM', 'Wed 5–7 PM', 'Fri 5–7 PM', 'Sun 4–6 PM'],
    reviews: [
      { name: 'Tanmay J.', class: 'Class 12', rating: 5, text: 'His mock tests prepared me better than school ever did.' },
      { name: 'Ritu S.', class: 'CUET 2025', rating: 4, text: 'Very structured and encouraging throughout the year.' },
    ],
  },
  {
    id: 9,
    slug: 'kavita-joshi',
    name: 'Kavita Joshi',
    photo: tutorAvatar('KavitaJoshi'),
    qualifications: 'M.Sc. Physics, BITS Pilani; JEE Advanced mentor',
    subjects: ['Physics', 'Mathematics'],
    experience: 10,
    rating: 4.9,
    reviewCount: 312,
    languages: ['English', 'Hindi'],
    hourlyFee: 1100,
    modes: ['online'],
    location: 'Jaipur',
    verified: true,
    headline: 'JEE physics from fundamentals to advanced problem solving',
    about:
      'I specialize in taking students from board-level physics to JEE Advanced level through a carefully staged problem ladder. Small batches, big results: my students have reached the IITs year after year.',
    methodology:
      'Laddered problem sets from basic to advanced, nightly doubt forums, and detailed analytics after every mock test.',
    boards: ['CBSE'],
    classes: ['Class 11', 'Class 12'],
    exams: ['JEE'],
    availability: ['Tue 6–8 PM', 'Thu 6–8 PM', 'Sun 8–11 AM'],
    reviews: [
      { name: 'Nikhil C.', class: 'JEE Adv 2025', rating: 5, text: 'AIR under 500. Ma’am’s problem ladders are the reason.' },
      { name: 'Sameer L.', class: 'Class 11', rating: 5, text: 'Tough but incredibly rewarding teaching style.' },
    ],
  },
  {
    id: 10,
    slug: 'meera-nair',
    name: 'Meera Nair',
    photo: tutorAvatar('MeeraNair'),
    qualifications: 'B.Mus (Vocal), Trinity College London',
    subjects: ['Music'],
    experience: 9,
    rating: 4.8,
    reviewCount: 87,
    languages: ['English', 'Malayalam', 'Hindi'],
    hourlyFee: 500,
    modes: ['online'],
    location: 'Kochi',
    verified: true,
    headline: 'Classical and contemporary vocals, plus piano and theory',
    about:
      'Trained in both Carnatic classical and Western contemporary vocals, I tailor lessons to each student’s taste — from film music to grade exams. I prepare students for Trinity and ABRSM grade examinations.',
    methodology:
      'Ear-training first, technique alongside songs students love, and regular low-pressure recitals to build stage confidence.',
    boards: ['CBSE'],
    classes: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
    exams: [],
    availability: ['Sat 10 AM–1 PM', 'Sun 10 AM–1 PM'],
    reviews: [
      { name: 'Anjali P.', class: 'Class 10', rating: 5, text: 'Passed my Trinity Grade 5 with distinction!' },
      { name: 'George T.', class: 'Class 9', rating: 5, text: 'Very warm and encouraging teacher.' },
    ],
  },
  {
    id: 11,
    slug: 'sandeep-singh',
    name: 'Sandeep Singh',
    photo: tutorAvatar('SandeepSingh2'),
    qualifications: 'M.Sc. Mathematics, DU; State Board expert',
    subjects: ['Mathematics', 'Physics'],
    experience: 13,
    rating: 4.6,
    reviewCount: 198,
    languages: ['Hindi', 'Punjabi', 'English'],
    hourlyFee: 450,
    modes: ['offline'],
    location: 'Chandigarh',
    verified: false,
    headline: 'Affordable, patient maths coaching for State Board students',
    about:
      'I focus on students who find maths intimidating and need patient, step-by-step guidance in Hindi or Punjabi. My offline batches are small — never more than six students — so everyone gets attention.',
    methodology:
      'Small-batch offline teaching, daily practice notebooks, and monthly parent check-ins.',
    boards: ['State Board', 'CBSE'],
    classes: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
    exams: [],
    availability: ['Mon–Fri 4–7 PM'],
    reviews: [
      { name: 'Harpreet K.', class: 'Class 10', rating: 5, text: 'Failed maths in Class 9, scored 82 in boards. Sir never gave up on me.' },
      { name: 'Manav B.', class: 'Class 12', rating: 4, text: 'Very affordable and genuinely caring teacher.' },
    ],
  },
  {
    id: 12,
    slug: 'nandini-rao',
    name: 'Nandini Rao',
    photo: tutorAvatar('NandiniRao'),
    qualifications: 'M.Sc. Botany; NEET & CUET biology faculty',
    subjects: ['Biology', 'Competitive Exams'],
    experience: 11,
    rating: 4.8,
    reviewCount: 244,
    languages: ['English', 'Kannada', 'Hindi'],
    hourlyFee: 750,
    modes: ['online', 'offline'],
    location: 'Bengaluru',
    verified: true,
    headline: 'Biology that tells a story — for boards, NEET and CUET',
    about:
      'Biology is the story of life, and I teach it that way. My NEET batches focus on high-accuracy MCQ technique while my board batches build deep NCERT understanding. CUET biology aspirants get dedicated domain-pattern practice.',
    methodology:
      'Story-based concept delivery, NCERT mastery drills, weekly MCQ tests with all-India-style analytics.',
    boards: ['CBSE', 'State Board'],
    classes: ['Class 11', 'Class 12'],
    exams: ['NEET', 'CUET'],
    availability: ['Mon 5–7 PM', 'Thu 5–7 PM', 'Sat 4–7 PM'],
    reviews: [
      { name: 'Prajwal H.', class: 'NEET 2025', rating: 5, text: 'Biology was my highest scorer. Ma’am’s stories made NCERT unforgettable.' },
      { name: 'Shreya D.', class: 'Class 12', rating: 4, text: 'Weekly tests kept me consistent all year.' },
    ],
  },
];

export const TESTIMONIALS = [
  { name: 'Aarav Sharma', class: 'Class 12, CBSE', subject: 'Physics', rating: 5, text: 'Found a physics tutor who actually explains the "why" behind every formula. My board pre-boards went from 68 to 91. The demo class booking was super easy.', seed: 'Aarav' },
  { name: 'Diya Patel', class: 'Class 10, ICSE', subject: 'Mathematics', rating: 5, text: 'My tutor never makes me feel silly for asking doubts twice. Maths anxiety is basically gone and I actually enjoy problem sets now.', seed: 'Diya' },
  { name: 'Arnav Gupta', class: 'JEE Aspirant', subject: 'Chemistry', rating: 4, text: 'The reaction mechanisms approach changed everything. Organic chemistry finally makes logical sense instead of being pure memorisation.', seed: 'Arnav' },
  { name: 'Ishita Rao', class: 'Class 11, CBSE', subject: 'Programming', rating: 5, text: 'I built my first game in two months. My tutor reviews my code every week and even taught me how to debug calmly instead of panicking.', seed: 'Ishita' },
  { name: 'Kabir Malhotra', class: 'NEET Dropper', subject: 'Biology', rating: 5, text: 'Diagram-first biology plus weekly MCQ sprints pushed my mock scores up by 120 marks. Genuinely grateful.', seed: 'Kabir' },
  { name: 'Sanya Thomas', class: 'Class 9, State Board', subject: 'Spoken English', rating: 5, text: 'I was terrified of speaking in class. Six months of friendly speaking practice later, I anchored my school annual day.', seed: 'Sanya' },
];

export const FAQS = [
  { q: 'How can I find a tutor?', a: 'Use the search on our homepage or the Find Tutors page. Filter by subject, class, board, location, budget and language. Every tutor profile shows qualifications, experience, reviews and fees so you can compare easily.' },
  { q: 'How can I contact a tutor?', a: 'Open any tutor profile and use "Send Enquiry" to describe what you need, or book a demo class directly. The tutor responds through the platform — your personal contact details stay private.' },
  { q: 'Are online and offline classes available?', a: 'Both. Every tutor lists their teaching modes — some teach online only, some in person, and many offer both. Use the mode filter to see exactly what you want.' },
  { q: 'Can I book a demo class?', a: 'Yes! Every tutor offers a demo class. Open a profile, click "Book Demo", pick a subject, date and time slot, and you will get an instant confirmation. Demo classes are the best way to judge fit before committing.' },
  { q: 'How do I become a tutor?', a: 'Head to the Become a Tutor page and fill the registration form with your qualifications, experience and subjects. Our team reviews every application and verifies credentials before your profile goes live.' },
  { q: 'How are tutors verified?', a: 'We verify identity and qualification documents for every tutor. Tutors that display the verified badge have completed this process. Tutors without the badge are still in review — their profiles are marked clearly.' },
  { q: 'What subjects are available?', a: 'From core academics like maths, physics, chemistry and biology to programming, music, arts and competitive exam preparation for JEE, NEET and CUET. Browse the full list on the Subjects page or homepage.' },
];

export const CITIES = ['New Delhi', 'Mumbai', 'Bengaluru', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Jaipur', 'Lucknow', 'Chandigarh', 'Kochi', 'Online'];

export const LANGUAGES = ['English', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Marathi', 'Bengali', 'Gujarati', 'Punjabi', 'Urdu'];

export const ALL_CLASSES = ['Class 9', 'Class 10', 'Class 11', 'Class 12'];
export const ALL_BOARDS = ['CBSE', 'ICSE', 'State Board'];
export const ALL_EXAMS = ['JEE', 'NEET', 'CUET'];
export const TIME_SLOTS = ['8–9 AM', '9–10 AM', '10–11 AM', '11 AM–12 PM', '12–1 PM', '3–4 PM', '4–5 PM', '5–6 PM', '6–7 PM', '7–8 PM', '8–9 PM'];
