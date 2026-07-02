// ─── NAVIGATION ────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'DevOps', href: '#devops' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

// ─── HERO TECH BADGES ──────────────────────────────────────────────────────
export const TECH_BADGES = [
  'React.js', 'Node.js', 'Express', 'MongoDB',
  'Docker', 'Jenkins', 'AWS EC2', 'Terraform',
  'Linux', 'CI/CD',
]

// ─── EXPERIENCE ────────────────────────────────────────────────────────────
export const EXPERIENCES = [
  {
    company: 'SuprMentr',
    role: 'Full Stack Development Intern',
    period: 'Feb 2026- June 2026',
    type: 'Remote',
    current: true,
    description: 'Working on frontend and backend features using JavaScript and REST APIs. Driving hands-on experience in web application development, deployment workflows, and cross-functional team collaboration.',
    tags: ['JavaScript', 'REST APIs', 'Web Development'],
  },
  {
    company: 'Infosys Springboard',
    role: 'Full Stack Development Intern',
    period: 'Jul 2025 – Aug 2025',
    type: 'Remote',
    current: false,
    description: 'Built a freelance marketplace platform with a team of five using the MERN stack. Developed backend APIs and handled CRUD operations across multiple application modules.',
    tags: ['MERN Stack', 'REST APIs', 'Team Collaboration', 'MongoDB'],
  },
]

// ─── PROJECTS ──────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 'otp-service',
    title: 'OTP Authentication Service',
    tagline: 'Production-grade auth with automated cloud delivery',
    description:
      'A secure OTP authentication service featuring generation, validation, expiration handling, and retry limits. Deployed on AWS EC2 with a full CI/CD pipeline using Jenkins, Docker, and Amazon ECR.',
    highlights: [
      'OTP expiry + rate-limit enforcement via MongoDB TTL indexes',
      'Jenkins pipeline: build → test → push to ECR → deploy to EC2',
      'Containerized with Docker; zero-downtime redeploys',
    ],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Docker', 'Jenkins', 'AWS EC2', 'Amazon ECR'],
    github: 'https://github.com/harshvardhantharkar',
    accent: 'cyan',
    category: 'DevOps + Backend',
  },
  {
    id: 'blogging-platform',
    title: 'Full-Stack Blogging Platform',
    tagline: 'MERN app with IaC-driven AWS deployment',
    description:
      'Feature-complete blogging platform with React frontend, Node/Express API, and MongoDB. Infrastructure provisioned as code with Terraform; automated delivery through Jenkins CI/CD on AWS EC2.',
    highlights: [
      'React SPA with dynamic routing and auth flows',
      'Terraform modules for VPC, EC2, and security groups',
      'Jenkins-based CD with Dockerized build stages',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Docker', 'Terraform', 'AWS'],
    github: 'https://github.com/harshvardhantharkar',
    accent: 'indigo',
    category: 'Full Stack + Cloud',
  },
  {
    id: 'cicd-pipeline',
    title: 'Node.js CI/CD Pipeline',
    tagline: 'Enterprise-grade pipeline with security scanning',
    description:
      'End-to-end CI/CD pipeline for a containerized Node.js app integrating SonarQube for code quality, Trivy for vulnerability scanning, and GitHub webhooks for automated triggers on every commit.',
    highlights: [
      'SonarQube + Trivy for SAST and container security',
      'AWS VPC, security groups, and IAM roles via Terraform',
      'GitHub webhooks trigger Jenkins on every pull request',
    ],
    stack: ['Jenkins', 'Docker', 'Amazon ECR', 'AWS EC2', 'SonarQube', 'Trivy', 'Terraform'],
    github: 'https://github.com/harshvardhantharkar',
    accent: 'mixed',
    category: 'DevOps + Security',
  },
]

// ─── SKILLS ────────────────────────────────────────────────────────────────
export const SKILL_GROUPS = [
  {
    label: 'Frontend',
    color: 'indigo',
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
  },
  {
    label: 'Backend',
    color: 'cyan',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'C', 'C++'],
  },
  {
    label: 'Database',
    color: 'purple',
    skills: ['MongoDB', 'Mongoose ODM'],
  },
  {
    label: 'DevOps',
    color: 'orange',
    skills: ['Docker', 'Jenkins', 'CI/CD Pipelines', 'Linux', 'SonarQube', 'Trivy'],
  },
  {
    label: 'Cloud & IaC',
    color: 'yellow',
    skills: ['AWS EC2', 'Amazon ECR', 'AWS VPC', 'Terraform'],
  },
  {
    label: 'Tools',
    color: 'green',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code'],
  },
]

// ─── ACHIEVEMENTS ──────────────────────────────────────────────────────────
export const ACHIEVEMENTS = [
  {
    metric: '300+',
    label: 'DSA Problems Solved',
    sub: 'LeetCode & TakeUForward',
    icon: 'code',
  },
  {
    metric: 'Chairperson',
    label: 'IEEE SIGHT Atria',
    sub: '2023 – 2024, Bengaluru',
    icon: 'award',
  },
  {
    metric: '2',
    label: 'Industry Internships',
    sub: 'Infosys + SuprMentr',
    icon: 'briefcase',
  },
  {
    metric: '7.6',
    label: 'CGPA',
    sub: 'Atria Institute of Technology',
    icon: 'graduation',
  },
]

// ─── PIPELINE STEPS ────────────────────────────────────────────────────────
export const PIPELINE_STEPS = [
  { label: 'GitHub', sub: 'Source & Webhooks', icon: 'github' },
  { label: 'Jenkins', sub: 'Build & Test', icon: 'jenkins' },
  { label: 'SonarQube', sub: 'Code Quality', icon: 'sonar' },
  { label: 'Docker', sub: 'Containerize', icon: 'docker' },
  { label: 'Amazon ECR', sub: 'Registry', icon: 'ecr' },
  { label: 'AWS EC2', sub: 'Deploy & Run', icon: 'aws' },
]
