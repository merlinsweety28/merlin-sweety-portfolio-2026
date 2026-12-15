export const portfolioData = {
  profile: {
    brandName: 'MERLIN SWEETY',
    fullName: 'Merlin Sweety M',
    heroName: 'MERLIN SWEETY M',
    titles: [
      'Computer Science Engineering Student',
      'Aspiring Software Developer',
    ],
    heroIntro:
      'Motivated Computer Science Engineering student passionate about software development, programming, and building practical applications. I enjoy learning new technologies, solving problems, and turning ideas into functional solutions.',
    // Set to the uploaded image path inside /public (e.g. '/profile.jpg') once provided.
    photoUrl: null,
    // Set to the uploaded PDF path inside /public (e.g. '/Merlin_Sweety_Resume.pdf') once provided.
    resumeUrl: null,
    location: 'Thoothukudi, Tamil Nadu, India',
    email: 'mmerlinsweety@gmail.com',
    phone: '7904992856',
    linkedinUrl: 'https://www.linkedin.com/in/merlin-sweety-baa422327/',
    linkedinLabel: 'linkedin.com/in/merlin-sweety-baa422327',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    heading: 'About Me',
    paragraphs: [
      'I am a B.E. Computer Science and Engineering student at Francis Xavier Engineering College, Tirunelveli (2024–2028), with a strong interest in software development and building practical, user-friendly applications.',
      'Through hands-on projects such as a Currency Converter and an Expense Tracker, I have gained experience developing responsive web applications. I am an independent learner who enjoys exploring new technologies and applying analytical problem-solving skills to turn ideas into reliable software solutions.',
    ],
  },

  education: {
    heading: 'Education',
    degree: 'B.E. – Computer Science and Engineering',
    institution: 'Francis Xavier Engineering College',
    location: 'Tirunelveli, Tamil Nadu',
    period: '2024 – 2028',
  },

  softSkills: [
    'Analytical Thinking & Problem-Solving',
    'Adaptability',
    'Independent Learning',
    'Time Management',
    'Team Collaboration',
  ],

  languages: ['English', 'Tamil'],

  technicalSkills: [
    {
      category: 'Programming Languages',
      items: ['C', 'Python', 'Java (Basics)'],
    },
    {
      category: 'Web Technologies',
      items: ['HTML', 'CSS'],
    },
    {
      category: 'Tools and Software',
      items: ['Visual Studio Code', 'Canva', 'Code::Blocks'],
    },
  ],

  projects: [
    {
      id: 'currency-converter',
      title: 'Currency Converter Web Application',
      description:
        'Developed a responsive currency converter web application that enables users to convert currencies using live exchange rate information.',
      features: [
        'Dynamic currency conversion',
        'Live exchange rate integration',
        'User-friendly interface',
        'Responsive design',
        'API integration',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript'],
      // Only populate when real repository / deployed URLs exist.
      githubUrl: null,
      liveDemoUrl: null,
    },
    {
      id: 'expense-tracker',
      title: 'Expense Tracker Web Application',
      description:
        'Designed and developed a responsive expense tracking application that helps users record, categorize, and manage their daily expenses.',
      features: [
        'Add expenses',
        'Edit expenses',
        'Delete expenses',
        'Categorize expenses',
        'Track daily expenses',
        'Real-time interface updates',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript'],
      // Only populate when real repository / deployed URLs exist.
      githubUrl: null,
      liveDemoUrl: null,
    },
  ],

  certifications: [
    {
      title: 'Privacy & Security in Online Social Media',
      issuer: 'NPTEL',
    },
    {
      title: 'Introduction to Internet of Things (IoT)',
      issuer: 'NPTEL',
    },
    {
      title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
      issuer: 'NPTEL',
    },
    {
      title: 'CCNA Introduction to Networks',
      issuer: 'Oracle',
    },
    {
      title: 'MongoDB Basics for Students',
      issuer: 'MongoDB',
    },
    {
      title: 'Data Analysis using Excel',
      issuer: 'Great Learning Academy',
    },
  ],

  contact: {
    heading: "Let's Connect",
    message:
      'Interested in connecting or discussing opportunities? Feel free to reach out.',
  },
};
