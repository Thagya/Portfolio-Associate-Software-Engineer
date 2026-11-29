export const personal = {
  name: 'Thagya Kavindi',
  role: 'Associate Software Engineer',
  email: 'kavindithagya21@gmail.com',
  phone: '0761878664',
  location: 'Dehiwala, Colombo, Sri Lanka',
  linkedin: 'https://linkedin.com/in/Thagya',
  github: 'https://github.com/Thagya',
  cv: '/files/Thagya_Kavindi_CV.pdf',
  summary:
    'Full-stack software engineer building web and mobile applications across frontend, backend, and API layers, delivering real client products in agile teams at Blue Matrix (Pvt) Ltd. Drives AI research in continual learning, building a biologically inspired memory-replay and gradient null-space projection system on Mamba/Vim state space backbones to overcome catastrophic forgetting, validated through a reproducible benchmarking pipeline against published baselines. Combines strong engineering practice with a research mindset.',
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
    role: 'Associate Software Engineer',
    employmentType: 'Full-time',
    location: 'Colombo 03',
    period: 'Sep 2026 – Present',
    description:
      'Promoted into a full-time Associate Software Engineer role, taking ownership of backend API design and the Flutter frontend for Islander, an all-in-one travel super-app for Sri Lanka.',
    techHighlights: ['Flutter', '.NET', 'TypeScript', 'React', 'Next.js'],
    projects: [
      {
        id: 1,
        name: 'Islander App',
        url: null,
        type: 'Travel Mobile Application',
        description:
          'An all-in-one travel super-app for Sri Lanka combining destinations, ride booking, vehicle rentals, nearby places, hospital appointments, meals, and emergency SOS with security services.',
        contributions: [
          'Designed the .NET backend REST APIs powering the ride, rental, and hospital modules.',
          'Built the Flutter frontend from Figma designs for the full traveller journey.',
          'Collaborated with senior software engineers on API design and feature planning across the admin, customer, and mobile layers.',
        ],
        tech: ['Flutter', '.NET', 'TypeScript', 'React', 'Next.js'],
        color: 'from-blue-600 to-blue-800',
        iconName: 'FaPlane',
      },
    ],
  },
  {
    id: 2,
    company: 'Blue Matrix (Pvt) Ltd',
    role: 'Software Engineering Intern',
    employmentType: 'Internship',
    location: 'Colombo 03',
    period: 'Jan 2026 – Jul 2026',
    description:
      'Six-month internship shipping production features across two real client products, working closely with senior engineers in an agile team environment.',
    techHighlights: ['React', 'TypeScript', 'Redux', 'REST APIs'],
    projects: [
      {
        id: 1,
        name: 'Jaffna Public Library System (JPL)',
        url: 'https://jaffna.dlp.gov.lk',
        type: 'Web Application',
        description:
          'An automated library management system that moves Jaffna Public Library’s book collections, archives, and administrative operations online, replacing manual record-keeping.',
        contributions: [
          'Automated manual record handling for books, archives, and admin tasks into one digital workflow.',
          'Owned the admin dashboard, built with React, TypeScript, and Redux.',
          'Took part in sprint planning and daily stand-ups with the team, delivering assigned modules on time.',
        ],
        tech: ['React', 'TypeScript', 'Redux', 'REST APIs'],
        color: 'from-blue-600 to-blue-800',
        iconName: 'FaBook',
      },
      {
        id: 2,
        name: 'Touch My Event (TME)',
        url: null,
        type: 'Ticket Booking Platform',
        description:
          'An online movie and event ticketing platform with seat selection and live streaming for subscribed users.',
        contributions: [
          'Owned the admin dashboard managing events, showtimes, seat bookings, and subscriber live-stream access, using React, TypeScript, and Redux.',
          'Worked with senior software engineers to align the booking, seat selection, and live-stream flows.',
        ],
        tech: ['React', 'TypeScript', 'Redux', 'REST APIs'],
        color: 'from-blue-600 to-blue-800',
        iconName: 'FaTicketAlt',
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
      'A brain-inspired AI continual learning architecture, researched in collaboration with WSO2, that pairs a Mamba (State Space Model) backbone with hippocampal Sharp Wave Ripple generative replay and a null-space gradient projector, so new tasks are learned without overwriting earlier knowledge.',
    contributions: [
      'Researching the continual learning architecture, in collaboration with WSO2, based on a Mamba (SSM) backbone.',
      'Responsible for the evaluation framework: implemented continual learning metrics, ran Split-CIFAR100 benchmark experiments, and carried out ablation studies and results analysis.',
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
    period: 'Aug 2026 – Nov 2026',
    type: 'Open-Source Full-Stack Application',
    status: 'completed',
    github: 'https://github.com/Hostel-Hive',
    live: 'https://hostelhive.tech/',
    docs: 'https://hostelhive-docs.vercel.app/',
    description:
      'An open-source automated hostel management system built mainly for University of Kelaniya hostels, connecting a mobile app, web dashboard, Go backend, and RFID scanner hardware in one platform.',
    contributions: [
      'Responsible for the Flutter student app: authentication, passes, QR codes, complaints, inbox, and profile, with Firebase auth and REST API integration.',
      'Worked on hardware integration with the RFID scanner so student passes can be scanned and verified at the hostel.',
      'Set up GitHub Actions CI for automated formatting, analysis, testing, and APK builds.',
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'RFID', 'REST APIs', 'GitHub Actions'],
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
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Flutter', 'React Native', 'Redux', 'HTML', 'CSS', 'Tailwind CSS'],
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
