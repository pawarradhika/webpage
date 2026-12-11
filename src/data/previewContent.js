export const PREVIEW_PLANS = [
  {
    id: 'preview-basic',
    name: 'Basic Plan',
    tagline: 'Essential Guidance',
    price: 1999,
    description:
      'Complete foundational counselling, college shortlisting, document readiness, and CAP round support.',
    isPopular: false,
    features: [
      'CAP Registration Guidance',
      'Personalized College List & Suggestions',
      'Complete Counselling Guidance',
      'Branch & College Analysis',
      'Option Form Filling Guidance',
      'Live Mentorship Sessions',
      '24/7 Chat Support',
      'Document Checklist & Admission Support',
      'CAP Round Support',
      'Personal Mentor Support',
      'ACAP / Institutional Round Tips',
    ],
  },
  {
    id: 'preview-premium',
    name: 'Premium Plan',
    tagline: 'Advanced Support + Expert Guidance',
    price: 2999,
    description:
      'Priority 1-on-1 mentorship, deep college comparison, scholarship guidance, and end-to-end CAP & spot round support.',
    isPopular: true,
    features: [
      'All features from Basic Plan',
      'Personalized College Recommendations',
      'Priority 1-on-1 Expert Counselling',
      'Detailed College & Placement Comparison',
      'Admission & Additional Form Filling Support',
      'Scholarship & Fee Waiver Guidance (TFWS / MahaDBT)',
      'Priority Support via Dedicated Mentor',
    ],
  },
];

export const PREVIEW_ALUMNI = [
  {
    id: 'al-1',
    name: 'Rohit Patil',
    college: 'VJTI, Mumbai',
    course: 'Computer Engineering',
    graduationYear: 2025,
    story: "NextOrbit's guidance was spot on! Helped me get into VJTI with the right branch.",
    rating: 5,
    image: '/images/alumni-rohit.jpg',
  },
  {
    id: 'al-2',
    name: 'Sneha More',
    college: 'SPIT, Mumbai',
    course: 'Information Technology',
    graduationYear: 2025,
    story: 'The team was always available for doubts and supported me throughout the CAP rounds.',
    rating: 5,
    image: '/images/alumni-sneha.jpg',
  },
  {
    id: 'al-3',
    name: 'Aditya Deshmukh',
    college: 'COEP, Pune',
    course: 'Mechanical Engineering',
    graduationYear: 2024,
    story: 'Very professional and helpful. Got into COEP with the branch I wanted!',
    rating: 5,
    image: '/images/alumni-aditya.jpg',
  },
  {
    id: 'al-4',
    name: 'Priya Kulkarni',
    college: 'PICT, Pune',
    course: 'Computer Engineering',
    graduationYear: 2025,
    story: 'From option form ordering to document verification, NextOrbit made CAP rounds stress-free.',
    rating: 5,
    image: '/images/alumni-priya.jpg',
  },
  {
    id: 'al-5',
    name: 'Karan Joshi',
    college: 'DJSCE, Mumbai',
    course: 'Artificial Intelligence & Data Science',
    graduationYear: 2025,
    story: 'Their college comparison and spot round alerts helped me upgrade to my dream Mumbai college.',
    rating: 5,
    image: '/images/alumni-rohit.jpg',
  },
  {
    id: 'al-6',
    name: 'Tanvi Sawant',
    college: 'VIT, Pune',
    course: 'Information Technology',
    graduationYear: 2024,
    story: 'Clear, honest advice with zero false promises. Best decision during MHT-CET counselling!',
    rating: 5,
    image: '/images/alumni-sneha.jpg',
  },
];

export const PREVIEW_TOP_COLLEGES = [
  { id: 'c-1', shortName: 'VJTI', name: 'Veermata Jijabai Technological Institute', location: 'Mumbai' },
  { id: 'c-2', shortName: 'COEP', name: 'COEP Technological University', location: 'Pune' },
  { id: 'c-3', shortName: 'SPIT', name: 'Sardar Patel Institute of Technology', location: 'Mumbai' },
  { id: 'c-4', shortName: 'PICT', name: 'Pune Institute of Computer Technology', location: 'Pune' },
  { id: 'c-5', shortName: 'DJSCE', name: 'Dwarkadas J. Sanghvi College of Engineering', location: 'Mumbai' },
];

export const PREVIEW_FAQS = [
  {
    id: 'f-1',
    question: 'How does the MHT-CET admission and counselling process work?',
    answer:
      'MHT-CET admission is conducted through the Centralized Admission Process (CAP) managed by the State Common Entrance Test Cell, Maharashtra. Students who qualify for the entrance examination can participate in counselling by registering online, completing document verification, checking the provisional merit list, filling in their preferred colleges and courses, and participating in seat allotment rounds.',
    category: 'Entrance Exams & Counselling',
  },
  {
    id: 'f-2',
    question: 'How does our College Predictor help students find suitable colleges?',
    answer:
      'Our College Predictor helps students identify potential colleges based on their entrance examination performance, percentile or score, category, preferred state or city, desired course, and budget.',
    category: 'College Predictor',
  },
  {
    id: 'f-3',
    question: 'What are the documents required for admission?',
    answer:
      'Key documents include your Entrance Exam Scorecard, 10th & 12th Marksheets and Passing Certificates, Domicile/Nationality Certificate, Transfer/Leaving Certificate, Aadhaar Card, Passport-size Photos, and applicable Caste, Caste Validity, Non-Creamy Layer, or Income Certificates.',
    category: 'Documents',
  },
  {
    id: 'f-4',
    question: 'What are the charges for counselling?',
    answer:
      'We offer two transparent one-time plans: Plan 1 (Basic Plan) at ₹1,999 for complete CAP round guidance, personalized college lists, and option form support; and Plan 2 (Premium Plan) at ₹2,999 which adds priority 1-on-1 expert mentorship, detailed college comparison, scholarship guidance, and spot round support.',
    category: 'Pricing & Payments',
  },
  {
    id: 'f-5',
    question: 'How do I join the WhatsApp group?',
    answer:
      'Click any "Join WhatsApp Group" button on the Home, Services, or Contact page to submit your community invite request.',
    category: 'Counselling',
  },
  {
    id: 'f-6',
    question: 'How can students check previous years’ college cutoffs?',
    answer:
      'Students can explore previous years’ college cutoffs through our website by selecting their entrance examination, course, college, and admission category. Our platform provides historical cutoff information to help students understand admission trends and compare colleges based on their percentile or score. These cutoffs are useful for planning preferences, but they do not guarantee admission in future counselling rounds.',
    category: 'College Cutoffs & Admission Guidance',
  },
];
