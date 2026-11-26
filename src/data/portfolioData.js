export const personal = {
  name: 'Thagya Kavindi',
  role: 'Associate Software Engineer',
  email: 'kavindithagya21@gmail.com',
  phone: '0761878664',
  location: 'Kelaniya, Gampaha, Sri Lanka',
  linkedin: 'https://linkedin.com/in/Thagya',
  github: 'https://github.com/Thagya',
  cv: '/files/Thagya_Kavindi_CV.pdf',
  summary:
    'Full-stack developer who spent a six-month internship at Blue Matrix (Pvt) Ltd shipping features across three client products in library management, ticket booking, and travel. Works across the stack with React, TypeScript, .NET, and Flutter, with a research side in AI through HippoCortex, a continual learning project built on the Mamba (SSM) architecture.',
}

export const education = [
  {
    id: 1,
    institution: 'University of Kelaniya',
    degree: 'BSc. (Hons) in Software Engineering',
    period: '2023 – Present',
    gpa: '3.52 / 4.00',
    domains: [
      'Data Science and Machine Learning',
      'Net-Centric Web Application Development',
      'Mobile Computing Applications',
    ],
    color: 'from-blue-600 to-blue-800',
  },
]

export const experience = [
  {
    id: 1,
    company: 'Blue Matrix (Pvt) Ltd',
    role: 'Software Engineering Intern',
    location: 'Colombo 03',
    period: 'Jan 2026 – Jul 2026',
    description:
      'Contributed to frontend development, backend API development, and UI implementation across multiple real-world web and mobile products in an agile team environment.',
    techHighlights: ['React', 'TypeScript', 'Redux', 'Flutter', '.NET'],
    projects: [
      {
        id: 1,
        name: 'Jaffna Public Library System (JPL)',
        url: 'https://jpl.bluematrix.lk',
        type: 'Web Application',
        description:
          'A digital library management system for Jaffna Public Library, used to manage book collections, archives, and administrative operations online.',
        contributions: [
          'Built the admin dashboard frontend using React, TypeScript, and Redux, developing responsive UI components and managing application state.',
          'Integrated REST APIs to support administrative workflows and content management features.',
        ],
        tech: ['React', 'TypeScript', 'Redux', 'REST APIs'],
        color: 'from-blue-600 to-blue-800',
        iconName: 'FaBook',
      },
      {
        id: 2,
        name: 'Touch My Event (TME)',
        url: 'https://tme.bluematrix.lk',
        type: 'Ticket Booking Platform',
        description:
          'An online ticket booking platform for movies and events, covering listings, showtimes, and booking management.',
        contributions: [
          'Built the admin dashboard frontend using React, TypeScript, and Redux for booking and event management features.',
          'Integrated REST APIs to support booking management, and contributed to feature enhancements and bug fixes.',
        ],
        tech: ['React', 'TypeScript', 'Redux', 'REST APIs'],
        color: 'from-blue-600 to-blue-800',
        iconName: 'FaTicketAlt',
      },
      {
        id: 3,
        name: 'Islander App',
        url: null,
        type: 'Travel Mobile Application',
        description:
          'A travel mobile application that brings together all relevant travel details, destinations, places, and related information onto a single platform.',
        contributions: [
          'Developed frontend UI screens using Flutter, based on Figma designs, for customer-facing modules.',
          'Worked on backend development using .NET, planning and integrating REST APIs to serve travel-related data.',
          'Collaborated across admin, customer, and mobile layers to align API contracts.',
        ],
        tech: ['Flutter', '.NET', 'REST APIs', 'Figma'],
        color: 'from-blue-600 to-blue-800',
        iconName: 'FaPlane',
      },
    ],
  },
  {
    id: 2,
    company: 'Blue Matrix (Pvt) Ltd',
    role: 'Associate Software Engineer',
    location: 'Colombo 03',
    period: 'Sep 2026 – Nov 2026',
    description:
      'Continued working on the Islander travel platform as an Associate Software Engineer, extending the web application and building on the mobile app work from the internship.',
    techHighlights: ['React', 'TypeScript', '.NET', 'Flutter', 'REST APIs'],
    projects: [
      {
        id: 1,
        name: 'Islander App',
        url: 'https://islander.bluematrix.lk/',
        type: 'Travel Web & Mobile Application',
        description:
          'A travel platform that brings together all relevant travel details, destinations, places, and related information onto a single platform, spanning both web and mobile.',
        contributions: [
          'Developed and extended features for the Islander web application at islander.bluematrix.lk.',
          'Continued frontend and mobile work on the Islander app, building on UI screens and API integrations from the internship period.',
          'Collaborated with the team to align web, mobile, and backend layers as the platform evolved.',
        ],
        tech: ['React', 'TypeScript', '.NET', 'Flutter', 'REST APIs'],
        color: 'from-blue-600 to-blue-800',
        iconName: 'FaPlane',
      },
    ],
  },
]

