export const companyInfo = {
  name: "Princeton Consultants",
  tagline: "Optimization, Analytics & Technology Consulting",
  description:
    "We help organizations make better decisions through mathematical optimization, advanced analytics, and strategic technology consulting.",
  founded: 1981,
  email: "info@princetonconsultants.com",
  phone: "+1 (609) 987-8787",
};

export const navLinks = [
  { name: "Home", href: "/" },
  {
    name: "About Us",
    href: "/about",
    sublinks: [
      { name: "Our Story", href: "/about#story" },
      { name: "Leadership Team", href: "/about#leadership" },
      { name: "Partners", href: "/about#partners" },
      { name: "Code of Ethics", href: "/about#ethics" },
    ],
  },
  { name: "Clients", href: "/clients" },
  { name: "Methodology", href: "/methodology" },
  { name: "News", href: "/news" },
  { name: "Offices", href: "/offices" },
  { name: "Contact", href: "/contact" },
  { name: "Careers", href: "/careers" },
];

export const services = [
  {
    title: "Mathematical Optimization",
    description:
      "We build custom optimization models that help organizations allocate resources, schedule operations, and plan logistics with maximum efficiency.",
    icon: "optimization",
  },
  {
    title: "Advanced Analytics",
    description:
      "Our data scientists uncover actionable insights from your data using machine learning, predictive modeling, and statistical analysis.",
    icon: "analytics",
  },
  {
    title: "Technology Strategy",
    description:
      "We guide executive teams through technology decisions, from vendor selection to digital transformation roadmaps.",
    icon: "strategy",
  },
  {
    title: "Custom Software",
    description:
      "Our engineering team builds production-grade software solutions tailored to your unique business processes and requirements.",
    icon: "software",
  },
  {
    title: "AI & Machine Learning",
    description:
      "We design and deploy AI systems that automate complex decisions, from demand forecasting to intelligent document processing.",
    icon: "ai",
  },
  {
    title: "Change Management",
    description:
      "We help organizations successfully adopt new technologies and processes through structured change management programs.",
    icon: "change",
  },
];

export const teamMembers = [
  {
    name: "Steve Sashihara",
    role: "Chief Executive Officer",
    bio: "Steve has over 30 years of experience in management consulting and technology. He is the author of 'The Optimizer' and a recognized thought leader in operations research.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Maria Chen",
    role: "Chief Technology Officer",
    bio: "Maria leads our technology practice, bringing 20+ years of experience in enterprise architecture, cloud platforms, and AI systems.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "David Okonkwo",
    role: "VP of Analytics",
    bio: "David heads our analytics division, specializing in mathematical optimization and predictive modeling for Fortune 500 clients.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Sarah Mitchell",
    role: "VP of Client Services",
    bio: "Sarah ensures our clients receive exceptional service and measurable results. She manages relationships with our top-tier accounts.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "James Park",
    role: "Director of Engineering",
    bio: "James oversees our software development teams, ensuring we deliver robust, scalable solutions using modern engineering practices.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Elena Rodriguez",
    role: "Director of Operations",
    bio: "Elena manages firm operations and our tradition of giving program, coordinating community outreach and corporate responsibility initiatives.",
    image:
      "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&h=400&fit=crop&crop=face",
  },
];

export const clients = [
  {
    name: "TransGlobal Logistics",
    industry: "Transportation & Logistics",
    description:
      "Optimized fleet routing and scheduling, reducing operational costs by 23% and improving on-time delivery rates to 98.5%.",
    logo: "TG",
  },
  {
    name: "MedCore Health Systems",
    industry: "Healthcare",
    description:
      "Implemented predictive staffing models across 14 hospitals, improving patient wait times by 35% while reducing overtime costs.",
    logo: "MC",
  },
  {
    name: "Apex Financial Group",
    industry: "Financial Services",
    description:
      "Built real-time risk analytics platform processing 2M+ transactions daily with sub-second fraud detection capabilities.",
    logo: "AF",
  },
  {
    name: "Pinnacle Energy Corp",
    industry: "Energy & Utilities",
    description:
      "Developed grid optimization models that increased renewable energy utilization by 40% across the eastern seaboard.",
    logo: "PE",
  },
  {
    name: "Northstar Retail",
    industry: "Retail & E-Commerce",
    description:
      "Created demand forecasting system achieving 94% accuracy, reducing inventory waste by $12M annually.",
    logo: "NR",
  },
  {
    name: "Pacific Manufacturing",
    industry: "Manufacturing",
    description:
      "Deployed production scheduling optimization that increased throughput by 18% without additional capital expenditure.",
    logo: "PM",
  },
  {
    name: "Summit Telecom",
    industry: "Telecommunications",
    description:
      "Designed network capacity planning tools that reduced infrastructure spend by $45M while supporting 30% growth.",
    logo: "ST",
  },
  {
    name: "Atlas Government Solutions",
    industry: "Government & Defense",
    description:
      "Modernized legacy systems and built decision-support tools for resource allocation across multiple federal agencies.",
    logo: "AG",
  },
];

