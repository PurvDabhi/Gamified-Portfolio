
import { Project, Skill, Achievement } from './types';

export const PROFILE_DATA = {
  name: "Purv Dabhi",
  location: "Morbi, India",
  phone: "+91 8780430768",
  email: "purvmdabhi@gmail.com",
  linkedin: "https://linkedin.com/in/purv-dabhi",
  github: "https://github.com/PurvDabhi",
  summary: "Computer Engineering student from Marwadi University with hands-on experience in web development and UI/UX design, specializing in creating intuitive, visually refined digital experiences. Proficient in tools such as Figma, Affinity Designer, Photoshop, and Illustrator, with a strong focus on interaction design, visual systems, and creative problem-solving. Skilled in blending design thinking with modern web technologies and emerging AI-driven workflows to build scalable, user-centered products, while actively exploring the intersection of technology, design, and management-driven innovation.",
  strengths: [
    "Strong analytical and troubleshooting ability",
    "Effective written and verbal communication",
    "Documentation & process management",
    "Quick adaptability to new platforms and tools",
    "Collaborative teamwork and proactive problem-solving"
  ],
  hobbies: [
    { name: "Game Design Analysis", desc: "Actively analyze gameplay mechanics, progression systems, and player engagement across indie and AAA games." },
    { name: "UI/UX Exploration", desc: "Studying UI patterns, feedback systems, and navigation flows in modern games and web applications." },
    { name: "Visual Style Adaptation", desc: "Observing and adapting visual styles from games and animation for UI and prototype design." }
  ],
  education: [
    {
      degree: "B.Tech, Computer Engineering",
      institution: "Marwadi University",
      period: "09/2022 - 09/2026",
      location: "Rajkot, India",
      details: "Core coursework: Web Development, UI/UX Design, Databases, Networks, Game Development, Cloud Computing, AI, and Machine Learning."
    }
  ],
  experience: [
    {
      role: "WordPress Developer & UI/UX Designer Intern",
      company: "Augmetic Infiniti LLP",
      period: "09/2024 - Present",
      location: "Ahmedabad, Gujarat",
      details: "Designed and developed responsive, production-ready WordPress websites with custom themes and plugins tailored to client requirements. Optimized WooCommerce product layouts and checkout flows to enhance usability and improve overall customer experience. Implemented custom functionalities and performance enhancements beyond default templates, ensuring scalable and maintainable solutions. Additionally, created UI/UX wireframes, high-fidelity prototypes, and interaction flows using Figma and Affinity Designer, collaborating closely with senior team members to review designs, test responsiveness, and maintain UI consistency across devices."
    }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: 'eventhive',
    title: 'EventHive',
    category: 'Event Platform',
    description: 'Full-stack event booking platform with secure payments, real-time seat tracking, and QR-based tickets.',
    date: '01/2026',
    tags: ['MERN', 'Payments', 'Real-time'],
    xp: 1000,
    link: { url: 'https://eventhivev2.onrender.com', type: 'live' }
  },
  {
    id: 'property-vacant',
    title: 'Property Vacant',
    category: 'WordPress Development',
    description: 'Theme customization, responsive layouts, and content structuring for property management platform.',
    date: '12/2025',
    tags: ['WordPress', 'Responsive', 'Theme'],
    xp: 920,
    link: { url: 'https://propertyvacant.com/', type: 'live' }
  },
  {
    id: 'hdl-world-food',
    title: 'HDL World Food',
    category: 'WordPress Development',
    description: 'Custom pages and UI alignment with brand identity for food industry client.',
    date: '11/2025',
    tags: ['WordPress', 'Custom Pages', 'Branding'],
    xp: 900,
    link: { url: 'https://hdlworldfood.com/', type: 'live' }
  },
  {
    id: 'aaa-pramukh-group',
    title: 'AAA Pramukh Group',
    category: 'WordPress Development',
    description: 'Dynamic content sections and navigation optimization for real estate group.',
    date: '10/2025',
    tags: ['WordPress', 'Dynamic Content', 'Navigation'],
    xp: 890,
    link: { url: 'https://aaa.pramukhgroupgandhinagar.com/', type: 'live' }
  },
  {
    id: 'spirit-chemtech',
    title: 'Spirit Chemtech',
    category: 'Design Testing',
    description: 'UI consistency checks and responsiveness testing for chemical industry website.',
    date: '12/2025',
    tags: ['Testing', 'UI Review', 'QA'],
    xp: 850,
    link: { url: 'https://spiritchemtech.com/', type: 'live' }
  },
  {
    id: 'vikalp',
    title: 'Vikalp B2B',
    category: 'Marketplace Design',
    description: 'Marketplace flows, buyer-seller dashboards, and scalable B2B interface design.',
    date: '12/2025',
    tags: ['Figma', 'System Design', 'B2B'],
    xp: 980,
    link: { url: 'https://www.figma.com/proto/11HIgwjufnNepKGkWo8FQA/Vikalp?page-id=0%3A1?node-id=11-11', type: 'figma' }
  },
  {
    id: 'mantavya-news',
    title: 'Mantavya News',
    category: 'News Portal',
    description: 'Improved typography, content hierarchy, and modern news layout redesign.',
    date: '12/2025',
    tags: ['UI/UX', 'Redesign', 'News'],
    xp: 890,
    link: { url: 'https://www.figma.com/design/McRqStgrMOJe68FR39yr1J', type: 'figma' }
  },
  {
    id: 'ev-product-page',
    title: 'Ev Product Page',
    category: 'Product Page Design',
    description: 'Designed a product page in Figma with a clean, modern layout and interactive elements.',
    date: '11/2025',
    tags: ['Design', 'Product', 'UX'],
    xp: 940,
    link: { url: 'https://www.figma.com/proto/6cbqTxR0PECwymRhIA6KTn/EV-Product-Page?page-id=1669%3A162202&node-id=601-9&p=f&viewport=25%2C40%2C0.57&t=ofFHQW0Nj4yoFMhb-1&scaling=scale-down&content-scaling=fixed', type: 'figma' }
  },
  {
    id: 'carousel-slider',
    title: 'Carousel Slider',
    category: 'Figma Prototype',
    description: 'Made a carousel slider prototype in Figma with smooth transitions and interactive elements.',
    date: '10/2025',
    tags: ['Figma', 'Product', 'Carousel'],
    xp: 970,
    link: { url: 'https://www.figma.com/design/dashboard-ecommerce', type: 'figma' }
  },
  {
    id: 'mediahub',
    title: 'MediaHub',
    category: 'CMS Platform',
    description: 'Implemented role-based access control (RBAC) and platform configuration. Managed user structures and permission layers.',
    date: '08/2025',
    tags: ['RBAC', 'Backend', 'CMS'],
    xp: 910,
    link: { url: 'https://github.com/PurvDabhi/MediaHub', type: 'github' }
  },
  {
    id: 'tour-web',
    title: 'Tour Web',
    category: 'Dashboard',
    description: 'Created a professional multi-page dashboard with structured layouts, reusable components, and a scalable design system.',
    date: '08/2025',
    tags: ['Dashboard', 'UI System', 'Interactive'],
    xp: 870,
    link: { url: 'https://www.figma.com/design/5YNd1ZeSZN5E8EnKCLAhro/TOUR_WEB?node-id=0-1&t=e1ZfVUB1DkO9nRgF-1', type: 'figma' }
  },
  {
    id: 'autotestify',
    title: 'Autotestify',
    category: 'Automation Ops',
    description: 'Built an automation framework using Python + Selenium. Implemented comprehensive reporting and validation processes.',
    date: '05/2025',
    tags: ['Python', 'Selenium', 'QA'],
    xp: 920,
    link: { url: 'https://github.com/PurvDabhi/Autotestify', type: 'github' }
  },
  {
    id: 'task-management-app',
    title: 'Task Management App',
    category: 'Full-Stack App',
    description: 'Full-Stack To-Do app with secure authentication and data filtering. Applied MongoDB and API integration.',
    date: '04/2025',
    tags: ['MERN', 'Auth', 'MongoDB'],
    xp: 880,
    link: { url: 'https://github.com/PurvDabhi/Task-Management-App', type: 'github' }
  },
  {
    id: 'hoyolab-clone',
    title: 'Hoyolab Clone',
    category: 'Figma Design',
    description: 'Designed a mobile UI clone of Hoyolab in Figma with attention to detail and interactive elements.',
    date: '07/2025',
    tags: ['Figma', 'Mobile Design', 'Clone'],
    xp: 880,
    link: { url: 'https://www.figma.com/design/McRqStgrMOJe68FR39yr1J/Hoyolab-Redesign?node-id=0-1&t=qzFNOwdWcpEARjT3-1', type: 'github' }
  },
  
  {
    id: 'chaturanga',
    title: 'Chaturanga',
    category: 'Multiplayer Engine',
    description: 'Developed a scalable backend with Node.js & Socket.IO for live synchronization. Handled server maintenance and real-time troubleshooting.',
    date: '01/2025',
    tags: ['Node.js', 'Socket.IO', 'Real-time'],
    xp: 950,
    link: { url: 'https://github.com/PurvDabhi/Online-Multiplayer-Game--Chess-Chaturanga-', type: 'github' }
  },
  {
    id: 'hero-landing-page',
    title: 'Hero Landing Page',
    category: 'Hero Page Design',
    description: 'Made a hero landing page in Figma with a clean, modern design and interactive elements.',
    date: '12/2024',
    tags: ['Hero', 'Landing Page', 'Dashboard'],
    xp: 960,
    link: { url: 'https://www.figma.com/proto/7h6DROhAIDIUPg5F8PRpdI/Hero-Landing-Page?page-id=0%3A1&node-id=1-2&p=f&viewport=50%2C25%2C0.65&t=KPLp3gOlg2RDyyvm-1&scaling=min-zoom&content-scaling=fixed', type: 'figma' }
  },
  {
    id: 'pokedex',
    title: 'Pokedex',
    category: 'Web Application',
    description: 'Developed a full-stack MERN Pokedex application with dynamic React frontend to fetch and filter data from a custom API.',
    date: '01/2024',
    tags: ['React', 'MERN', 'API'],
    xp: 850,
    link: { url: 'https://github.com/PurvDabhi/Pokedex', type: 'github' }
  }
];

