import profileImg from '../assets/vithu1.png'
export const profile = {
  name: 'Vithushayini Shandrasegaran',
  role: 'Software Engineer',
  photo: profileImg,
  photoAlt: 'Portrait of Vithushayini Shandrasegaran',
  email: 'vithushayini2000@gmail.com',
  location: 'Sri Lanka',
  intro:
    'I build user-friendly web experiences with clean architecture, practical design, and reliable performance.',
  about:
    'I am a software engineer focused on building modern interfaces and scalable front-end systems. I enjoy turning ideas into polished products and collaborating closely with teams to ship useful software.',
  socials: {
    github: 'https://github.com/',
    linkedin: 'https://www.linkedin.com/',
    gitlab: 'https://gitlab.com/',
  },
}

export const skillGroups = [
  {
    title: 'Frontend',
    items: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    title: 'Backend & Data',
    items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'MySQL'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma'],
  },
]

export const experiences = [
  {
    role: 'Software Engineer',
    company: 'Tech Studio',
    duration: '2024 - Present',
    highlights: [
      'Built responsive React modules for internal workflow products.',
      'Reduced UI load time by optimizing components and asset strategy.',
      'Collaborated with design and QA to ship polished releases.',
    ],
  },
  {
    role: 'Associate Developer',
    company: 'Digital Solutions Team',
    duration: '2022 - 2024',
    highlights: [
      'Implemented reusable UI libraries for faster development cycles.',
      'Integrated API services and improved reliability of data handling.',
      'Supported testing and release processes across multiple projects.',
    ],
  },
]

export const education = [
  {
    level: 'GCE O/L',
    institution: 'School Education',
    year: '2016',
    details: 'Completed General Certificate of Education Ordinary Level examinations.',
  },
  {
    level: 'GCE A/L',
    institution: 'School Education',
    year: '2019',
    details: 'Completed General Certificate of Education Advanced Level examinations.',
  },
  {
    level: "Bachelor's Degree",
    institution: 'University',
    year: '2020 - 2024',
    details: 'Completed bachelor studies with a focus on software engineering and computing.',
  },
]

export const projects = [
  {
    title: 'TaskFlow Dashboard',
    summary:
      'A productivity dashboard with task tracking, filtering, and analytics views for daily planning.',
    stack: ['React', 'Tailwind', 'Node.js'],
    githubUrl: 'https://github.com/username/taskflow-dashboard',
  },
  {
    title: 'ShopEase Frontend',
    summary:
      'A responsive e-commerce interface with product catalogs, cart flow, and order summary experiences.',
    stack: ['React', 'Redux', 'CSS'],
    githubUrl: 'https://github.com/username/shopease-frontend',
  },
  {
    title: 'Portfolio CMS API',
    summary:
      'A lightweight API service to manage portfolio content such as projects, skills, and timeline records.',
    stack: ['Node.js', 'Express', 'MongoDB'],
    githubUrl: 'https://github.com/username/portfolio-cms-api',
  },
]
