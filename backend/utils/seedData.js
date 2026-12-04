const Profile = require('../models/Profile');
const Skill = require('../models/Skill');
const Project = require('../models/Project');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const Service = require('../models/Service');
const SiteSettings = require('../models/SiteSettings');

const initialProfile = {
  fullName: 'Salman Faris',
  role: 'Full Stack MERN Stack Developer',
  heroHeading: 'Building Digital Experiences That Make an Impact.',
  rotatingRoles: [
    'Full Stack Developer',
    'MERN Stack Developer',
    'Creative Web Developer',
    'Problem Solver',
  ],
  shortIntro:
    'I am Salman Faris, a passionate Full Stack MERN Stack Developer interested in creating modern, responsive, and user-friendly web applications. I enjoy transforming ideas into functional digital experiences using modern web technologies. I focus on clean code, creative UI design, performance, and continuous learning.',
  biography:
    'I am Salman Faris from Koppam, Kerala, India. With an academic background in B.A. Sociology from the University of Calicut and dedicated technical training in Web Development from GCE Perinthalmanna, I combine human-centered perspective with full-stack engineering. During my 2-month internship at GlobaOne, Kakkanad, I gained hands-on experience building real-world web interfaces and full-stack workflows.',
  careerObjective:
    'To become a skilled Full Stack Developer and build impactful, scalable web applications.',
  mainInterest: 'Full Stack Web Development',
  interests: [
    'Full Stack Web Development',
    'UI/UX Engineering',
    'RESTful API Architecture',
    'Scalable Web Applications',
    'Continuous Learning',
  ],
  location: 'Koppam, Kerala, India',
  email: '',
  phone: '',
  availabilityText: 'Open to Full-Stack Opportunities & Collaborations',
  profileImageUrl: '',
  resumeUrl: '',
  resumeFileName: '',
  socialLinks: {
    github: '',
    linkedin: '',
    twitter: '',
    instagram: '',
    website: '',
  },
};

const initialSkills = [
  // Frontend
  { name: 'HTML5', category: 'Frontend', proficiency: null, iconKey: 'code', description: 'Semantic markup and accessible web structure', order: 1 },
  { name: 'CSS3', category: 'Frontend', proficiency: null, iconKey: 'palette', description: 'Modern layouts, Flexbox, Grid, and responsive styling', order: 2 },
  { name: 'JavaScript', category: 'Frontend', proficiency: null, iconKey: 'braces', description: 'ES6+, asynchronous programming, and DOM manipulation', order: 3 },
  { name: 'React.js', category: 'Frontend', proficiency: null, iconKey: 'atom', description: 'Component-driven UIs, hooks, routing, and state management', order: 4 },
  { name: 'Bootstrap', category: 'Frontend', proficiency: null, iconKey: 'layout', description: 'Rapid responsive UI development with utility grids', order: 5 },
  { name: 'Tailwind CSS', category: 'Frontend', proficiency: null, iconKey: 'wind', description: 'Utility-first styling for custom modern design systems', order: 6 },
  { name: 'Responsive Web Design', category: 'Frontend', proficiency: null, iconKey: 'smartphone', description: 'Fluid layouts crafted across mobile, tablet, and desktop', order: 7 },

  // Backend
  { name: 'Node.js', category: 'Backend', proficiency: null, iconKey: 'server', description: 'Event-driven server-side JavaScript runtime', order: 8 },
  { name: 'Express.js', category: 'Backend', proficiency: null, iconKey: 'cpu', description: 'Modular backend routing, middleware, and API architecture', order: 9 },
  { name: 'REST APIs', category: 'Backend', proficiency: null, iconKey: 'network', description: 'Clean HTTP endpoints, validation, and structured responses', order: 10 },
  { name: 'Authentication', category: 'Backend', proficiency: null, iconKey: 'shield', description: 'JWT tokens, bcrypt password hashing, and protected routes', order: 11 },
  { name: 'CRUD Operations', category: 'Backend', proficiency: null, iconKey: 'database', description: 'Full create, read, update, and delete workflows with validation', order: 12 },

  // Database
  { name: 'MongoDB', category: 'Database', proficiency: null, iconKey: 'database', description: 'NoSQL document modeling, indexing, and Mongoose schemas', order: 13 },
  { name: 'MySQL', category: 'Database', proficiency: null, iconKey: 'table', description: 'Relational database design and structured SQL querying', order: 14 },

  // Tools
  { name: 'Git', category: 'Tools', proficiency: null, iconKey: 'git-branch', description: 'Version control, branching, and collaborative workflows', order: 15 },
  { name: 'GitHub', category: 'Tools', proficiency: null, iconKey: 'github', description: 'Repository hosting, pull requests, and project tracking', order: 16 },
  { name: 'VS Code', category: 'Tools', proficiency: null, iconKey: 'terminal', description: 'Primary development environment and debugging toolkit', order: 17 },
  { name: 'Postman', category: 'Tools', proficiency: null, iconKey: 'send', description: 'API endpoint testing, environments, and payload verification', order: 18 },
  { name: 'Vercel', category: 'Tools', proficiency: null, iconKey: 'triangle', description: 'Fast frontend deployments and preview pipelines', order: 19 },
  { name: 'Render', category: 'Tools', proficiency: null, iconKey: 'cloud', description: 'Managed backend web services and cloud hosting', order: 20 },
];

