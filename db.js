/* =========== Education & Diplomas ===========  */
export const education = [
  {
    id: 1,
    title: "B.Sc. in Communication & Electronics Engineering",
    institution: "Shoubra Faculty of Engineering – Benha University",
    description:
      "Fourth-year engineering student. Cumulative Grade: Excellent. Core focus on Digital IC Design, Computer Architecture, Communication Systems, Electronics, and ICPC Competitive Programming.",
    period: "2022 – 2027 (Expected)",
    icon: "fa-solid fa-graduation-cap",
    status: "Cumulative Grade: Excellent",
  },
  {
    id: 6,
    title: "ASP.NET Backend Development Career Training",
    institution: "TechMaster Academy (Supervised by Eng. Mohamed Ayman)",
    description:
      "Intensive 8-week backend engineering program (40 hrs/week) covering .NET 10, C# 13, ASP.NET Core Minimal APIs, Modular Clean Architecture across 25 independent projects, EF Core Code-First, SQL Server, and FluentValidation. Architected CareSync modern healthcare platform as the capstone project.",
    period: "Aug 2026 – Oct 2026",
    icon: "fa-solid fa-server",
    status: "Completed",
  },
  {
    id: 5,
    title: "Front-End Development — Gig Skill Boost Program",
    institution: "Nile University (NU IECC) & Banque Misr Foundation",
    description:
      "Intensive Front-End & Full-Stack development training offered by Nile University's Innovation, Entrepreneurship and Competitiveness Center (IECC) and funded by Banque Misr Foundation for Community Development. Specialized in modern React 18, TypeScript, Tailwind CSS, API architectures, authentication, and agile team delivery, culminating in the enterprise GEM Gym & Membership Management System capstone project.",
    period: "Completed: Sep 2026",
    icon: "fa-brands fa-react",
    status: "Completed",
  },
  {
    id: 2,
    title: "Digital IC Design Diploma (RTL-to-GDSII ASIC Flow)",
    institution: "ElGolf Training Center · Under supervision of Eng. Ali M. Eltemsah",
    description:
      "Comprehensive 3-month ASIC flow training covering synthesizable Verilog RTL, QuestaSim self-checking testbenches, TCL scripting, STA, low-power design, Synopsys SpyGlass Lint/CDC/RDC (0 fatal, 0 unresolved), Design Compiler Ultra synthesis, DFT Compiler (4 scan chains, 99.65% ATPG coverage), Formality logical equivalence, Cadence First Encounter PnR (0 DRC/LVS), PrimeTime PX power signoff (0.4061 mW), and SDF-annotated GLS. Capstone: RTL-to-GDSII Implementation of a Low-Power Multi-Clock Domain SoC Controller.",
    period: "Jun 2026 – Sep 2026",
    icon: "fa-solid fa-microchip",
    status: "Grade: Excellent",
  },
  {
    id: 3,
    title: ".NET Full Stack Development Training",
    institution: "DEPI Program (Digital Egypt Pioneers Initiative)",
    description:
      "Learned C#, ASP.NET MVC, RESTful APIs, EF Core, LINQ, SQL Server, and full-stack project development. Built scalable enterprise applications integrating React frontends with .NET backends.",
    period: "Jun 2025 – Dec 2025",
    icon: "fa-solid fa-code",
    status: "Completed",
  },
  {
    id: 4,
    title: "Front-End & React Development Training",
    institution: "ITI (Information Technology Institute)",
    description:
      "Covered advanced front-end architecture including React, Routing, State Management, Authentication, and API integration. Developed SkilledBridge Freelancing Platform with full authentication & protected routes.",
    period: "Completed: 2025",
    icon: "fa-brands fa-react",
    status: "Completed",
  },
];

