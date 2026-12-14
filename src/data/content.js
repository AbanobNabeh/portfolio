import { asset } from '../lib/asset';
/**
 * All editable content lives here (taken from Abanob's CV).
 * Components only render this data, so updating the site never touches layout code.
 */

export const site = {
  name: 'Abanob Nabeh',
  initials: 'AN',
  role: 'Flutter Developer — Laravel Backend Engineer',
  tagline: 'Flutter Developer & Laravel Backend Engineer',
  intro:
    'I build Flutter apps and the Laravel APIs behind them. FinTech, e-commerce, social and chat.',
  location: 'Cairo, Egypt',
  email: 'abanobnabeeeh@gmail.com',
  phone: '+20 122 866 1021',
  cv: asset('/Abanob-Nabeh-CV.pdf'),
};

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'what-i-do', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'contact', label: 'Contact' },
];

// Words the hero types out, one after another.
export const heroRoles = ['Flutter Developer', 'Laravel Backend Engineer', 'Open-source Author'];

export const stats = [
  { value: 4, suffix: '+', label: 'Years building' },
  { value: 7, suffix: '+', label: 'Projects shipped' },
  { value: 2, suffix: '', label: 'pub.dev packages' },
  { value: 1, suffix: '', label: 'App on Google Play' },
];

export const about = {
  paragraphs: [
    'I’m Abanob — a Flutter developer and Laravel backend engineer based in Cairo. I build cross-platform apps with Flutter & Dart and the secure RESTful APIs that power them with Laravel & PHP.',
    'I’ve delivered real-world products across FinTech, e-commerce, social media and real-time chat, integrating Firebase, Paymob payments, Google Maps and third-party APIs along the way.',
    'I care about clean, maintainable, performance-oriented code — Clean Architecture, SOLID principles and scalable system design — and I publish open-source Flutter packages on pub.dev.',
  ],
  facts: [
    { label: 'Based in', value: 'Cairo, Egypt' },
    { label: 'Education', value: 'B.Sc. Management Information Systems, 2025' },
    { label: 'Languages', value: 'Arabic (native) · English (B1–B2)' },
  ],
  exploring: ['Flutter', 'Laravel', 'Firebase', 'Paymob', 'Bloc · GetX · Provider', 'Clean Architecture'],
};

// "Skills" section — grouped exactly like the CV.
export const whatIDo = [
  {
    icon: 'build',
    title: 'Mobile Development',
    text: 'Cross-platform apps for Android and iOS with responsive, Material-style interfaces and a solid grip on the widget lifecycle.',
    tags: ['Flutter', 'Dart', 'Android', 'iOS', 'Material Design'],
  },
  {
    icon: 'shield',
    title: 'Backend & APIs',
    text: 'Secure RESTful APIs, authentication systems and payment-gateway integration built with Laravel and PHP.',
    tags: ['Laravel', 'PHP', 'REST', 'Auth', 'Paymob'],
  },
  {
    icon: 'pen',
    title: 'State & Architecture',
    text: 'Predictable, testable apps built on Clean Architecture and SOLID principles.',
    tags: ['Bloc', 'Provider', 'GetX', 'MVVM', 'Clean Architecture'],
  },
  {
    icon: 'book',
    title: 'Databases',
    text: 'Relational and local storage for both the server and the device.',
    tags: ['MySQL', 'SQLite', 'Firestore'],
  },
  {
    icon: 'spark',
    title: 'Cloud & Services',
    text: 'Real-time features and user engagement with Firebase.',
    tags: ['Firebase Auth', 'FCM', 'Firebase Storage'],
  },
  {
    icon: 'compass',
    title: 'Tools & Languages',
    text: 'Day-to-day tooling and the languages I write in.',
    tags: ['Git', 'GitHub', 'Postman', 'CI/CD basics', 'Agile', 'Dart', 'PHP', 'JavaScript', 'SQL'],
  },
];

export const projectFilters = ['All', 'Mobile', 'Backend'];