const initialProjects = [
  {
    title: 'I CLOUDS – E-commerce Clothing Website',
    slug: 'i-clouds-ecommerce-clothing-website',
    shortDescription:
      'Full-featured clothing e-commerce platform built with React.js, Node.js, Express.js, and MongoDB.',
    description:
      'I CLOUDS is a modern full-stack e-commerce clothing platform designed for seamless apparel browsing, cart management, and order workflows. Built on the MERN stack, it connects a responsive React.js storefront with a structured Node.js/Express.js REST API and MongoDB product & order collections.',
    category: 'MERN Stack',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: [
      'Dynamic product catalog with category filtering',
      'Shopping cart and checkout flow',
      'REST API backed by MongoDB & Express.js',
    ],
    thumbnailUrl: '/uploads/images/project-iclouds.svg',
    githubUrl: '',
    liveUrl: '',
    featured: true,
    status: 'Completed',
    order: 1,
  },
  {
    title: 'Seva Market Price – Local Services Marketplace',
    slug: 'seva-market-price-local-services-marketplace',
    shortDescription:
      'MERN Stack local services marketplace featuring service booking, worker management, and admin controls.',
    description:
      'Seva Market Price connects customers with local service providers through transparent pricing and streamlined booking. The platform includes dedicated service discovery, service booking workflows, worker management, and an integrated admin management dashboard powered by the MERN stack.',
    category: 'MERN Stack',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: [
      'End-to-end service booking workflow',
      'Worker profile and availability management',
      'Centralized admin management panel',
    ],
    thumbnailUrl: '/uploads/images/project-seva.svg',
    githubUrl: '',
    liveUrl: '',
    featured: true,
    status: 'Completed',
    order: 2,
  },
  {
    title: 'Kallingal Rental Cars – Car Rental Management Website',
    slug: 'kallingal-rental-cars-management-website',
    shortDescription:
      'MERN Stack car rental platform with dynamic vehicle management, booking system, and admin dashboard.',
    description:
      'Kallingal Rental Cars is a full-stack vehicle rental management web application. Customers can browse available vehicles, inspect specifications, and submit bookings, while administrators manage fleet inventory, pricing, and reservations from a dedicated dashboard.',
    category: 'Full Stack',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: [
      'Dynamic vehicle inventory & fleet management',
      'Real-time booking request system',
      'Dedicated admin operations dashboard',
    ],
    thumbnailUrl: '/uploads/images/project-kallingal.svg',
    githubUrl: '',
    liveUrl: '',
    featured: true,
    status: 'Completed',
    order: 3,
  },
  {
    title: 'Fresh-Hub – Grocery and Vegetable Shopping Website',
    slug: 'fresh-hub-grocery-vegetable-shopping',
    shortDescription:
      'MERN Stack online grocery and vegetable marketplace with product management, categories, and shopping UI.',
    description:
      'Fresh-Hub delivers a clean and intuitive online grocery and fresh produce shopping experience. Engineered with the MERN stack, it supports category-based browsing, product management, cart updates, and responsive mobile-first layouts.',
    category: 'MERN Stack',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: [
      'Structured grocery & vegetable categories',
      'Dynamic product management CRUD APIs',
      'Clean and responsive shopping interface',
    ],
    thumbnailUrl: '/uploads/images/project-freshhub.svg',
    githubUrl: '',
    liveUrl: '',
    featured: false,
    status: 'Completed',
    order: 4,
  },
  {
    title: 'Diet Coke Website Clone',
    slug: 'diet-coke-website-clone',
    shortDescription:
      'Interactive brand landing page clone crafted with HTML, CSS, and vanilla JavaScript.',
    description:
      'A high-contrast, responsive brand website clone inspired by Diet Coke, built from scratch using semantic HTML5, modern CSS3 styling, and interactive JavaScript DOM enhancements.',
    category: 'Frontend',
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    highlights: [
      'Pixel-focused brand visual hierarchy',
      'Interactive UI transitions using JavaScript',
      'Responsive layout across screen sizes',
    ],
    thumbnailUrl: '/uploads/images/project-dietcoke.svg',
    githubUrl: '',
    liveUrl: '',
    featured: false,
    status: 'Completed',
    order: 5,
  },
  {
    title: 'YouTube UI Clone',
    slug: 'youtube-ui-clone',
    shortDescription:
      'Clean responsive video platform interface clone crafted with HTML5 and CSS3.',
    description:
      'A structured frontend recreation of the YouTube interface built using HTML5 and CSS3, showcasing multi-column video grids, sidebar navigation layout, header search bar, and responsive breakpoints.',
    category: 'Frontend',
    techStack: ['HTML5', 'CSS3'],
    highlights: [
      'CSS Grid & Flexbox video feed layout',
      'Sidebar and sticky header architecture',
      'Clean semantic HTML5 markup',
    ],
    thumbnailUrl: '/uploads/images/project-youtube.svg',
    githubUrl: '',
    liveUrl: '',
    featured: false,
    status: 'Completed',
    order: 6,
  },
];

