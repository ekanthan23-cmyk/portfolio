export const PROFILE = {
  name: 'Kanthan E',
  initials: 'KE',
  role: 'Frontend & Web Developer',
  preferredRole: 'Frontend Developer / Web Developer Intern',
  education: 'B.Tech, Computer Science Engineering',
  university: 'Takshashila University',
  universityLocation: 'Villupuram District, Tamil Nadu',
  highSchool: 'Government Higher Secondary School',
  highSchoolDetails: 'State Board · Villupuram District (2023 – 2024)',
  graduationYear: '2028',
  duration: '2024 – 2028',
  location: 'Villupuram District, Tamil Nadu, India',
  email: 'ekanthan23@gmail.com',
  phoneDisplay: '+91 88257 41169',
  phoneHref: '+918825741169',
  whatsappNumber: '918825741169',
  githubUsername: 'ekanthan23-cmyk',
  githubUrl: 'https://github.com/ekanthan23-cmyk',
  linkedinUrl: 'https://www.linkedin.com/in/kanthan-e-a286bb32b',
  linkedinCertsUrl: 'https://www.linkedin.com/in/kanthan-e-a286bb32b/details/certifications/',
  resumePdfUrl: '/assets/Kanthan_E_Resume.pdf',
  portraitUrl: '/assets/images/headshot-editorial-color.jpg',
  availability: 'Open to Internships & Website Development Opportunities',
  intro:
    'I am Kanthan E, a B.Tech Computer Science Engineering student at Takshashila University (2024–2028). I build clean, responsive websites and practical full-stack web applications using HTML, CSS, JavaScript, React, Node.js, and Python.',
  careerObjective:
    'Seeking a Frontend Developer or Web Developer internship where I can apply my hands-on coding skills, contribute to real-world products, and grow with an engineering team.',
  interests: [
    'Frontend & Responsive Web Design',
    'Full-Stack JavaScript Development',
    'Smart Web & Traffic Systems',
    'Computer Vision with Python',
  ],
  languagesSpoken: ['Tamil – Native', 'English – Fluent', 'Telugu – Intermediate'],
  compensationNote:
    'Open / Negotiable based on internship role and scope (freelance projects from ₹1,000)',
};

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  year: string;
  status: 'Completed' | 'In Progress';
  category: string;
  stack: string[];
  description: string;
  highlights: string[];
  githubUrl: string;
  demoUrl?: string;
}

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'trafficmind-2',
    title: 'TrafficMind 2.0',
    tagline: 'Smart traffic monitoring and congestion analysis web application',
    year: '2026',
    status: 'Completed',
    category: 'Smart System Architecture',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Node.js', 'REST API'],
    description:
      'A web application for viewing traffic conditions, route congestion points, and signal-level flow through a clean, responsive dashboard interface.',
    highlights: [
      'Clean web interface built for quick traffic status overview and monitoring',
      'Modular frontend architecture designed for responsive desktop and mobile viewing',
      'Structured views for congestion insights, junction status, and incident reporting',
      'Ready to connect with live backend data sources and alert workflows',
    ],
    githubUrl: 'https://github.com/ekanthan23-cmyk',
  },
  {
    id: 'e-commerce-website',
    title: 'E-Commerce Website',
    tagline: 'Full-stack online storefront with cart, orders, and inventory admin',
    year: '2025',
    status: 'Completed',
    category: 'Full-Stack Web',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    description:
      'A full-stack online store supporting product browsing, category search, persistent cart management, order placement, and an admin panel for updating inventory.',
    highlights: [
      'Product catalogue with search and category filtering',
      'Persistent shopping cart and quantity updates',
      'Order placement backed by MongoDB and Express REST API',
      'Server-side validation so stock and pricing stay accurate',
    ],
    githubUrl: 'https://github.com/ekanthan23-cmyk',
  },
  {
    id: 'face-scanning-project',
    title: 'Face Scanning Project',
    tagline: 'Real-time face detection and recognition for attendance logging',
    year: '2025',
    status: 'Completed',
    category: 'Python · Computer Vision',
    stack: ['Python', 'OpenCV', 'NumPy', 'face-recognition'],
    description:
      'A Python computer vision application that detects faces from a live camera feed, matches them against registered encodings, and saves timestamped attendance records.',
    highlights: [
      'Live webcam detection with downsampled frame processing for speed',
      'Face encoding registration workflow for new users',
      'Automatic timestamped CSV attendance export',
      'Unknown-face rejection using a configurable confidence threshold',
    ],
    githubUrl: 'https://github.com/ekanthan23-cmyk',
  },
  {
    id: 'study-learning-hub',
    title: 'Study Learning Hub',
    tagline: 'Structured study workspace for organized topic learning',
    year: '2026',
    status: 'In Progress',
    category: 'Web Application',
    stack: ['React', 'Node.js', 'REST API', 'MongoDB'],
    description:
      'A study platform designed to organize any subject into an ordered syllabus with notes, practice exercises, and per-topic progress tracking.',
    highlights: [
      'Organizes topics into ordered study modules',
      'Practice questions with increasing difficulty',
      'Progress tracking saved per subtopic in MongoDB',
      'Clean responsive layout for desktop and mobile study',
    ],
    githubUrl: 'https://github.com/ekanthan23-cmyk',
  },
  {
    id: 'responsive-food-ordering',
    title: 'Responsive Food Ordering Website',
    tagline: 'Mobile-friendly restaurant menu and ordering UI built with Bootstrap 4',
    year: '2024',
    status: 'Completed',
    category: 'Frontend Web',
    stack: ['HTML5', 'CSS3', 'Bootstrap 4', 'JavaScript'],
    description:
      'A responsive food ordering website featured on my resume, enabling visitors to browse menus, explore food categories, and view delivery and payment options cleanly on any screen.',
    highlights: [
      'Fully responsive layout using Bootstrap 4 grid and components',
      'Clear menu categories, featured offers, and navigation flow',
      'Fast static load designed for mobile, tablet, and desktop',
      'Clean UI built with pure HTML5, CSS3, and vanilla JavaScript',
    ],
    githubUrl: 'https://github.com/ekanthan23-cmyk',
  },
];