/* =========== Experiences ===========  */
export const experiences = [
  {
    role: "ASP.NET Backend Developer Trainee",
    organization: "TechMaster Academy · Intensive Career Program",
    duration: "Aug 2026 – Oct 2026 · 2 mos",
    details: [
      "Engineered CareSync, a 25-project enterprise healthcare management platform utilizing .NET 10, C# 13, and ASP.NET Core Minimal APIs.",
      "Architected Modular Clean Architecture with strict domain boundaries across Patient, Doctor, and Admin modules.",
      "Designed and optimized SQL Server database persistence using EF Core Code-First migrations, automated seeders, and Auditable Interceptors.",
      "Implemented role-based authorization, FluentValidation pipelines, centralized global exception middleware, and interactive Swagger/OpenAPI documentation.",
      "Integrated backend endpoints with a responsive React 19 + TypeScript frontend deployed on Vercel.",
    ],
  },
  {
    role: ".NET Web Development Trainee",
    organization: "Information Technology Institute (ITI)",
    duration: "Aug 2026 – Sep 2026 · 144 hrs",
    details: [
      "Completed 144 hours of intensive professional training in enterprise web development using .NET under supervision of ITI.",
      "Mastered C# programming, object-oriented architecture, ASP.NET MVC, and Entity Framework ORM.",
      "Designed and queried relational databases with Microsoft SQL Server, focusing on database normalization and schema design.",
      "Trained on Generative AI, autonomous AI agents, and workflow automation for modern developer productivity.",
      "Gained practical knowledge in freelancing fundamentals, project scoping, client communication, and freelance delivery.",
    ],
  },
  {
    role: "Front-End Developer Trainee",
    organization: "Gig Skill Boost Program · Nile University (NU IECC) & Banque Misr Foundation",
    duration: "Jul 2026 – Sep 2026 · 3 mos",
    details: [
      "Collaborated in an agile cross-functional team to design and build GEM, an enterprise-grade full-stack gym and membership management platform.",
      "Engineered modern responsive front-end interfaces using React 18, TypeScript, Tailwind CSS, and Vite with custom SVG analytics charts.",
      "Integrated front-end views with Python (FastAPI) backend services, SQLAlchemy 2.0, Pydantic v2, and secure JWT authentication.",
      "Implemented key modules including Public Portal & digital QR pass lookup, 1-click reception check-in with live visitor counter, multi-branch switching, BMI tracking, and executive analytics dashboard.",
    ],
  },
  {
    role: "Digital IC Design & RTL Engineer Trainee",
    organization: "Digital IC Design Diploma (Supervised by Eng. Ali M. Eltemsah)",
    duration: "Jun 2026 – Sep 2026 · 3 mos",
    details: [
      "Engineered an autonomous multi-clock domain SoC controller from Verilog RTL down to signoff GDSII with oversampled UART, 12-state master FSM (SYS_CTRL), latch-based clock gating (TLATNCAX12M), and dual-clock asynchronous FIFO with Gray-code synchronizers.",
      "Achieved 100% self-checking verification pass in QuestaSim and clean signoff in Synopsys SpyGlass with 0 fatal errors and 0 unresolved CDC/RDC crossings.",
      "Synthesized 1,856 cells with zero setup violations in Design Compiler Ultra, and inserted 4 scan chains (379 scan FFs) achieving 99.65% ATPG test coverage in DFT Compiler.",
      "Proved 100% Pre-PnR and Post-PnR logical equivalence in Synopsys Formality and closed physical design in Cadence First Encounter with 0 DRC, 0 LVS, 0 Antenna, and positive slack.",
      "Verified signoff power at 0.4061 mW in Synopsys PrimeTime PX and passed 6/6 Gate-Level Simulation test cases under full SDF timing back-annotation.",
    ],
  },
  {
    role: "Full-Stack .NET Developer Trainee",
    organization: "Coding Developer · Internship (Remote)",
    duration: "Jan 2026 · 1 mo",
    details: [
      "Worked on Appsales ERP, a real-world enterprise system for managing sales operations, customers, branches, and financial transactions.",
      "Developed responsive frontend interfaces using React, Vite, and modern UI libraries.",
      "Built RESTful APIs using ASP.NET Core and integrated frontend/backend communication with JWT authentication.",
      "Designed and managed relational databases with SQL Server and Entity Framework Core.",
    ],
  },
  {
    role: "Full Stack .NET Trainee",
    organization: "Digital Egypt Pioneers Initiative (DEPI)",
    duration: "Jun 2025 – Dec 2025 · 7 mos",
    details: [
      "Completed Full Stack .NET Development training covering both front-end and back-end technologies.",
      "Practiced C#, ASP.NET MVC, EF Core, LINQ, SQL Server, and REST APIs.",
      "Built responsive front-end applications with React, TypeScript, and Tailwind CSS.",
      "Developed Learnify LMS as an end-to-end full-stack capstone project.",
    ],
  },
  {
    role: "Front-End Instructor",
    organization: "Shoubra Faculty of Engineering",
    duration: "Feb 2024 – Present",
    details: [
      "Taught HTML, CSS, and JavaScript to engineering students in structured workshops.",
      "Mentored students in building responsive websites and solving technical problems.",
      "Conducted code reviews and guided students through best programming practices.",
    ],
  },
  {
    role: "ICPC Competitive Programmer",
    organization: "Shoubra Faculty of Engineering ICPC Community",
    duration: "2022 – 2024",
    details: [
      "Trained in advanced Data Structures and Algorithms (C++ / Python) under time pressure.",
      "Competed in regional algorithmic contests and solved complex computational problems.",
    ],
  },
  {
    role: "Telecommunications Trainee",
    organization: "National Telecommunication Institute (NTI)",
    duration: "Aug 2025 – Sep 2025",
    details: [
      "Studied 2G/3G mobile communications, GSM/UMTS architecture, signaling protocols, and mobility management (Scored 99%).",
      "Gained hands-on knowledge in wireless network protocols and security mechanisms.",
    ],
  },
];