const initialExperience = [
  {
    company: 'GlobaOne',
    location: 'Kakkanad',
    position: 'Web Development Intern',
    duration: '2 Months',
    status: 'Completed',
    description:
      'Completed a 2-month intensive internship focused on practical web development workflows, responsive UI implementation, and collaborative full-stack engineering practices.',
    responsibilities: [
      'Built responsive frontend components and clean user interfaces',
      'Worked on REST API integration and full-stack feature development',
      'Applied Git version control and collaborative code practices',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Node.js', 'MongoDB'],
    order: 1,
  },
];

const initialEducation = [
  {
    institution: 'GCE Perinthalmanna',
    title: 'Web Development Course',
    type: 'Training',
    duration: 'Completed',
    status: 'Completed',
    description:
      'Comprehensive hands-on technical training covering frontend engineering, backend APIs, database modeling, and full-stack MERN application development.',
    credentialUrl: '',
    order: 1,
  },
  {
    institution: 'University of Calicut',
    title: 'B.A. Sociology',
    type: 'Education',
    duration: 'Completed',
    status: 'Completed',
    description:
      'Undergraduate degree developing strong analytical thinking, communication, research discipline, and human-centered problem solving.',
    credentialUrl: '',
    order: 2,
  },
];

const initialServices = [
  {
    title: 'Full Stack Web Development',
    description:
      'End-to-end MERN stack applications engineered with clean architecture, scalable APIs, and responsive user interfaces.',
    iconKey: 'layers',
    features: ['MongoDB & Express Architecture', 'React.js Frontend', 'JWT Auth & Admin CMS'],
    isActive: true,
    order: 1,
  },
  {
    title: 'Frontend Development',
    description:
      'Interactive, accessible, and visually refined interfaces built with React.js, Tailwind CSS, and modern animations.',
    iconKey: 'layout',
    features: ['React.js SPAs', 'Tailwind CSS Systems', 'Smooth Micro-interactions'],
    isActive: true,
    order: 2,
  },
  {
    title: 'Backend Development',
    description:
      'Robust RESTful APIs, authentication pipelines, and structured database schemas with Node.js, Express.js, and MongoDB/MySQL.',
    iconKey: 'server',
    features: ['REST API Design', 'Secure Authentication', 'Database Modeling'],
    isActive: true,
    order: 3,
  },
  {
    title: 'Responsive Website Design',
    description:
      'Pixel-conscious designs that adapt effortlessly across desktop, laptop, tablet, and mobile viewports.',
    iconKey: 'smartphone',
    features: ['Mobile-First Layouts', 'Cross-Browser Polish', 'Fluid Typography'],
    isActive: true,
    order: 4,
  },
  {
    title: 'E-commerce Website Development',
    description:
      'Custom online storefronts with product management, dynamic categories, shopping carts, and admin dashboards.',
    iconKey: 'shopping-bag',
    features: ['Product & Category Catalogs', 'Cart & Order Workflows', 'Admin Inventory Control'],
    isActive: true,
    order: 5,
  },
  {
    title: 'Website Maintenance',
    description:
      'Continuous performance tuning, UI updates, bug resolution, and feature enhancements for existing web platforms.',
    iconKey: 'wrench',
    features: ['Performance Optimization', 'Bug Fixes & Refactors', 'Content & Feature Updates'],
    isActive: true,
    order: 6,
  },
];

async function seedInitialPortfolioData() {
  const [
    profileCount,
    skillCount,
    projectCount,
    experienceCount,
    educationCount,
    serviceCount,
    settingsCount,
  ] = await Promise.all([
    Profile.countDocuments(),
    Skill.countDocuments(),
    Project.countDocuments(),
    Experience.countDocuments(),
    Education.countDocuments(),
    Service.countDocuments(),
    SiteSettings.countDocuments(),
  ]);

  const tasks = [];
  if (profileCount === 0) tasks.push(Profile.create(initialProfile));
  if (skillCount === 0) tasks.push(Skill.insertMany(initialSkills));
  if (projectCount === 0) tasks.push(Project.insertMany(initialProjects));
  if (experienceCount === 0) tasks.push(Experience.insertMany(initialExperience));
  if (educationCount === 0) tasks.push(Education.insertMany(initialEducation));
  if (serviceCount === 0) tasks.push(Service.insertMany(initialServices));
  if (settingsCount === 0) tasks.push(SiteSettings.create({}));

  if (tasks.length > 0) {
    await Promise.all(tasks);
    console.log('Seeded initial portfolio collections into MongoDB.');
  }
}

module.exports = {
  seedInitialPortfolioData,
  initialProfile,
  initialSkills,
  initialProjects,
  initialExperience,
  initialEducation,
  initialServices,
};