export interface SkillGroup {
  category: string;
  icon: string;
  skills: string[];
}

export const INITIAL_SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    icon: 'bi-code-slash',
    skills: ['C', 'Python', 'JavaScript'],
  },
  {
    category: 'Frontend Development',
    icon: 'bi-window',
    skills: ['HTML5', 'CSS3', 'Bootstrap 4', 'Tailwind CSS', 'React'],
  },
  {
    category: 'Backend & Databases',
    icon: 'bi-database',
    skills: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'MySQL'],
  },
  {
    category: 'Tools & Core Subjects',
    icon: 'bi-tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Data Structures & Algorithms'],
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
}

export const FREELANCE_SERVICES: ServiceItem[] = [
  {
    id: 'website-dev',
    title: 'Website Development',
    icon: 'bi-globe2',
    description:
      'Clean, fast, mobile-responsive websites built with modern HTML, CSS, JavaScript, and React.',
  },
  {
    id: 'frontend-dev',
    title: 'Frontend Development',
    icon: 'bi-layout-text-window-reverse',
    description:
      'Accurate responsive interfaces, UI fixes, and component development from your layout or brief.',
  },
  {
    id: 'portfolio-site',
    title: 'Personal Portfolio Websites',
    icon: 'bi-person-badge',
    description:
      'Custom student, developer, or creator portfolios with resume preview, projects, and working contact links.',
  },
  {
    id: 'business-site',
    title: 'Business Websites',
    icon: 'bi-building',
    description:
      'Trustworthy informational websites for small businesses, shops, and local services ready for mobile visitors.',
  },
  {
    id: 'basic-ecommerce',
    title: 'Basic E-Commerce Websites',
    icon: 'bi-cart3',
    description:
      'Product listing catalogs, category filters, shopping cart state, and order inquiry flows.',
  },
  {
    id: 'custom-web',
    title: 'Custom Website Development',
    icon: 'bi-sliders',
    description:
      'Tailored web apps, college project builds, or custom landing pages matched to your requirements.',
  },
];

export const CERTIFICATES = [
  { title: 'JavaScript Algorithms and Data Structures', issuer: 'freeCodeCamp', year: '2025' },
  { title: 'React Front End Development', issuer: 'Self-paced coursework', year: '2025' },
  { title: 'Node.js and Express Essentials', issuer: 'Self-paced coursework', year: '2025' },
  { title: 'MongoDB Basics', issuer: 'Self-paced coursework', year: '2025' },
  { title: 'Git and GitHub Workflow', issuer: 'Self-paced coursework', year: '2025' },
  { title: 'Responsive Web Design', issuer: 'freeCodeCamp', year: '2024' },
  { title: 'Python Programming Fundamentals', issuer: 'Self-paced coursework', year: '2024' },
];

export interface ActivityEntry {
  id: string;
  action: string;
  detail: string;
  dateIso: string;
}

export const WHATSAPP_URL = (customMessage?: string) => {
  const text =
    customMessage ||
    'Hi Kanthan, I visited your portfolio and would like to discuss a project or opportunity.';
  return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(text)}`;
};
