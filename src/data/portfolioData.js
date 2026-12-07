export const profile = {
  name: 'Jatin Sharma',
  role: 'Software Developer',
  location: 'Jaipur, Rajasthan',
  email: 'jatinsss111@gmail.com',
  phone: '+91 7378000110',
  summary:
    'Computer Science graduate and software developer focused on full-stack web applications, internal business tools, secure REST APIs, and reliable backend systems. Experienced with Java, Spring Boot, React, TypeScript, PostgreSQL, JWT authentication, dashboard development, and API testing.',
  linkedin: 'https://www.linkedin.com/in/jatinsharma122004',
  github: 'https://github.com/Jatin335051',
  leetcode: 'https://leetcode.com/u/Jatin-Sharma',
  resume: '/Jatin-Sharma-Resume.pdf',
  photo: '', // e.g. '/jatin.jpg' (put the file in /public) and it replaces the JS initials
}

export const skills = [
  {
    title: 'Languages',
    items: ['Java', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS', 'Dart'],
  },
  {
    title: 'Backend',
    items: ['Spring Boot', 'REST APIs', 'JWT Authentication', 'Maven', 'Node.js'],
  },
  {
    title: 'Frontend',
    items: ['React.js', 'Vite', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'Redux'],
  },
  {
    title: 'Database & Tools',
    items: ['PostgreSQL', 'MySQL', 'Flyway', 'Git', 'GitHub', 'IntelliJ IDEA', 'VS Code', 'Postman'],
  },
  {
    title: 'Testing & Concepts',
    items: ['TestNG', 'Rest Assured', 'API Testing', 'DSA', 'DBMS', 'OOP', 'SDLC'],
  },
  {
    title: 'Additional',
    items: ['Flutter', 'Firebase', 'Google Cloud Platform'],
  },
]

export const experience = [
  {
    company: 'RapiPay Fintech',
    role: 'Software Development / Time Management System',
    period: 'February 2026 – Present',
    bullets: [
      'Designed and developed a Jira-like Time Management and Task Management System as a cost-efficient internal alternative to commercial project management tools.',
      'Built scalable REST APIs using Java and Spring Boot for projects, tasks, employees, role-based access, and task lifecycle management.',
      'Developed an interactive frontend using React, Vite, TypeScript, and Tailwind CSS with dashboards, project mapping, task creation, prioritization, and user management.',
      'Implemented JWT-based authentication and role-based authorization to support secure access and controlled workflows.',
      'Integrated PostgreSQL for persistence and Flyway for version-controlled database migrations.',
      'Created dashboard analytics for To-Do, In Progress, and Completed task workflows, and validated APIs using Postman.',
    ],
  },
]

// Add `live` (deployed URL) and/or `repo` (GitHub URL) to any project and a button appears automatically.
export const projects = [
  {
    name: 'Hire a Pestie',
    image: '/projects/hireapestie-full.jpg',
    thumb: '/projects/hireapestie.jpg',
    short: 'Residential and commercial pest control across Melbourne, Geelong, Bendigo and Ballarat, with a quote-in-minutes flow.',
    tags: ['Website'],
    category: 'Client Website',
    type: 'Pest control',
    status: 'Live',
    live: 'https://www.hireapestie.com.au/',
    preview: 'jobs',
    description: 'Residential and commercial pest control across Melbourne, Geelong, Bendigo and Ballarat, with a quote-in-minutes flow.',
    highlights: ['Three-step quote flow and click-to-call','Service pages, FAQ, blog and contact','Customer testimonials and Google rating'],
    stack: [],
  },
  {
    name: 'TurfCleanPros',
    image: '/projects/turfcleanpros-full.jpg',
    thumb: '/projects/turfcleanpros.jpg',
    short: 'Mobile synthetic turf cleaning for homes and commercial sites across Melbourne, with listed prices and suburb pages.',
    tags: ['Website'],
    category: 'Client Website',
    type: 'Synthetic turf cleaning',
    status: 'Live',
    live: 'https://www.turfcleanpros.com.au/',
    preview: 'jobs',
    description: 'Mobile synthetic turf cleaning for homes and commercial sites across Melbourne, with listed prices and suburb pages.',
    highlights: ['Priced service pages and add-ons','Commercial pages: childcare centres, tennis courts','100+ suburb landing pages'],
    stack: [],
  },
  {
    name: 'RS Concrete Creations & Landscaping',
    image: '/projects/rsconcreting-full.jpg',
    thumb: '/projects/rsconcreting.jpg',
    short: 'Showcase site for a Melbourne concreting and landscaping business: driveways, retaining walls, steps, fencing and excavation.',
    tags: ['Website'],
    category: 'Client Website',
    type: 'Concreting and landscaping',
    status: 'Live',
    live: 'https://www.rsconcreting.com.au/',
    preview: 'jobs',
    description: 'Showcase site for a Melbourne concreting and landscaping business: driveways, retaining walls, steps, fencing and excavation.',
    highlights: ['Services overview and project gallery','Free-quote contact page and WhatsApp link','Client reviews'],
    stack: [],
  },
  {
    name: 'SK Energy',
    image: '/projects/skenergy-full.jpg',
    thumb: '/projects/skenergy.jpg',
    short: 'Site for a Victorian Energy Upgrades provider covering solar, batteries, heat pumps, smart air conditioning and LED lighting.',
    tags: ['Website'],
    category: 'Client Website',
    type: 'Energy upgrades',
    status: 'Live',
    live: 'https://www.skenergy.com.au/',
    preview: 'jobs',
    description: 'Site for a Victorian Energy Upgrades provider covering solar, batteries, heat pumps, smart air conditioning and LED lighting.',
    highlights: ['Quick quote and eligibility check','Individual pages for each energy service','Promotions page and warranty details'],
    stack: [],
  },
  {
    name: 'Cleanexo',
    image: '/projects/cleanexo-full.jpg',
    thumb: '/projects/cleanexo.jpg',
    short: 'Marketing site for a professional house cleaning service, built around a free-quote flow and service and location pages.',
    tags: ['Website'],
    category: 'Client Website',
    type: 'Cleaning services',
    status: 'Live',
    live: 'https://www.cleanexo.com.au/',
    preview: 'jobs',
    description: 'Marketing site for a professional house cleaning service, built around a free-quote flow and service and location pages.',
    highlights: ['Free quote and click-to-call','Services, locations, reviews and careers pages','Limited-time offer promotion'],
    stack: [],
  },
  {
    name: 'Nailora',
    image: '/projects/nailora-full.jpg',
    thumb: '/projects/nailora.jpg',
    short: 'Website for a nail and henna studio in Truganina, with online booking, price list, designs gallery and an AI chat assistant.',
    tags: ['Website'],
    category: 'Client Website',
    type: 'Nail salon booking',
    status: 'Live',
    live: 'https://www.nailora.com.au/',
    preview: 'jobs',
    description: 'Website for a nail and henna studio in Truganina, with online booking, price list, designs gallery and an AI chat assistant.',
    highlights: ['Online appointment booking and booking lookup','Prices, designs gallery, products and classes','Suburb pages for local search'],
    stack: [],
  },
  {
    name: 'Avine Group',
    image: '/projects/avinegroup-full.jpg',
    thumb: '/projects/avinegroup.jpg',
    short: 'Website for a Geelong painting and decorating company, with a 30-second quote flow, project portfolio and reviews.',
    tags: ['Website'],
    category: 'Client Website',
    type: 'Painting and decorating',
    status: 'Live',
    live: 'https://www.avinegroup.com.au/',
    preview: 'jobs',
    description: 'Website for a Geelong painting and decorating company, with a 30-second quote flow, project portfolio and reviews.',
    highlights: ['Free-quote flow and projects portfolio','Service-area pages across Geelong and Melbourne west','Google reviews and testimonials'],
    stack: [],
  },
  {
    name: 'A1 Custom Homes',
    image: '/projects/a1customhomes-full.jpg',
    thumb: '/projects/a1customhomes.jpg',
    short: 'Website for a Melbourne custom home builder: new homes, rebuilds, townhouses, renovations and extensions.',
    tags: ['Website'],
    category: 'Client Website',
    type: 'Home building',
    status: 'Live',
    live: 'https://www.a1customhomes.com.au/',
    preview: 'jobs',
    description: 'Website for a Melbourne custom home builder: new homes, rebuilds, townhouses, renovations and extensions.',
    highlights: ['Service pages and enquiry form','Projects, testimonials and blog','AI chat assistant for visitor questions'],
    stack: [],
  },
]

export const typedRoles = [
  'secure REST APIs',
  'full-stack web apps',
  'internal business tools',
  'clean dashboards',
]

export const stats = [
  { value: 3, suffix: '', label: 'Projects shipped' },
  { value: 4, suffix: '', label: 'Microsoft certifications' },
  { value: 10, suffix: '+', label: 'Technologies used' },
  { value: 2026, suffix: '', label: 'B.Tech graduate' },
]

export const education = [
  {
    school: 'JECRC University',
    degree: 'Bachelor of Technology in Computer Science',
    period: 'Aug. 2022 – June 2026',
    location: 'Jaipur, Rajasthan',
  },
  {
    school: 'Vivekanand Memorial Public School',
    degree: 'Higher Secondary Education',
    period: '2022',
    location: 'Raisinghnagar, Rajasthan',
  },
  {
    school: 'Kendriya Vidyalaya (B.S.F)',
    degree: 'Senior Secondary Education',
    period: '2020',
    location: 'Raisinghnagar, Rajasthan',
  },
]

export const certifications = [
  'Microsoft Certified: Azure AI Fundamentals (AI-900)',
  'Microsoft Certified: Azure Data Fundamentals (DP-900)',
  'Microsoft Certified: Azure Fundamentals (AZ-900)',
  'Microsoft Certified: Dynamics 365 Fundamentals (ERP) (MB-920)',
]

export const strengths = [
  'Problem Solving',
  'Data Structures & Algorithms',
  'Software Development',
  'API Development',
  'API Testing',
  'Automation',
  'Leadership',
  'Communication',
  'Team Collaboration',
]

export const journey = [
  {
    year: '2020',
    title: 'Senior Secondary',
    sub: 'Kendriya Vidyalaya (B.S.F), Raisinghnagar',
    details: [
      'Completed Senior Secondary Education at Kendriya Vidyalaya (B.S.F), Raisinghnagar, Rajasthan.',
      'The starting point of my path into computer science.',
    ],
    tags: ['Rajasthan', '2020'],
  },
  {
    year: '2022',
    title: 'Higher Secondary · B.Tech begins',
    sub: 'Finished school and started at JECRC University, Jaipur.',
    details: [
      'Completed Higher Secondary at Vivekanand Memorial Public School, Raisinghnagar.',
      'Started B.Tech in Computer Science at JECRC University, Jaipur (Aug 2022).',
      'Core subjects: Data Structures & Algorithms, DBMS, OOP and SDLC.',
    ],
    tags: ['B.Tech CSE', 'JECRC University', 'DSA'],
  },
  {
    year: 'Feb 2026 – Present',
    title: 'Software Developer at RapiPay Fintech',
    sub: 'Building a Jira-like Time Management System.',
    details: [
      'Designed an internal Time & Task Management System as a cost-efficient alternative to paid tools.',
      'Built REST APIs in Java and Spring Boot for projects, tasks, employees and roles.',
      'Built the React + TypeScript frontend: dashboards, project mapping and task creation.',
      'Added JWT auth, role-based access, PostgreSQL and Flyway migrations; tested APIs in Postman.',
    ],
    tags: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL'],
  },
  {
    year: 'Jun 2026',
    title: 'B.Tech in Computer Science',
    sub: 'Graduated from JECRC University, Jaipur.',
    details: [
      'Finished B.Tech in Computer Science (Aug 2022 – Jun 2026).',
      'Earned four Microsoft certifications: AI-900, DP-900, AZ-900 and MB-920.',
      'Now looking for entry-level Software Development, Backend, Full-Stack and QA Automation roles.',
    ],
    tags: ['AI-900', 'DP-900', 'AZ-900', 'MB-920'],
  },
]

export const quickFacts = [
  ['Based in', 'Jaipur, Rajasthan, India'],
  ['Currently', 'Software Developer at RapiPay Fintech'],
  ['Education', 'B.Tech CSE, JECRC University (2026)'],
  ['Open to', 'Software Development · Backend · Full-Stack · QA Automation'],
  ['Core stack', 'Java, Spring Boot, React, TypeScript, PostgreSQL'],
]

export const skillGroups = [
  { title: 'Backend', items: ['Java', 'Spring Boot', 'REST APIs', 'JWT Authentication', 'Node.js', 'Maven'] },
  { title: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Redux', 'Vite'] },
  { title: 'Database', items: ['PostgreSQL', 'MySQL', 'Flyway'] },
  { title: 'Tools & Testing', items: ['Git', 'GitHub', 'Postman', 'TestNG', 'Rest Assured', 'IntelliJ IDEA', 'VS Code'] },
  { title: 'Fundamentals', items: ['DSA', 'DBMS', 'OOP', 'SDLC', 'C++', 'SQL'] },
  { title: 'Also', items: ['Flutter', 'Dart', 'Firebase', 'Google Cloud Platform'] },
]