export const projects = [
  {
    id: 'qash',
    title: 'Qash App',
    kind: 'Mobile app',
    summary:
      'FinTech mobile app for digital payments, wallet management and transaction tracking. Clean architecture with scalable state management.',
    tags: ['Flutter', 'Dart', 'Bloc', 'REST APIs', 'Paymob'],
    category: ['Mobile'],
    art: 'wallet',
    links: [
      { label: 'Live demo', href: 'https://qash.freedev.app/' },
      { label: 'GitHub', href: 'https://github.com/AbanobNabeh/qash' },
    ],
  },
  {
    id: 'darkchat',
    title: 'DarkChat',
    kind: 'Mobile app',
    summary:
      'Real-time chat with one-to-one and group messaging on Firebase. Bloc architecture for scalable state management.',
    tags: ['Flutter', 'Firebase', 'Bloc'],
    category: ['Mobile'],
    art: 'shield',
    links: [
      { label: 'GitHub', href: 'https://github.com/AbanobNabeh/DarkChat' },
    ],
  },
  {
    id: 'darkstore',
    title: 'DarkStore',
    kind: 'Mobile app',
    summary:
      'Full e-commerce system with a Flutter app and Laravel backend. Paymob payments and Google Maps store discovery.',
    tags: ['Flutter', 'Laravel', 'Paymob', 'Maps'],
    category: ['Mobile'],
    art: 'wallet',
    links: [
      { label: 'GitHub', href: 'https://github.com/AbanobNabeh/DarkStore' },
    ],
  },
  {
    id: 'iclick',
    title: 'iClick',
    kind: 'Mobile app',
    summary:
      'Social media app with posts, reels, stories and notifications. Powered by a Laravel API and Firebase Cloud Messaging.',
    tags: ['Flutter', 'Laravel', 'FCM'],
    category: ['Mobile'],
    art: 'candle',
    links: [
      { label: 'GitHub', href: 'https://github.com/AbanobNabeh/iClick' },
    ],
  },
  {
    id: 'weather',
    title: 'Weather Plus',
    kind: 'Mobile app · Live on Play Store',
    summary:
      'Weather app with real-time forecasts and geolocation, published on the Google Play Store.',
    tags: ['Flutter', 'REST API', 'Geolocation'],
    category: ['Mobile'],
    art: 'search',
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.abanob.weatherplus' },
    ],
  },
  {
    id: 'qash-api',
    title: 'Qash Backend API',
    kind: 'Backend',
    summary:
      'Scalable backend powering the Qash app: auth, wallet, transactions, admin dashboard and Paymob payment workflows.',
    tags: ['Laravel', 'REST API', 'MySQL', 'JWT Auth', 'Payment Gateway'],
    category: ['Backend'],
    art: 'shield',
    links: [
      { label: 'Live demo', href: 'https://qash.freedev.app/' },
      { label: 'GitHub', href: 'https://github.com/AbanobNabeh/qash-backend' },
    ],
  },
  {
    id: 'iclick-api',
    title: 'iClick API',
    kind: 'Backend',
    summary:
      'Scalable REST API for a social media system with auth, posts, media handling and real-time chat support.',
    tags: ['Laravel', 'REST API'],
    category: ['Backend'],
    art: 'candle',
    links: [
      { label: 'Live API', href: 'https://iclickapi-main-vfl3rp.free.laravel.cloud/' },
      { label: 'GitHub', href: 'https://github.com/AbanobNabeh/iclickAPI' },
    ],
  },
  {
    id: 'darkstore-api',
    title: 'DarkStore API',
    kind: 'Backend',
    summary:
      'Admin dashboard for the DarkStore system with full product, order and user management.',
    tags: ['Laravel', 'Admin Panel', 'MySQL', 'Dashboard UI'],
    category: ['Backend'],
    art: 'wallet',
    links: [
      { label: 'GitHub', href: 'https://github.com/AbanobNabeh/darkstoreapi' },
    ],
  },
];

// Experience + education timeline.
export const journey = [
  {
    when: '2021 – 2025',
    title: 'B.Sc. Management Information Systems',
    text: 'Pharaohs Higher Institute, Giza. Database design, system analysis, programming fundamentals and enterprise information systems.',
  },
  {
    when: '2022',
    title: 'First real-world apps',
    text: 'DarkChat (Flutter + Firebase) and DarkStore (Flutter + Laravel) — chat, e-commerce and payments end to end.',
  },
  {
    when: '2023 – Present',
    title: 'Freelance Flutter & Laravel Engineer',
    text: 'Designing, building and deploying production apps and REST APIs across FinTech, e-commerce, social and chat, with Firebase, Paymob and Google Maps.',
  },
  {
    when: '2024',
    title: 'Published on Google Play',
    text: 'Shipped Weather Plus with live geolocation and API data, and built the iClick social platform.',
  },
  {
    when: '2026',
    title: 'Open source & FinTech',
    text: 'Published paymob_flutter and easy_store on pub.dev and delivered the Qash FinTech platform.',
  },
];

// Open-source packages (shown in the "Open Source" section).
export const posts = [
  {
    id: 'paymob',
    links: [{ label: 'pub.dev', href: 'https://pub.dev/packages/paymob_flutter' }, { label: 'GitHub', href: 'https://github.com/AbanobNabeh/paymob_flutter' }],
    category: 'Flutter package',
    title: 'paymob_flutter',
    date: 'May 2026',
    read: 'pub.dev',
    excerpt: 'A Flutter SDK for the Paymob gateway — card payments in just 3 lines of code.',
    body: [
      'Published on pub.dev to simplify Paymob payment integration for Flutter developers.',
      'It handles the full payment flow for you: authentication, order registration and payment-key generation.',
    ],
  },
  {
    id: 'easystore',
    links: [{ label: 'pub.dev', href: 'https://pub.dev/packages/easy_store' }, { label: 'GitHub', href: 'https://github.com/AbanobNabeh/easy_store' }],
    category: 'Flutter package',
    title: 'easy_store',
    date: 'May 2026',
    read: 'pub.dev',
    excerpt: 'One API for SharedPreferences and SQLite — no more repetitive storage boilerplate.',
    body: [
      'A storage SDK that unifies SharedPreferences and SQLite under a single API.',
      'It supports type-safe key-value storage, full SQLite CRUD and multiple database instances, all from one EasyStore.init() setup.',
    ],
  },
];

export const socials = [
  { id: 'mail', label: 'Email', url: 'mailto:abanobnabeeeh@gmail.com' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/abanobnabeh' },
  { id: 'github', label: 'GitHub', url: 'https://github.com/AbanobNabeh' },
  { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/AbanobNabeeh' },
  { id: 'whatsapp', label: 'WhatsApp', url: 'https://wa.me/201228661021?text=Hi%20Abanob%2C%20I%20want%20to%20discuss%20a%20project' },
];