export const SKILLS: Skill[] = [
  { name: 'UI/UX Design', level: 95, category: 'Design' },
  { name: 'Figma/Affinity', level: 98, category: 'Design' },
  { name: 'React/MERN', level: 90, category: 'Tech' },
  { name: 'WordPress/PHP', level: 88, category: 'Tech' },
  { name: 'Python/Selenium', level: 85, category: 'Tech' },
  { name: 'AI/ML', level: 82, category: 'Tech' }
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: '1', title: 'AWS Data Engineering', description: 'Big Data Pipeline Specialist', unlocked: true, link: 'https://drive.google.com/file/d/1z1MdSn7EBtJCiCotxVc57mq5NzfDPp26/view' },
  { id: '2', title: 'AWS Cloud Foundations', description: 'Cloud Infrastructure Architect', unlocked: true, link: 'https://drive.google.com/file/d/13T9kqWEXTAQqdhNWplL24TJ1Hea054CR/view' },
  { id: '3', title: 'Enterprise Data Science', description: 'Gained practical insights into data science workflows', unlocked: true, link: 'https://drive.google.com/file/d/1cTfdRA6q-sqT15NTbopwxv18XwUAN_n3/view' },
  { id: '4', title: 'Laravel Pro', description: 'Infosys MVC Framework Training', unlocked: true, link: 'https://drive.google.com/file/d/1f0gE7MSUzQCOrp0Z4aZ1hnuAU1CLnIuW/view' }
];
