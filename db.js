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
    id: 2,
    title: "Digital IC Design Diploma (RTL-to-GDS ASIC Flow)",
    institution: "Under supervision of Eng. Ali El-Temsah",
    description:
      "Comprehensive ASIC flow training covering efficient Verilog RTL coding, self-checking testbenches, TCL scripting, STA, low-power design, Clock Domain Crossing (CDC), Lint/CDC/RDC in SpyGlass, RTL synthesis using Synopsys Design Compiler, DFT insertion, and formal verification in Formality, completed with an end-to-end RTL-to-GDS capstone digital system.",
    period: "Jun 2026 – Sep 2026",
    icon: "fa-solid fa-microchip",
    status: "Completed",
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
    role: "Digital IC Design & RTL Engineer Trainee",
    organization: "Digital IC Design Diploma (Eng. Ali El-Temsah)",
    duration: "Jun 2026 – Sep 2026 · 3 mos",
    details: [
      "Designed and verified a low-power multi-clock digital system from RTL to GDSII using Verilog HDL.",
      "Engineered RTL blocks: UART transceiver, ALU, register file, sync/async FIFOs, clock divider, clock gating, synchronizers, and controller FSM.",
      "Developed self-checking testbenches and validated functional coverage across corner cases in ModelSim/Questa.",
      "Performed logic synthesis with Synopsys Design Compiler and resolved Lint/CDC/RDC violations with SpyGlass.",
      "Verified RTL-to-netlist logical equivalence using Synopsys Formality and carried the physical design through CTS, routing, timing closure, and GDSII generation.",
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
    title: "Low-Power Multi-Clock UART Digital System (RTL-to-GDS)",
    description:
      "A complete ASIC digital system implementing a UART-controlled architecture performing register-file read/write and ALU processing. Engineered with asynchronous FIFO for clock-domain crossing, clock gating, and power optimization. Carried from Verilog RTL through Synopsys Design Compiler synthesis, SpyGlass Lint/CDC/RDC, Formality equivalence checking, and physical implementation to GDSII.",
    date: "August 2026",
    duration: "3 months",
    tags: ["Verilog HDL", "Design Compiler", "SpyGlass", "Formality", "ASIC Flow", "RTL-to-GDS", "Digital IC"],
    image: "",
    links: {
      demo: "",
      github: "",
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