/* =========== Services ===========  */
export const services = [
  {
    id: 1,
    title: "Digital IC & RTL Design",
    icon: "⚡",
    description:
      "Design synthesizable RTL architectures in Verilog HDL & VHDL, including FSMs, multi-clock systems, FIFOs, ALUs, UARTs, and custom digital hardware blocks.",
  },
  {
    id: 2,
    title: "RTL Verification & EDA Tools",
    icon: "🔬",
    description:
      "Build self-checking testbenches in ModelSim/Questa, perform Lint/CDC/RDC analysis with SpyGlass, logic synthesis in Design Compiler, and formal verification in Formality.",
  },
  {
    id: 3,
    title: "Full-Stack Web Development",
    icon: "🌐",
    description:
      "Build high-performance web applications using React, Vite, Tailwind CSS on the frontend with robust ASP.NET Core & C# backend services.",
  },
  {
    id: 4,
    title: "Embedded Systems & Firmware",
    icon: "🔌",
    description:
      "Develop embedded firmware in C for 8051 and microcontrollers, implementing UART/SPI protocols, sensor interfacing, and hardware peripherals.",
  },
  {
    id: 5,
    title: "RESTful API & Database Architecture",
    icon: "⚙️",
    description:
      "Architect secure REST APIs with JWT authentication, relational database modeling in SQL Server, EF Core, and optimized query execution.",
  },
  {
    id: 6,
    title: "Technical Training & Mentorship",
    icon: "📚",
    description:
      "Deliver hands-on instruction in digital logic, programming (C++, C#, JS, Verilog), and web development for university students and engineers.",
  },
];

/* =========== Skills ===========  */
export const skills = [
  // HDL & Digital IC Design
  { name: "Verilog HDL", icon: "devicon-embeddedc-plain", category: "Digital IC & RTL" },
  { name: "VHDL", icon: "fa-solid fa-microchip", category: "Digital IC & RTL" },
  { name: "Synopsys Design Compiler", icon: "fa-solid fa-gears", category: "Digital IC & RTL" },
  { name: "SpyGlass (Lint/CDC/RDC)", icon: "fa-solid fa-shield-halved", category: "Digital IC & RTL" },
  { name: "Formality (Equivalence)", icon: "fa-solid fa-code-compare", category: "Digital IC & RTL" },
  { name: "ModelSim / QuestaSim", icon: "fa-solid fa-wave-square", category: "Digital IC & RTL" },
  { name: "Static Timing Analysis (STA)", icon: "fa-solid fa-stopwatch", category: "Digital IC & RTL" },
  { name: "Vivado & FPGA", icon: "fa-solid fa-server", category: "Digital IC & RTL" },

  // Programming & Software
  { name: "TypeScript", icon: "devicon-typescript-plain", category: "Programming" },
  { name: "C++", icon: "devicon-cplusplus-plain", category: "Programming" },
  { name: "C# / .NET", icon: "devicon-csharp-plain", category: "Programming" },
  { name: "C (Embedded)", icon: "devicon-c-plain", category: "Programming" },
  { name: "Python", icon: "fa-brands fa-python", category: "Programming" },
  { name: "JavaScript", icon: "fa-brands fa-js", category: "Programming" },
  { name: "SQL", icon: "fas fa-database", category: "Programming" },
  { name: "TCL Scripting", icon: "fa-solid fa-terminal", category: "Programming" },

  // Web & Backend Frameworks
  { name: "React", icon: "fa-brands fa-react", category: "Web & Backend" },
  { name: "ASP.NET Core", icon: "devicon-dotnetcore-plain", category: "Web & Backend" },
  { name: "Tailwind CSS", icon: "devicon-tailwindcss-plain", category: "Web & Backend" },
  { name: "Zustand & TanStack", icon: "fa-solid fa-layer-group", category: "Web & Backend" },
  { name: "SQL Server", icon: "devicon-microsoftsqlserver-plain", category: "Web & Backend" },
  { name: "REST APIs & JWT", icon: "fa-solid fa-plug", category: "Web & Backend" },

  // Hardware & Tools
  { name: "8051 Microcontroller", icon: "fa-solid fa-microchip", category: "Tools & Hardware" },
  { name: "Cryptography (ZKP/RSA)", icon: "fa-solid fa-key", category: "Tools & Hardware" },
  { name: "Docker & CI/CD", icon: "devicon-docker-plain", category: "Tools & Hardware" },
  { name: "MATLAB", icon: "devicon-matlab-plain", category: "Tools & Hardware" },
  { name: "Git & GitHub", icon: "fa-brands fa-github", category: "Tools & Hardware" },
  { name: "Linux", icon: "fa-brands fa-linux", category: "Tools & Hardware" },
  { name: "VS Code & Visual Studio", icon: "devicon-visualstudio-plain", category: "Tools & Hardware" },
];

