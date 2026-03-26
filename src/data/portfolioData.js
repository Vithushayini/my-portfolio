import profileImg from '../assets/vithu1.png'
export const profile = {
  name: 'Vithushayini Shandrasegaran',
  role: 'Software Engineer',
  photo: profileImg,
  photoAlt: 'Portrait of Vithushayini Shandrasegaran',
  email: 'vithushayini2000@gmail.com',
  location: 'Sri Lanka',
  intro: `I build scalable web applications with clean code, intuitive design, and reliable performance.`,
  // intro:
  //   'I build user-friendly web experiences with clean architecture, practical design, and reliable performance.',
  about: `I am a passionate Software Engineer with over 1+ years of experience in full-stack development, with a strong focus on building scalable and modern web applications using the MERN stack. I enjoy working across both frontend and backend, creating efficient, user-friendly solutions with clean and maintainable code.

I have gained hands-on experience in a fast-paced startup environment, where I worked on real-world projects, contributed to complex systems, and collaborated with teams to deliver production-ready applications. This experience has strengthened my problem-solving skills, adaptability, and ability to work independently.

I am highly motivated to continuously learn, explore new technologies, and build impactful digital products that solve real-world problems.`,
  // about:
  //   'I am a Software Engineer with 1+ years of experience building scalable web applications using the MERN stack. I have worked in fast-paced startup environments, adapting quickly and delivering user-focused solutions with clean architecture and reliable performance. Passionate about continuous learning, I enjoy solving real-world problems and contributing to impactful products.',
  socials: {
    github: 'https://github.com/Vithushayini',
    linkedin: 'https://www.linkedin.com/in/vithusha-shandrasegaran-209626245',
    gitlab: 'https://gitlab.com/Vithushayini',
  },
}

export const skillGroups = [
  {
    title: 'Programming Languages',
    items: [`JavaScript`, `Java`, `Python`, `C`, `PHP`],
  },
  {
    title: 'Frontend Engineering',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'HTML', 'JavaScript'],
  },
  {
    title: 'Backend Engineering',
    items: ['Node.js', 'Express.js', 'PHP', 'Spring Boot', 'Microservices Architecture', 'FastAPI', 'Flask', 'REST APIs', 'Firebase', 'Django'],
  },
  {
    title: 'Databases & Data Infrastructure',
    items: ['MongoDB', 'MySQL'],
  },
  {
    title: 'Tools & Technologies',
    items: ['Git', 'GitHub', 'GitLab', 'Jira', 'Postman', 'VS Code', 'Figma', 'MongoDB Compass', 'Chrome DevTools', 'React DevTools', 'Vite'],
  },
  {
    title: 'Soft Skills',
    items: ['Time Management', 'Problem Solving', 'Communication', 'Teamwork'],
  },
  // {
  //   title: 'Frontend',
  //   items: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
  // },
  // {
  //   title: 'Backend & Data',
  //   items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'MySQL'],
  // },
  // {
  //   title: 'Tools',
  //   items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma'],
  // },
]