export const academicProjects = [
  {
    id: 1,
    name: 'HippoCortex',
    period: 'Jan 2026 – Present',
    type: 'AI Research Project',
    status: 'ongoing',
    github: null,
    description:
      'A continual learning system combining a Mamba (State Space Model) backbone with biologically inspired Sharp Wave Ripple generative replay and a null-space gradient projector to mitigate catastrophic forgetting.',
    contributions: [
      'Researching and developing the continual learning architecture based on Mamba (SSM) backbone.',
      'Responsible for evaluation metrics implementation, benchmark experiments on Split-CIFAR100, ablation studies, and results analysis.',
    ],
    tech: ['Python', 'PyTorch', 'Mamba (SSM)'],
    color: 'from-blue-600 to-blue-800',
    accent: '#4f46e5',
    iconName: 'FaBrain',
    highlight: 'AI / Machine Learning',
  },
  {
    id: 2,
    name: 'HostelHive',
    period: 'Dec 2024 – Feb 2025',
    type: 'Full-Stack Application',
    status: 'completed',
    github: 'https://github.com/Hostel-Hive',
    description:
      'A cross-platform hostel booking and management system with secure login, listings management, booking workflows, and a dedicated mobile application.',
    contributions: [
      'Developed the mobile app for HostelHive, building the booking flow, hostel listings UI, and user authentication screens.',
      'Integrated the mobile app with backend REST APIs for real-time booking and listing updates.',
      'Collaborated with the team on the overall cross-platform architecture spanning web and mobile.',
    ],
    tech: ['React.js', 'React Native', 'Spring Boot', 'JWT', 'MySQL'],
    color: 'from-blue-600 to-blue-800',
    accent: '#4f46e5',
    iconName: 'FaHotel',
    highlight: 'Full-Stack / Mobile',
  },
]

export const skills = [
  {
    category: 'Frontend',
    iconName: 'FaPaintBrush',
    color: 'from-blue-500 to-blue-700',
    items: ['React.js', 'TypeScript', 'JavaScript', 'Flutter', 'React Native', 'Redux', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    iconName: 'FaServer',
    color: 'from-blue-500 to-blue-700',
    items: ['.NET', 'Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'JWT', 'Axios'],
  },
  {
    category: 'Databases',
    iconName: 'FaDatabase',
    color: 'from-blue-500 to-blue-700',
    items: ['MySQL', 'MongoDB', 'PostgreSQL'],
  },
  {
    category: 'Languages',
    iconName: 'FaCode',
    color: 'from-blue-500 to-blue-700',
    items: ['TypeScript', 'JavaScript', 'C#', 'Dart', 'Java', 'C'],
  },
  {
    category: 'Cloud & Tools',
    iconName: 'FaCloud',
    color: 'from-blue-500 to-blue-700',
    items: ['AWS', 'Git', 'GitHub', 'Postman', 'Figma', 'Jira', 'Power BI'],
  },
  {
    category: 'AI & Research',
    iconName: 'FaBrain',
    color: 'from-blue-500 to-blue-700',
    items: ['PyTorch', 'Mamba (SSM)', 'Machine Learning'],
  },
]