/* =========== Certifications ===========  */
export const certifications = [
  {
    id: 18,
    title: "Digital IC Design Diploma (RTL-to-GDSII ASIC Flow)",
    issuer: "ElGolf Training Center · Eng. Ali Mohamed El-Temsah",
    year: "2026",
    completionDate: "10/2026",
    duration: "3 Complete Months",
    link: "https://drive.google.com/file/d/1sjQGbx7GO9KAvB8iKBx2VjRZlM2_95sv/view?usp=sharing",
    description:
      "Certificate of Completion with Grade: Excellent for three complete months of intensive Digital IC Design Training supervised by Eng. Ali M. Eltemsah. Covered the full RTL-to-GDSII flow: synthesizable Verilog, self-checking testbenches, SpyGlass Lint/CDC/RDC, Synopsys Design Compiler, DFT insertion & ATPG, Formality equivalence, Cadence First Encounter PnR, PrimeTime PX power, and SDF-annotated GLS.",
    skills: ["Verilog HDL", "RTL-to-GDSII", "ASIC Flow", "SpyGlass", "Design Compiler", "DFT", "Formality", "Encounter", "PrimeTime"],
    image: "/assets/El-Temsah_Certificate.png",
  },
  {
    id: 17,
    title: "ASP.NET Backend Development Career Training",
    issuer: "TechMaster Academy",
    year: "2026",
    completionDate: "10/2026",
    duration: "8 Weeks (40 hrs/week)",
    link: "https://drive.google.com/file/d/1YdZ_Pu-P5jKpjBVXnQ2xkw2bTkDWxI_v/view?usp=sharing",
    description:
      "Certificate of Appreciation for successfully completing the ASP.NET Backend Development Training with strong proficiency in building scalable and maintainable backend applications. Mentored by Eng. Mohamed Ayman and Eng. Tarek Magdy. Built CareSync healthcare platform as the capstone project.",
    skills: [".NET 10", "C# 13", "ASP.NET Core", "Clean Architecture", "EF Core", "SQL Server", "Minimal APIs", "REST APIs"],
    image: "/assets/TechMaster.png",
  },
  {
    id: 16,
    title: "Front-End Development — Gig Skill Boost Program",
    issuer: "Nile University (IECC) & Banque Misr Foundation",
    year: "2026",
    completionDate: "26/09/2026",
    link: "https://drive.google.com/file/d/1EPiN--nY7B36o1-sG398dHalfCsYJrAW/view?usp=sharing",
    description:
      "Successfully completed the Front End Development course in the Gig Skill Boost Program, offered by Nile University Innovation, Entrepreneurship and Competitiveness Center (NU IECC) and funded by Banque Misr Foundation for Community Development. Developed GEM, an enterprise gym and membership management system, as the capstone project.",
    skills: ["React 18", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "Full-Stack", "REST APIs"],
    image: "/assets/Guru.png",
  },
  {
    id: 15,
    title: "Web Development using .NET (144 hrs)",
    issuer: "Information Technology Institute (ITI)",
    year: "2026",
    completionDate: "25/09/2026",
    duration: "144 Hours",
    link: "https://drive.google.com/file/d/1QIRjCe3RdkxhBjPP6NE5Mmc1I6lffEHw/view?usp=sharing",
    description:
      "Completed 144 hours of intensive professional training at ITI covering Database Fundamentals using SQL Server (24 hrs), C# Programming Fundamentals (42 hrs), Entity Framework (18 hrs), ASP.NET MVC (36 hrs), Generative AI, AI Agents & Workflow Automation (12 hrs), and Freelancing Fundamentals (12 hrs). Issued under chairmanship of Dr. Heba Saleh.",
    skills: [".NET", "C#", "ASP.NET MVC", "Entity Framework", "SQL Server", "Generative AI", "AI Agents", "Freelancing"],
    image: "/assets/ITI_Certification_.NET2.jpg.jpeg",
  },
  {
    id: 14,
    title: "Digital System Design using Verilog HDL",
    issuer: "Verilog HDL Certification",
    year: "2026",
    credentialId: "21U5YDGcWC",
    duration: "6 Hours, 51 Minutes",
    completionDate: "03/05/2026",
    link: "https://drive.google.com/file/d/1IvVeXbzjwm_YrBRYG0__CvY4ssp_OEc_/view?usp=sharing",
    description:
      "Comprehensive certification in RTL design, simulation, testbench architecture, and synthesis workflows in Verilog HDL. Completed on 03/05/2026 (Duration: 6 Hours, 51 Minutes · Credential ID: 21U5YDGcWC).",
    skills: ["Verilog HDL", "RTL Design", "Simulation", "Testbench", "Digital Logic"],
    image: "/assets/maharatic-digital.png",
  },
  {
    id: 11,
    title: "Mobile Communication Networks (2G & 3G) - 99% Score",
    issuer: "National Telecommunications Institute (NTI)",
    year: "2025",
    link: "https://drive.google.com/file/d/1MYAhdnl2VKToo1-sAyuCTwYXtCWHEpp0/view?usp=sharing",
    description:
      "Completed 72-hour intensive training on GSM/UMTS mobile network architecture, signaling protocols, RF, mobility management, and security mechanisms.",
    skills: ["Wireless Comm", "GSM", "3G UMTS", "RF Engineering", "Signaling"],
    image: "/assets/NTI_MTCN.jpg",
  },
  {
    id: 13,
    title: "Full-Stack .NET Web Developer",
    issuer: "Digital Egypt Pioneers Initiative (DEPI)",
    year: "2026",
    link: "https://drive.google.com/file/d/1j8eZ8ZWneSrI8BYFnhmbPHlgvRMyyHKT/view?usp=sharing",
    description:
      "Comprehensive DEPI training as a Full-Stack .NET Web Developer, covering frontend React, backend ASP.NET Core, JWT authentication, and database-driven enterprise applications.",
    skills: ["DotNet", "ASP.NET Core", "React", "SQL Server", "JWT", "REST APIs"],
    image: "/assets/DEPI.jpg",
  },
  {
    id: 12,
    title: "GDG on Campus Competition - Unix Smart Campus Project",
    issuer: "GDG on Campus Benha University SB",
    year: "2025",
    link: "https://drive.google.com/file/d/1QdpRPFrIgHUWG_KLXRzBfWHEUJAh4XSo/view?usp=sharing",
    description:
      "Awarded for developing the Unix Smart Campus project, an integrated full-stack solution improving university operations and student workflows.",
    skills: ["React", "ASP.NET", "SQL Server", "JWT", "REST APIs"],
    image: "/assets/Unix_GDG.jpeg",
  },
  {
    id: 2,
    title: "Front-End Development Training",
    issuer: "ITI (Information Technology Institute)",
    year: "2025",
    link: "",
    description:
      "Intensive front-end training focused on modern frameworks, state management, and advanced web development practices.",
    skills: ["React.js", "JavaScript", "Routing", "State Management", "API Integration"],
    image: "/assets/ITI_Certification_React.jpg",
  },
  {
    id: 1,
    title: "JavaScript Certificate",
    issuer: "Mahara_Tech",
    year: "2024",
    link: "https://drive.google.com/file/d/1dW_0IB0zs43s18eem2gAo7Hnxecrs2Kh/view?usp=drivesdk",
    description:
      "Covered core JavaScript concepts including DOM manipulation, events, asynchronous programming, and ES6+ features.",
    skills: ["JavaScript", "DOM Manipulation", "ES6+", "Problem Solving"],
    image: "/assets/JSMahartecCR.png",
  },
  {
    id: 9,
    title: "Web Development Instructor",
    issuer: "MSP Student Activity",
    year: "2024",
    link: "https://drive.google.com/file/d/1N4IK0fOk4jwqj-VbHTvEryhcJEr8F8ZP/view?usp=sharing",
    description:
      "Recognized for delivering training sessions in web development, covering HTML, CSS, and JavaScript fundamentals.",
    skills: ["HTML", "CSS", "JavaScript", "Teaching", "Mentorship"],
    image: "/assets/WebHead.png",
  },
  {
    id: 3,
    title: "Telecommunications & Comm Systems",
    issuer: "Systel Telecom & ITIDA",
    year: "2024",
    link: "https://drive.google.com/file/d/1Kg8IBURz_8kwNmjWF-lj0Vf8Ix5mnjWO/view?usp=sharing",
    description:
      "Practical summer training covering modern telecommunication systems, networking protocols, and signal transmission.",
    skills: ["Telecommunications", "Wireless", "Networking"],
    image: "/assets/SystelCR.png",
  },
];