export const experiences = [
  {
    role: 'Associate Software Engineer',
    company: 'QTechy IT Solutions',
    duration: 'Apr 2025 - Dec 2025',
    // highlights: [
    //   'Built responsive React modules for internal workflow products.',
    //   'Reduced UI load time by optimizing components and asset strategy.',
    //   'Collaborated with design and QA to ship polished releases.',
    // ],
    highlights: [
      'PADV Project : Engineered admin features for bookings, events, staff, orders, rentals, and inventory management, along with user-facing product pages.',
      'Pacific Tupe Platform : Built multi-role dashboards for agents and stores, handling transactions, approvals, and statements for real-time workflows.',
      'System Architecture & Optimization : Streamlined complex workflows, integrated cross-module features, and improved overall platform performance.',
      'Team Leadership & Collaboration : Mentored interns, contributed to code reviews, and supported agile project delivery.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'QTechy IT Solutions',
    duration: 'Oct 2024 - Apr 2025',
    // highlights: [
    //   'Implemented reusable UI libraries for faster development cycles.',
    //   'Integrated API services and improved reliability of data handling.',
    //   'Supported testing and release processes across multiple projects.',
    // ],
    highlights: [
      'GMB Blinds & Curtains – Built full-stack admin and user modules for sales, inventory, invoicing, and support, streamlining workflows.',
      'Invoice & Appointment Systems – Implemented recurring invoices, quotations, scheduling, and automated email reminders.',
      'Support & Reviews – Developed ticketing system with file uploads, filtering, and dynamic review management.',
      'Custom Table Engine – Created reusable table library with advanced filtering, replacing third-party limitations.',
      'API & Integration – Designed and integrated REST APIs, including third-party services like Google Address API.',
    ],
  },
]

export const education = [
  {
    level: 'GCE O/L',
    institution: 'Jaffna Holy Family Convent',
    year: '2016',
    details: 'Completed General Certificate of Education Ordinary Level examinations with 7 As and 2 Bs.',
  },
  {
    level: 'GCE A/L',
    institution: 'Jaffna Holy Family Convent',
    year: '2017 - 2020',
    details: 'Combined Mathematics(A), Physics(B), Chemistry(B) and Z-Score: 1.7249',
  },
  {
    level: "Bachelor's Degree",
    institution: 'University of Kelaniya',
    year: '2022 - 2026',
    details: 'BSc in Software Engineering (GPA: 3.49)',
  },
]

// export const projects = [
//   {
//     title: 'TaskFlow Dashboard',
//     summary:
//       'A productivity dashboard with task tracking, filtering, and analytics views for daily planning.',
//     stack: ['React', 'Tailwind', 'Node.js'],
//     githubUrl: 'https://github.com/username/taskflow-dashboard',
//   },
//   {
//     title: 'ShopEase Frontend',
//     summary:
//       'A responsive e-commerce interface with product catalogs, cart flow, and order summary experiences.',
//     stack: ['React', 'Redux', 'CSS'],
//     githubUrl: 'https://github.com/username/shopease-frontend',
//   },
//   {
//     title: 'Portfolio CMS API',
//     summary:
//       'A lightweight API service to manage portfolio content such as projects, skills, and timeline records.',
//     stack: ['Node.js', 'Express', 'MongoDB'],
//     githubUrl: 'https://github.com/username/portfolio-cms-api',
//   },
// ]
export const projects = [
  {
    title: 'MERN E-commerce Website',
    summary:
      'Built a full-featured e-commerce platform similar to Amazon with secure JWT authentication, product filters, and an intuitive user interface.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT'],
    githubUrl: 'https://github.com/Vithushayini/ZJeff-ecommerce-website.git',
  },
  {
    title: 'HealthSync',
    summary:
      'Developed an AI-powered disease prediction platform with user and admin dashboards, including review management, reports, chatbot support, and data visualizations.',
    stack: ['MERN Stack', 'React', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS', 'Generative AI'],
    githubUrl: 'https://github.com/yourusername/HealthSync',
  },
  {
    title: 'MERN Chat App',
    summary:
      'Created a real-time chat application with media sharing, online status indicators, Socket.io integration, and Redux-Toolkit for state management.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.io', 'Redux-Toolkit'],
    githubUrl: 'https://github.com/Vithushayini/chap_app.git',
  },
  {
    title: 'Multiple Disease Prediction System',
    summary:
      'Built a machine learning web app to predict diseases like Diabetes, Heart Disease, and Parkinson’s, deployed with Streamlit for an interactive experience.',
    stack: ['Python', 'Streamlit'],
    githubUrl: 'https://github.com/Vithushayini/MultipleDiseasePrediction.git',
  },
  {
    title: 'Sports Person Classifier',
    summary:
      'Developed ML models using SVM, Logistic Regression, and Random Forest to identify sports persons, with a front-end UI in HTML, CSS, JavaScript, and jQuery.',
    stack: ['Python', 'OpenCV', 'Python Flask', 'jQuery'],
    githubUrl: 'https://github.com/Vithushayini/sportPerson_imageClassification.git',
  },
  {
    title: 'BookStore Service Backend',
    summary:
      'Built a secure backend service for a bookstore with JWT authentication, enabling safe management of users and orders.',
    stack: ['Spring Boot', 'JWT'],
    githubUrl: 'https://github.com/Vithushayini/bookstore_SpringBootProject.git',
  },
  {
    title: 'Blog Website',
    summary:
      'Developed a blog platform using Next.js with keyword search, MongoDB for data storage, and Tailwind CSS for responsive design.',
    stack: ['Next.js', 'MongoDB', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Vithushayini/my-blog.git',
  },
];