export const methodologySteps = [
  {
    step: 1,
    title: "Discovery & Assessment",
    description:
      "We begin by deeply understanding your business challenges, data landscape, and strategic objectives through stakeholder interviews and data audits.",
    details: [
      "Stakeholder interviews and workshops",
      "Current state assessment",
      "Data quality and availability review",
      "Opportunity identification and prioritization",
    ],
  },
  {
    step: 2,
    title: "Strategy & Design",
    description:
      "Our team designs a tailored solution architecture, selecting the right combination of optimization, analytics, and technology approaches.",
    details: [
      "Solution architecture design",
      "Technology stack selection",
      "ROI modeling and business case development",
      "Executive alignment and approval",
    ],
  },
  {
    step: 3,
    title: "Build & Iterate",
    description:
      "We develop solutions in agile sprints, delivering working increments every two weeks and incorporating feedback continuously.",
    details: [
      "Agile development sprints",
      "Model development and validation",
      "Integration with existing systems",
      "User acceptance testing",
    ],
  },
  {
    step: 4,
    title: "Deploy & Optimize",
    description:
      "We deploy solutions into production with comprehensive monitoring, then continuously optimize performance based on real-world results.",
    details: [
      "Production deployment and monitoring",
      "Performance benchmarking",
      "Continuous model improvement",
      "Knowledge transfer and training",
    ],
  },
  {
    step: 5,
    title: "Scale & Sustain",
    description:
      "We help you scale successful solutions across the organization and establish governance frameworks for long-term sustainability.",
    details: [
      "Enterprise-wide rollout planning",
      "Center of excellence establishment",
      "Governance and maintenance frameworks",
      "Ongoing strategic advisory",
    ],
  },
];

export const newsArticles = [
  {
    id: "1",
    title: "Princeton Consultants Named Top Analytics Firm for 2026",
    excerpt:
      "Recognized by Analytics Insight magazine for our innovative work in mathematical optimization and AI-driven decision systems.",
    date: "2026-03-15",
    category: "Awards",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=500&fit=crop",
    author: "Marketing Team",
  },
  {
    id: "2",
    title: "How Optimization is Transforming Supply Chain Resilience",
    excerpt:
      "Our latest whitepaper explores how mathematical optimization models are helping companies build more resilient and adaptive supply chains.",
    date: "2026-03-01",
    category: "Insights",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=500&fit=crop",
    author: "Steve Sashihara",
  },
  {
    id: "3",
    title: "Welcoming Our New VP of AI & Machine Learning",
    excerpt:
      "We are thrilled to announce Dr. Aisha Patel as our new VP of AI & Machine Learning, bringing decades of research and industry experience.",
    date: "2026-02-20",
    category: "New Hires",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop",
    author: "HR Team",
  },
  {
    id: "4",
    title: "Upcoming: Analytics Leadership Summit 2026",
    excerpt:
      "Join us at the Analytics Leadership Summit in New York City on April 15-16 for two days of insights on optimization and AI strategy.",
    date: "2026-02-10",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=500&fit=crop",
    author: "Events Team",
  },
  {
    id: "5",
    title: "Case Study: Reducing Healthcare Wait Times by 35%",
    excerpt:
      "Learn how we helped MedCore Health Systems implement predictive staffing models that dramatically improved patient experience.",
    date: "2026-01-25",
    category: "Case Studies",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=500&fit=crop",
    author: "David Okonkwo",
  },
  {
    id: "6",
    title: "The Business Case for Mathematical Optimization",
    excerpt:
      "Steve Sashihara shares insights on building compelling business cases for optimization initiatives that win executive buy-in.",
    date: "2026-01-10",
    category: "Blog",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    author: "Steve Sashihara",
  },
];

export const offices = [
  {
    city: "Princeton",
    state: "New Jersey",
    address: "100 Overlook Center, Suite 200",
    zip: "08540",
    phone: "+1 (609) 987-8787",
    email: "princeton@princetonconsultants.com",
    isHQ: true,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=500&fit=crop",
  },
  {
    city: "New York",
    state: "New York",
    address: "One World Trade Center, Suite 8500",
    zip: "10007",
    phone: "+1 (212) 555-0142",
    email: "nyc@princetonconsultants.com",
    isHQ: false,
    image:
      "https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?w=800&h=500&fit=crop",
  },
  {
    city: "Washington",
    state: "D.C.",
    address: "1100 Pennsylvania Avenue NW, Suite 400",
    zip: "20004",
    phone: "+1 (202) 555-0198",
    email: "dc@princetonconsultants.com",
    isHQ: false,
    image:
      "https://images.unsplash.com/photo-1501466044931-62695aada8e9?w=800&h=500&fit=crop",
  },
];