/* =========== Projects ===========  */
export const projects = [
  {
    id: 111,
    title: "CareSync — Modern Clinic & Healthcare Management Platform",
    description:
      "A comprehensive enterprise healthcare platform designed to streamline clinical workflows across three integrated portals: (1) Patient Portal with online appointment booking across specialized departments, health vitals tracking (blood pressure, blood glucose, heart rate), digital E-Prescriptions, lab reports, and billing history; (2) Doctor Portal with real-time patient queue management, clinical consultation notes, diagnostic records, and prescription generation; and (3) Admin Portal with operational KPI dashboards (occupancy, clinic revenue, daily visits), department/doctor directory, appointment auditing, and administrative activity logs. Architected with .NET 10, C# 13, ASP.NET Core Minimal APIs, and Modular Clean Architecture across 25 independent projects with EF Core, SQL Server, FluentValidation, Global Exception Middleware, and OpenAPI/Swagger documentation, connected to a React 19 + TypeScript frontend.",
    date: "October 2026",
    duration: "8 weeks · Capstone",
    tags: [
      ".NET 10",
      "C# 13",
      "ASP.NET Core",
      "Minimal APIs",
      "Clean Architecture",
      "EF Core",
      "SQL Server",
      "FluentValidation",
      "Swagger",
      "React 19",
      "TypeScript",
      "Full-Stack",
    ],
    image: "/assets/caresync.png",
    links: {
      demo: "https://clinic-mange-techmaster.vercel.app",
      github: "https://github.com/nadaashraf25003/clinic-mange-techmaster",
      swagger: "https://tech-master-clinic-management.runasp.net/swagger",
    },
  },
  {
    id: 110,
    title: "GEM — Modern Gym & Membership Management System",
    description:
      "An enterprise-grade full-stack platform designed to digitize and automate daily gym operations. Capstone project for the Gig Skill Boost Program (Nile University & Banque Misr Foundation). Key features include: Public Portal with membership tiers, online registration & digital QR pass lookup; Multi-Branch Support with real-time switching; Fast Reception Check-In with 1-click QR/ID check-in & live visitor counter; 1-Click Member Approval workflow; Members & Plans directory with expiration status badges; Biometric & BMI Tracker with weight trend analytics; Coach Rosters & weekly timetables; Multi-channel Billing & Invoices (Cash/Card/Transfer) with printable receipts; and an Executive Dashboard with real-time KPI metrics and revenue charts.",
    date: "September 2026",
    duration: "Capstone Project",
    tags: [
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "Pydantic",
      "SQLite",
      "JWT Auth",
      "Vite",
      "Full-Stack",
    ],
    image: "/assets/GYM_GURU.png",
    links: {
      demo: "https://fitness-my-gym.vercel.app/",
      github: "https://github.com/nadaashraf25003/Fitness",
      video: "https://drive.google.com/file/d/1DjIiwXyp75QDffN4IPd3l4szk97k__bX/view",
    },
  },
  {
    id: 109,
    title: "Azkar Platform — Full-Stack Islamic Web Application",
    description:
      "A modern, full-featured Islamic web platform engineered with Modular Clean Architecture and Domain-Driven Design (DDD). Features .NET 10 / ASP.NET Core backend with CQRS (MediatR), EF Core, SQL Server, JWT Role-Based Auth, and FluentValidation, alongside a React 19 + TypeScript + Vite frontend with TanStack Query. Includes Daily Adhkar with smart counters, Prophetic Biography (Seerah Timeline) for Makkah & Madinah eras, Community Q&A with verified scholar answers, Digital Tasbeeh, Kids Zone with moral quizzes, and a comprehensive Admin Management Portal.",
    date: "February 2026",
    duration: "2 months",
    tags: [
      ".NET 10",
      "ASP.NET Core",
      "React 19",
      "TypeScript",
      "Clean Architecture",
      "CQRS / MediatR",
      "SQL Server",
      "TanStack Query",
      "JWT Auth",
      "Full-Stack",
    ],
    image: "/assets/Azkar.png",
    links: {
      demo: "https://azkar-webapp.vercel.app/",
      github: "https://github.com/nadaashraf25003/Azkar",
    },
  },
  {
    id: 101,
    title: "RTL-to-GDSII Implementation of a Low-Power Multi-Clock Domain SoC Controller",
    description:
      "An autonomous multi-clock domain SoC controller designed and implemented from Verilog RTL down to signoff GDSII. Features oversampled UART RX/TX, a 12-state master controller FSM (SYS_CTRL), register file, 16-bit ALU with latch-based clock gating (TLATNCAX12M) to eliminate dynamic power when idle, and dual-clock asynchronous FIFO with Gray-code synchronizers for safe CDC. Successfully achieved complete ASIC signoff: 100% testbench pass in QuestaSim; 0 fatal errors and 0 unresolved CDC/RDC crossings in Synopsys SpyGlass; zero setup violations across 1,856 cells in Design Compiler Ultra; 99.65% ATPG test coverage (4 scan chains, 379 scan FFs) in DFT Compiler; 100% equivalence in Formality; clean PnR in Cadence First Encounter (0 DRC, 0 LVS, Setup WNS = +3.571 ns); 0.4061 mW average power in PrimeTime PX; and 6/6 GLS test cases under full SDF back-annotation.",
    date: "September 2026",
    duration: "3 months · Graduation Project",
    tags: [
      "Verilog HDL",
      "RTL-to-GDSII",
      "ASIC Flow",
      "Synopsys DC",
      "SpyGlass CDC/RDC",
      "DFT Compiler",
      "Formality",
      "Cadence Encounter",
      "PrimeTime PX",
      "Digital IC",
    ],
    image: "/assets/El-Temsah_Certificate.png",
    links: {
      demo: "",
      github: "https://github.com/nadaashraf25003/uart-soc-rtl-to-gdsii",
      report: "https://drive.google.com/file/d/1FuDpx5238zuMp4CbGY7UYfgGw6TVSDdM/view?usp=sharing",
    },
  },
  {
    id: 102,
    title: "Multi-Mode Hardware Arbiter (VHDL & Vivado)",
    description:
      "A configurable hardware arbiter architecture supporting both Round-Robin and FIFO arbitration modes with an integrated Fairness Control Mechanism to prevent starvation and optimize resource allocation. Features Request Unit, FIFO Queue, FSM Control Unit, Fairness Unit, Grant Generation Logic, priority override, and dynamic masking. Achieved 100% functional verification in Xilinx Vivado.",
    date: "May 2026",
    duration: "1 month",
    tags: ["VHDL", "Digital IC", "RTL Design", "FSM", "Vivado", "Hardware Arbiter", "Basys 3"],
    image: "/assets/Multi-Mode-Arbiter .png",
    links: {
      demo: "",
      github: "https://github.com/nadaashraf25003/Eng_projects/tree/main/Third_Year/Electronic%20Circuits",
    },
  },
  {
    id: 107,
    title: "Pathly - AI-Powered Career Acceleration Platform",
    description:
      "An AI-powered career acceleration platform designed specifically for fresh graduates and entry-level job seekers. As a Frontend Engineer, designed and developed the Landing Page, Employee Jobs & Opportunities section, interactive CV Builder, Protected Routes & access control, and Applicants management with state-of-the-art UI/UX.",
    date: "February 2026",
    duration: "3 months",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "shadcn/ui", "TanStack Query", "Zustand", "Zod"],
    image: "/assets/pathly.png",
    links: {
      demo: "",
      github: "https://github.com/alqadhy/Pathly",
    },
  },
  {
    id: 108,
    title: "Zero-Knowledge Proof (ZKP) & Cryptographic Platform",
    description:
      "A full-stack 4-module cryptographic ecosystem and security platform featuring: (1) ZKP-SRP Authentication (SRP-6a zero credential transmission), (2) Digital Trust (RSA-2048 & RSA-PSS signatures), (3) Blockchain (ECDSA NIST P-256 wallet, AES-256-GCM encrypted transactions, PoW distributed ledger), and (4) Governance (auditable e-voting). Fully containerized with Docker & automated via GitHub Actions CI/CD.",
    date: "January 2026",
    duration: "2 months",
    tags: ["Python", "Zero-Knowledge Proof", "SRP-6a", "RSA-PSS", "ECDSA", "Blockchain", "Docker", "CI/CD"],
    image: "/assets/ZKP.png",
    links: {
      demo: "",
      github: "https://github.com/nadaashraf25003/ZKP",
    },
  },
  // {
  //   id: 103,
  //   title: "AES-128 Encryption Core (CTR Mode)",
  //   description:
  //     "Designed an AES-128 RTL datapath in CTR mode (key expansion, SubBytes, ShiftRows, MixColumns, AddRoundKey) for parallel high-throughput cryptographic hardware. Verified with a self-checking testbench and waveform captures in ModelSim.",
  //   date: "April 2026",
  //   duration: "1 month",
  //   tags: ["Verilog HDL", "ModelSim", "Cryptography", "RTL Verification", "Digital IC"],
  //   image: "/assets/CloudCR.png",
  //   links: {
  //     demo: "",
  //     github: "https://github.com/nadaashraf25003",
  //   },
  // },
  {
    id: 104,
    title: "32-bit Single-Cycle Processor (CPU Architecture)",
    description:
      "A 32-bit single-cycle processor architecture supporting arithmetic (ADD, SUB, SLT), logic (AND, OR, NOR, NAND), memory (LW, SW), conditional branching (BEQ, BNE), and jump (JUMP) instructions. Engineered all datapath and control components from scratch: Program Counter (PC), Instruction & Data Memories, Control Unit, 32×32-bit Register File, ALU with ALU Control, Sign-Extend Unit, Adders, and Multiplexers. Verified single-cycle instruction fetch, decode, execute, memory access, and write-back in simulation.",
    date: "March 2026",
    duration: "1.5 months",
    tags: [
      "Verilog HDL",
      "CPU Architecture",
      "Computer Organization",
      "ALU & Datapath",
      "ModelSim",
      "Digital IC",
    ],
    image: "/assets/32-bit Single-Cycle Processor.png",
    links: {
      demo: "",
      github:
        "https://github.com/nadaashraf25003/Eng_projects/tree/main/Second_Year/Computer_Organization/CPU%20Architecture",
    },
  },
  {
    id: 13,
    title: "Appsales ERP System",
    description:
      "A full-stack ERP system that streamlines sales tracking, customer and branch management, financial calculations, reporting, and secure role-based workflows.",
    date: "January 2026",
    duration: "1 month",
    tags: ["React", "ASP.NET", ".NET REST APIs", "SQL Server", "JWT"],
    image: "/assets/appsales.jpg",
    links: {
      demo: "https://appsales-one.vercel.app/",
      github: "https://github.com/nadaashraf25003/Appsales",
    },
  },
  {
    id: 12,
    title: "Unix - Smart Campus System",
    description:
      "A team-built Smart Campus platform for the GDG competition that streamlines university operations with schedule and exam tracking, real-time notifications, campus navigation, and admin management.",
    date: "February 2026",
    duration: "1 month",
    tags: ["React", "ASP.NET", "C#", "SQL Server", "JWT"],
    image: "/assets/unix.jpg",
    links: {
      demo: "https://unix-banha.vercel.app/",
      github: "https://github.com/nadaashraf25003/Unix",
    },
  },
  {
    id: 14,
    title: "Learnify - Learning Management System (LMS)",
    description:
      "A full-stack LMS built during DEPI delivering role-based dashboards, enrollment, course and quiz management, certificates, and admin analytics.",
    date: "Dec 2025",
    duration: "7 months",
    tags: ["ASP.NET Core", "React", "SQL Server", "JWT", "REST APIs"],
    image: "/assets/learnify.jpg",
    links: {
      demo: "https://learnify-lms-depi.vercel.app/",
      github: "https://github.com/nadaashraf25003/LMS_Learning_Management_System",
    },
  },
  {
    id: 105,
    title: "8051 Bluetooth Home Automation System",
    description:
      "Wireless Fan/Light/TV embedded control via Bluetooth UART (9600 baud) with 4-bit LCD status feedback, using bitwise masking to share Port 2 between LCD and relays.",
    date: "December 2025",
    duration: "3 weeks",
    tags: ["8051", "Embedded C", "UART", "HC-05", "Hardware"],
    image: "/assets/Protues.jpg",
    links: {
      demo: "",
      github: "https://github.com/nadaashraf25003/Eng_projects/tree/main/Third_Year/Embedded",
    },
  },
  {
    id: 106,
    title: "HDLC Protocol Simulation",
    description:
      "Simulated HDLC data-link protocol including piggybacking, CRC-8 error detection, bit stuffing, and Go-Back-N ARQ over a noisy channel in MATLAB.",
    date: "November 2025",
    duration: "3 weeks",
    tags: ["MATLAB", "Telecommunications", "CRC-8", "Hardware"],
    image: "/assets/HDLC.png",
    links: {
      demo: "",
      github: "https://github.com/nadaashraf25003/Eng_projects/tree/main/Third_Year/%20Digital%20%26%20Wireless%20Communication/Part_1",
    },
  },
  {
    id: 1,
    title: "SkilledBridge Freelancing Platform",
    description:
      "A full-featured freelancing platform built with React. Includes authentication, protected routes, job posting & applications, and state management using Context API.",
    date: "August 2025",
    duration: "1 month",
    tags: ["React", "Context API", "Authentication", "REST API"],
    image: "/assets/SkilledPR.png",
    links: {
      demo: "https://skilled-bridge-platform.vercel.app/",
      github: "https://github.com/nadaashraf25003/SkilledBridge_Platform",
    },
  },
  {
    id: 2,
    title: "Smart University System",
    description:
      "A smart attendance & registration system that uses webcam photo capture and face recognition (face-api.js) with Google Sheets integration.",
    date: "June 2025",
    duration: "1.5 months",
    tags: ["JavaScript", "Face-API.js", "Google Sheets API"],
    image: "/assets/SchoolPR.png",
    links: {
      demo: "https://smart-school-system-alpha.vercel.app/",
      github: "https://github.com/nadaashraf25003/Smart-School-System",
    },
  },
  {
    id: 3,
    title: "GPA Calculator",
    description:
      "A responsive web app that allows students to calculate their GPA with course inputs and instant grade results.",
    date: "April 2025",
    duration: "2 weeks",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "/assets/GPAPR.png",
    links: {
      demo: "https://gpa-calculator-five-sage.vercel.app/",
      github: "https://github.com/nadaashraf25003/GPA_Calculator",
    },
  },
];
