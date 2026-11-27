const e = import.meta.env

// Verified from Deepak's resume. Keep optional integrations configurable.
export const links = {
  email: (e.VITE_CONTACT_EMAIL as string | undefined) || 'deepak702763@gmail.com',
  github: (e.VITE_GITHUB_URL as string | undefined) || 'https://github.com/deepakjhakhara',
  linkedin: (e.VITE_LINKEDIN_URL as string | undefined) || 'https://www.linkedin.com/in/deepak-jhakhara/',
  leetcode: (e.VITE_LEETCODE_USERNAME as string | undefined) || 'Deepak_0910',
  formKey: e.VITE_WEB3FORMS_KEY as string | undefined,
}

export const profile = {
  name: 'Deepak Jhakhara',
  role: 'Software Developer',
  location: 'India',
  resume: '/Deepak_Jhakhara_Resume.pdf',
}

export const skills: Record<string, string[]> = {
  Frontend: ['React.js', 'TypeScript', 'JavaScript', 'Vite', 'HTML', 'CSS', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'Flask', 'REST APIs', 'Socket.IO', 'Google OAuth 2.0', 'YouTube Data API v3'],
  Data: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
  'AI / ML': ['Python', 'TensorFlow', 'Keras', 'DenseNet-121', 'Transfer Learning', 'Grad-CAM'],
  'Blockchain & Tools': ['Solidity', 'Ethereum', 'IPFS', 'Git', 'GitHub', 'Docker', 'Vercel', 'Render'],
}

export const projects = [
  {
    name: 'PulseChat',
    tag: 'YouTube live-stream chat companion',
    desc: 'A dedicated live-chat companion that lets YouTube streamers monitor incoming messages on a separate responsive dashboard — without needing a second monitor.',
    details: 'Integrated YouTube Data API v3 and Google OAuth 2.0 for secure authentication and live-chat access. Implemented real-time updates with Socket.IO, sound alerts, volume controls, and multilingual text-to-speech in English, Hindi and Hinglish.',
    stack: ['React', 'Node.js', 'Express', 'Socket.IO', 'YouTube Data API v3', 'Google OAuth 2.0', 'Web Speech API'],
    hue: 'from-lime/40 to-em/10',
    icon: 'chat',
    status: 'LIVE',
    liveUrl: 'https://pulsechat-dhdh.onrender.com/',
    liveLabel: 'Open live app',
    repoUrl: '',
  },
  {
    name: 'AI Radiologist Assistant',
    tag: 'Pneumonia detection · Applied ML',
    desc: 'An AI-assisted chest X-ray screening prototype that classifies images as NORMAL or PNEUMONIA.',
    details: 'Used DenseNet-121 transfer learning, Grad-CAM heatmaps and a Flask REST API for preprocessing, inference, confidence scoring and explainability. Recorded evaluation included 97% pneumonia recall and 0.7494 ROC-AUC.',
    stack: ['Python', 'TensorFlow', 'Keras', 'DenseNet-121', 'Flask', 'Grad-CAM'],
    hue: 'from-em/40 to-cyan-400/10',
    icon: 'scan',
    status: 'COLAB NOTEBOOK',
    liveUrl: 'https://colab.research.google.com/drive/1j_6ebg1JYaAnEy6JdlXFYEGb2YN_ih3O?usp=sharing',
    liveLabel: 'Open Colab notebook',
    repoUrl: '',
  },
  {
    name: 'DataSphere',
    tag: 'Multi-database management & analytics',
    desc: 'A full-stack platform integrating four database technologies through a unified backend architecture.',
    details: 'Designed REST APIs for database connectivity, customer management, activity tracking and analytics. Implemented Redis response caching with expiry and hit/miss tracking, and containerized database services using Docker Compose.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker'],
    hue: 'from-lime/30 to-teal-400/10',
    icon: 'db',
    status: 'IN PROGRESS',
    liveUrl: '',
    liveLabel: '',
    repoUrl: '',
  },
  {
    name: 'Scholar Trust',
    tag: 'Decentralized student record management',
    desc: 'A blockchain-based academic record platform designed to make student credentials secure, tamper-resistant and verifiable.',
    details: 'Built Ethereum smart contracts in Solidity with role-based access control, used IPFS for off-chain document storage, and developed a React + Node.js interface for record integrity and secure retrieval.',
    stack: ['Solidity', 'Ethereum', 'IPFS', 'React', 'Node.js'],
    hue: 'from-emerald-400/40 to-lime/10',
    icon: 'chain',
    status: 'COMPLETED',
    liveUrl: '',
    liveLabel: '',
    repoUrl: '',
  },
  {
    name: 'Previous Portfolio',
    tag: 'Personal website',
    desc: 'My earlier responsive portfolio, built with React and Tailwind CSS and deployed on Vercel. This version is its successor.',
    details: 'Included project showcases, a contact form with email integration and a downloadable résumé.',
    stack: ['React', 'Tailwind CSS', 'Vercel'],
    hue: 'from-lime/30 to-emerald-300/10',
    icon: 'site',
    status: 'ARCHIVE',
    liveUrl: 'https://portfolio-mu-lemon-16.vercel.app/',
    liveLabel: 'View previous portfolio',
    repoUrl: '',
  },
]