export const careers = [
  {
    id: "1",
    title: "Senior Optimization Engineer",
    department: "Analytics",
    location: "Princeton, NJ",
    type: "Full-time",
    description:
      "Design and implement mathematical optimization models for Fortune 500 clients. Requires expertise in linear programming, mixed-integer programming, and OR techniques.",
    requirements: [
      "MS/PhD in Operations Research, Mathematics, or related field",
      "5+ years experience with optimization tools (Gurobi, CPLEX)",
      "Strong Python/Julia programming skills",
      "Experience deploying models in production environments",
    ],
  },
  {
    id: "2",
    title: "Data Scientist",
    department: "Analytics",
    location: "New York, NY",
    type: "Full-time",
    description:
      "Apply machine learning and statistical methods to solve complex business problems. Work directly with clients to translate business questions into analytical frameworks.",
    requirements: [
      "MS in Data Science, Statistics, Computer Science, or related field",
      "3+ years experience in applied data science",
      "Proficiency in Python, R, and SQL",
      "Experience with cloud ML platforms (AWS SageMaker, GCP Vertex AI)",
    ],
  },
  {
    id: "3",
    title: "Full-Stack Software Engineer",
    department: "Engineering",
    location: "Princeton, NJ / Remote",
    type: "Full-time",
    description:
      "Build production-grade web applications and APIs that power our analytics and optimization solutions. Work in a fast-paced, collaborative environment.",
    requirements: [
      "BS in Computer Science or equivalent experience",
      "4+ years full-stack development experience",
      "Expertise in React/Next.js and Node.js/Python backends",
      "Experience with cloud infrastructure (AWS/GCP/Azure)",
    ],
  },
  {
    id: "4",
    title: "Management Consultant",
    department: "Strategy",
    location: "Washington, D.C.",
    type: "Full-time",
    description:
      "Lead client engagements in digital transformation and technology strategy. Help executives build business cases for analytics and optimization investments.",
    requirements: [
      "MBA from a top-tier program",
      "5+ years management consulting experience",
      "Strong analytical and presentation skills",
      "Experience in technology or data-driven consulting",
    ],
  },
  {
    id: "5",
    title: "Summer Analyst Intern",
    department: "Analytics",
    location: "Princeton, NJ",
    type: "Internship",
    description:
      "Join our summer program to work on real client projects alongside senior analysts. Gain hands-on experience in optimization and analytics consulting.",
    requirements: [
      "Currently pursuing BS/MS in quantitative field",
      "Strong programming skills (Python preferred)",
      "Coursework in statistics, optimization, or machine learning",
      "Excellent communication and teamwork skills",
    ],
  },
];

export const stats = [
  { value: "40+", label: "Years of Excellence" },
  { value: "500+", label: "Projects Delivered" },
  { value: "150+", label: "Enterprise Clients" },
  { value: "98%", label: "Client Satisfaction" },
];

export const testimonials = [
  {
    quote:
      "Princeton Consultants transformed our logistics operations. Their optimization models saved us $15M in the first year alone.",
    author: "Jennifer Walsh",
    title: "COO, TransGlobal Logistics",
  },
  {
    quote:
      "The team's deep technical expertise combined with genuine business understanding made them the ideal partner for our digital transformation.",
    author: "Robert Kim",
    title: "CTO, MedCore Health Systems",
  },
  {
    quote:
      "Their methodology is rigorous yet flexible. They delivered exactly what we needed, on time and within budget.",
    author: "Amanda Foster",
    title: "VP of Strategy, Apex Financial Group",
  },
];

export const partners = [
  { name: "Gurobi Optimization", type: "Technology Partner" },
  { name: "Amazon Web Services", type: "Cloud Partner" },
  { name: "Google Cloud Platform", type: "Cloud Partner" },
  { name: "Microsoft Azure", type: "Cloud Partner" },
  { name: "Snowflake", type: "Data Partner" },
  { name: "Databricks", type: "Analytics Partner" },
];

export const ethicsValues = [
  {
    title: "Integrity",
    description:
      "We conduct all business with the highest standards of honesty and transparency. Our recommendations are always in the best interest of our clients.",
  },
  {
    title: "Excellence",
    description:
      "We pursue excellence in every engagement, maintaining rigorous quality standards and continuously advancing our technical capabilities.",
  },
  {
    title: "Collaboration",
    description:
      "We work as true partners with our clients, fostering open communication and shared accountability for project outcomes.",
  },
  {
    title: "Innovation",
    description:
      "We stay at the forefront of technology and methodology, bringing cutting-edge solutions to complex business challenges.",
  },
  {
    title: "Respect",
    description:
      "We treat everyone with dignity and respect, valuing diverse perspectives and creating an inclusive environment for all.",
  },
  {
    title: "Responsibility",
    description:
      "We take responsibility for the impact of our work, ensuring ethical use of data and AI in all our solutions.",
  },
];
