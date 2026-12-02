export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: "Full Stack" | "Frontend" | "Mobile & Cloud" | "UI/UX";
  tags: string[];
  image: string;
  demoUrl: string;
  githubUrl?: string;
  featured: boolean;
  metrics?: string;
}

export interface MilestoneItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  location: string;
  description: string[];
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score?: string;
  description: string;
}

export interface SkillCategory {
  name: string;
  skills: {
    name: string;
    level: number; // 1-100
    highlight?: string;
  }[];
}

export const portfolioData = {
  personal: {
    name: "Protap Paul",
    title: "Junior Web Developer | Self-Taught Programmer",
    tagline: "Botany student transitioning into software engineering with a strong passion for clean code and modern web design.",
    bio: "I am an enthusiastic self-taught web developer currently pursuing my B.Sc. in Botany. My journey into tech is fueled by curiosity, analytical thinking, and a dedication to building modern, responsive web applications. Specializing in JavaScript/TypeScript, React, Next.js, and Node.js, I am excited to kickstart my professional software career.",
    location: "Dhaka, Bangladesh",
    email: "protappaul404@gmail.com",
    phone: "+880 1700-000000",
    availability: "Available for Junior Roles, Internships & Freelance",
    // Fresher friendly stats
    stats: [
      { label: "Projects Built", value: "3+" },
      { label: "Git Commits", value: "84+" },
      { label: "Hours of Coding", value: "250+" },
      { label: "Learning Drive", value: "100%" },
    ],
    social: {
      github: "https://github.com/protap-paul",
      linkedin: "https://www.linkedin.com/in/protap-paul404/?isSelfProfile=true",
      twitter: "https://twitter.com",
      email: "mailto:protappaul404@gmail.com",
    },
    resumeUrl: "https://drive.google.com/file/d/1RS7FMzqI-469fOkvhS7NwPfNCVR2RJ04/view?usp=sharing",
    avatarUrl: "/hero-logo.jpg",
    avatarFallback: "/avatar.svg",
  },

  aboutHighlights: [
    {
      title: "Passionate & Fast Learner",
      description: "Quickly grasp new frameworks, libraries, design patterns, and internal company workflows.",
      icon: "Zap",
    },
    {
      title: "Modern Tech Foundation",
      description: "Trained on latest standards: Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.",
      icon: "Code2",
    },
    {
      title: "Pixel-Perfect & Mobile First",
      description: "Obsessed with clean UI, fluid responsiveness across devices, and intuitive user experiences.",
      icon: "Layout",
    },
    {
      title: "Strong Work Ethic & Growth Mindset",
      description: "Self-driven builder, receptive to constructive code reviews, and committed to continuous improvement.",
      icon: "ShieldCheck",
    },
  ],

  codeSnippet: `// Developer Profile
const developer: JuniorDeveloper = {
  name: "Protap Paul",
  focus: "Full Stack & Frontend Engineering",
  passion: "Writing clean code & continuous learning",
  stack: ["Next.js", "React", "TypeScript", "TailwindCSS", "Node.js", "MongoDB"],
  experienceLevel: "Entry-Level / Fresher (Active Project Builder)",
  curiosity: "Infinity",
  status: "🚀 Ready for Junior Roles & Internships"
};`,

  skillCategories: [
    {
      name: "Frontend",
      skills: [
        { name: "React / Next.js", level: 90, highlight: "App Router, Hooks, Components" },
        { name: "TypeScript", level: 85, highlight: "Types, Interfaces, Clean Code" },
        { name: "JavaScript (ES6+)", level: 92, highlight: "Async/Await, DOM, Promises" },
        { name: "Tailwind CSS", level: 95, highlight: "Modern styles, Responsive layout" },
        { name: "HTML5 & CSS3", level: 96, highlight: "Semantic tags, Flexbox, Grid" },
      ],
    },
    {
      name: "Backend",
      skills: [
        { name: "Node.js & Express", level: 82, highlight: "REST APIs, Middleware, Routing" },
        { name: "Authentication", level: 80, highlight: "JWT, Session, Secure Cookies" },
        { name: "RESTful API Design", level: 85, highlight: "CRUD, Status codes, Validation" },
      ],
    },
    {
      name: "Database & Cloud",
      skills: [
        { name: "MongoDB & Mongoose", level: 86, highlight: "NoSQL, Schema modeling, CRUD" },
        { name: "Git & GitHub", level: 90, highlight: "Branching, PRs, Version control" },
        { name: "Vercel & Deployment", level: 88, highlight: "CI/CD, Hosting, Env variables" },
      ],
    },
    {
      name: "Tools & Workflow",
      skills: [
        { name: "VS Code & Debugging", level: 94, highlight: "Fast dev workflow & shortcuts" },
        { name: "Figma to Code", level: 85, highlight: "Translating mockups accurately" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "fitlog",
      title: "FitLog - Workout Library",
      category: "Frontend",
      featured: true,
      description: "A workout library for exploring exercises by muscle group, equipment, duration, calories, and rating, with a personal training plan.",
      longDescription: "FitLog helps users browse a library of 12 workouts, review exercise details, and organize lifts into a training plan.",
      tags: ["Workout Library", "Training Plans", "Exercise Details"],
      image: "/fit-log-project.png",
      demoUrl: "https://fit-log-seven-xi.vercel.app/",
      metrics: "12 Workouts",
    },
    {
      id: "dev-stack",
      title: "Dev Stack - Technology Stack Builder",
      category: "Frontend",
      featured: true,
      description: "An interactive catalog for exploring technologies across development categories and building a personalized stack.",
      longDescription: "Dev Stack lets users compare frontend, backend, database, language, styling, DevOps, and tooling options, then add technologies to a custom stack.",
      tags: ["Technology Catalog", "Stack Builder", "Interactive UI"],
      image: "/dev-stack-project.png",
      demoUrl: "https://celadon-kangaroo-ad2f83.netlify.app/",
      metrics: "15 Technologies",
    },
    {
      id: "connectHope",
      title: "ConnectHope - Social Development Events Platform",
      category: "Full Stack",
      featured: true,
      description:
        "A community platform that helps people discover, create, and participate in social development events.",
      longDescription:
        "ConnectHope enables users to explore upcoming community initiatives such as cleanup campaigns, tree plantation programs, and donation drives. Users can join events, create and manage their own events, and track their participation through a personalized dashboard.",
      tags: [
        "Event Discovery",
        "Event Management",
        "Community Participation",
        "Authentication",
        "Full Stack"
      ],
      image: "/ConnectHope-project.png",
      demoUrl: "https://connect-hope-client-vd76-beryl.vercel.app/",
      metrics: "3 Event Categories"
    },
    {
      id: "pizzaHub",
      title: "PizzaHub - Multi-Vendor Pizza Ordering Platform",
      category: "Full Stack",
      featured: true,
      description:
        "A full-stack multi-vendor pizza ordering platform where customers can explore menus, order pizzas, and manage their purchases.",
      longDescription:
        "PizzaHub is a multi-vendor food ordering platform that connects customers with pizza vendors. Customers can discover pizza menus, search and filter items, manage their favorites, and place orders. Vendors can register their businesses, manage menu items, and handle customer orders through a dedicated dashboard. The platform also includes secure authentication, role-based access control, order tracking, reviews and ratings, and email notifications.",
      tags: [
        "Multi-Vendor Platform",
        "Pizza Ordering",
        "Menu Management",
        "Authentication",
        "Role-Based Access Control",
        "Order Management",
        "Reviews & Ratings",
        "Full Stack"
      ],
      image: "/PizzaHub-project.png",
      demoUrl: "https://pizzahub-client-sigma.vercel.app",
      metrics: "Customer & Vendor Dashboards"
    },
  ] as Project[],


  journeyMilestones: [
    {
      id: "web-development-start",
      title: "Started Web Development Journey",
      subtitle: "Building Software Engineering Foundations",
      period: "2026 - Present",
      location: "Self-Learning",
      description: [
        "Started learning web development and programming fundamentals.",
        "Built foundational skills in HTML, CSS, JavaScript, and React.",
        "Practiced creating responsive and interactive web interfaces.",
      ],
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Responsive Design",
      ],
    },
    {
      id: "full-stack-development",
      title: "Full-Stack Development",
      subtitle: "Building Practical Web Applications",
      period: "2026 - Present",
      location: "Online Learning & Projects",
      description: [
        "Learning full-stack development with Next.js, Node.js, and Express.js.",
        "Working with MongoDB, REST APIs, authentication, and authorization.",
        "Building practical projects, including PizzaHub and ConnectHope.",
        "Practicing Git, GitHub, and application deployment.",
      ],
      skills: [
        "Next.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST API",
        "Authentication",
        "Git & GitHub",
      ],
    },
  ],

  education: [
    {
      id: "botany-honours",
      degree: "BSc (Honours) in Botany",
      institution: "Ashek Mahmud College, National University",
      period: "2026 - Present",
      description:
        "Pursuing a 4-year Bachelor of Science (Honours) degree in Botany at Ashek Mahmud College under the National University of Bangladesh, alongside independently learning web development and software engineering.",
    },
  ],


  whyHireMe: [
    {
      title: "Enthusiastic & Fast Learner",
      description: "Without legacy baggage, I adapt quickly to your team's code conventions, tech stack, and workflow.",
      badge: "Adaptability",
    },
    {
      title: "Trained on Modern Tech",
      description: "I build with the latest ecosystem tools: Next.js 16, React 19, TypeScript, and Tailwind CSS v4.",
      badge: "Modern Stack",
    },
    {
      title: "Growth Mindset & Curiosity",
      description: "I actively seek feedback, love code reviews, and spend every day improving my craft and learning.",
      badge: "Coachability",
    },
    {
      title: "Strong Builder Mindset",
      description: "I don't just follow tutorials — I build real, functioning, responsive applications from scratch.",
      badge: "Hands-on",
    },
  ],
};
