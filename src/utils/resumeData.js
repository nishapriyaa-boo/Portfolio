export const resumeData = {
  profile: {
    name: "Nishapriyaa",
    title: "Software Developer",
    phone: "9444562815",
    email: "nishapriyaa1309@gmail.com",
    github: "github.com/nishapriyaa-boo",
    summary: "Detail-oriented and analytical Software Developer with a foundation in Java Full Stack and Python development. Adept at bridging the gap between technical issues and business solutions, currently seeking a full-time developer role to leverage strong programming skills and a proactive approach to building efficient applications."
  },
  skills: [
    { name: "Java", category: "Programming Languages", rating: 90, projects: ["Bank Account Simulator"], experience: ["QSpiders Software Testing Training Institute"] },
    { name: "Python", category: "Programming Languages", rating: 85, projects: ["E-Commerce Product Search Engine"], experience: ["Datamark"] },
    { name: "JavaScript", category: "Programming Languages", rating: 80, projects: ["Online Quiz Application"], experience: [] },
    { name: "HTML5/CSS3", category: "Web Technologies", rating: 85, projects: ["Online Quiz Application"], experience: [] },
    { name: "BootStrap", category: "Web Technologies", rating: 75, projects: ["Online Quiz Application"], experience: [] },
    { name: "React / Modern UI", category: "Web Technologies", rating: 80, projects: ["Portfolio Website"], experience: [] },
    { name: "SQL", category: "Backend & Databases", rating: 85, projects: ["E-Commerce Product Search Engine"], experience: ["QSpiders Software Testing Training Institute"] },
    { name: "Database Management", category: "Backend & Databases", rating: 80, projects: ["E-Commerce Product Search Engine"], experience: [] },
    { name: "Git/GitHub", category: "Tools & Systems", rating: 85, projects: ["Portfolio Website"], experience: [] },
    { name: "Accops Link", category: "Tools & Systems", rating: 90, projects: [], experience: ["Datamark - EDI Project"] },
    { name: "FedEx Net", category: "Tools & Systems", rating: 85, projects: [], experience: ["Datamark - EDI Project"] },
    { name: "ECIS", category: "Tools & Systems", rating: 85, projects: [], experience: ["Datamark - EDI Project"] },
    { name: "EOPS", category: "Tools & Systems", rating: 90, projects: [], experience: ["Datamark - EU Project"] },
    { name: "ECAM", category: "Tools & Systems", rating: 80, projects: [], experience: ["Datamark - EU Project"] },
    { name: "iCargo Platform", category: "Tools & Systems", rating: 85, projects: [], experience: ["Teleperformance"] },
    { name: "Agile Methodologies", category: "Core Competencies", rating: 80, projects: [], experience: [] },
    { name: "Technical Troubleshooting", category: "Core Competencies", rating: 90, projects: [], experience: ["Datamark - EU Project", "Teleperformance"] },
    { name: "Data Analysis", category: "Core Competencies", rating: 85, projects: ["E-Commerce Product Search Engine"], experience: ["Datamark"] },
    { name: "OOP Principles", category: "Core Competencies", rating: 90, projects: ["Bank Account Simulator"], experience: ["QSpiders Software Testing Training Institute"] }
  ],
  projects: [
    {
      id: "search-engine",
      title: "E-Commerce Product Search Engine",
      tech: ["Python", "SQL", "Database Optimization"],
      bullets: [
        "Developed a robust product search and retrieval system utilizing Python for core backend logic and SQL for database querying.",
        "Implemented dynamic filtering and sorting functionalities allowing users to query products by name, category, and price range.",
        "Optimized SQL database schemas and search queries to handle mock data efficiently and minimize query latency."
      ],
      simulationType: "search"
    },
    {
      id: "bank-simulator",
      title: "Bank Account Simulator",
      tech: ["Java", "OOP (Encapsulation, Inheritance)", "Auditing"],
      bullets: [
        "Built a comprehensive banking application utilizing core Object-Oriented Programming (OOP) principles, including encapsulation for secure data hiding and inheritance.",
        "Engineered secure transactional functionalities for user accounts, including deposits, withdrawals, and real-time balance tracking.",
        "Designed an automated logging system to maintain a detailed, sequential transaction history for auditing user activity."
      ],
      simulationType: "bank"
    },
    {
      id: "quiz-app",
      title: "Online Quiz Application",
      tech: ["HTML5", "CSS3", "JavaScript", "DOM Manipulation"],
      bullets: [
        "Created an interactive, responsive Multiple-Choice Question (MCQ) quiz application featuring a dynamic countdown timer.",
        "Utilized native JavaScript and DOM manipulation to handle real-time score calculations, state changes, and instant user feedback.",
        "Structured clean, responsive UI layouts with HTML5 and CSS3 to ensure seamless cross-device compatibility."
      ],
      simulationType: "quiz"
    }
  ],
  experience: [
    {
      company: "Teleperformance",
      role: "Operations Customer Expert",
      location: "Chennai, TN",
      period: "Jan 2026 – May 2026",
      projectType: "Cargo Logistics",
      bullets: [
        "Managed air cargo booking requests for customer shipments using the iCargo platform.",
        "Coordinated transportation of general and perishable cargo by arranging flight bookings based on customer requirements.",
        "Communicated with airline operations teams and relevant departments through email to resolve booking, scheduling, and shipment-related issues.",
        "Provided timely shipment updates and operational support to customers and internal stakeholders."
      ],
      stack: ["iCargo Platform", "Email Communication", "SaaS Operations", "Customer Coordination"]
    },
    {
      company: "Datamark",
      role: "Process Associate",
      location: "Chennai, TN",
      period: "Dec 2024 – Dec 2025",
      projectType: "EDI & EU Operations",
      subProjects: [
        {
          name: "EDI (Electronic Data Interchange) Project",
          period: "Jun 2025 – Dec 2025",
          bullets: [
            "Managed the complete lifecycle of electronic business documents via Accops Link to ensure seamless data transmission and integration between global partners.",
            "Utilized FedEx Net and ECIS platforms to track, audit, and validate control numbers, ensuring zero-error transmission of high-volume data packets."
          ],
          stack: ["Accops Link", "FedEx Net", "ECIS", "EDI standards"]
        },
        {
          name: "EU (European Operations) Project",
          period: "Dec 2024 – May 2025",
          bullets: [
            "Administered critical operational, billing, and system workflows using EU-dedicated enterprise applications, including EOPS, ECAM, and People Directory.",
            "Executed complex financial adjustments (rebills, credits, and debits) with high precision, maintaining strict compliance with revenue accounting standards.",
            "Resolved escalated billing and technical inquiries through the Query Entry system, serving as the core link between technical engineering issues and client-facing solutions."
          ],
          stack: ["EOPS", "ECAM", "Query Entry System", "Financial Adjustments", "Revenue Accounting"]
        }
      ],
      stack: ["Accops Link", "FedEx Net", "ECIS", "EOPS", "ECAM", "Billing Adjustments", "Troubleshooting"]
    }
  ],
  education: [
    {
      institution: "QSpiders Software Testing Training Institute",
      location: "Chennai, TN",
      degree: "Certified Java Full-Stack Developer",
      period: "Jan 2023 – Oct 2023",
      details: "Intensive training program covering Java Core, Advanced Java, J2EE, SQL, Web Technologies, and software development lifecycles."
    },
    {
      institution: "Panimalar Institute of Technology",
      location: "Chennai, TN",
      degree: "Bachelor of Engineering (B.E.) in Electronics and Communication Engineering",
      period: "Graduation: 2022",
      details: "Comprehensive engineering foundation with focus on electronics, embedded systems, signal processing, and communication protocols."
    }
  ],
  additionalInfo: {
    interests: [
      "Quick learner, eager to explore cloud applications and SaaS-based support tools.",
      "Interested in learning technical troubleshooting, CRM systems, and product support workflows.",
      "Positive, professional attitude with a passion for helping people solve technical issues."
    ]
  },
  
  // MOCK DATA FOR SIMULATORS
  simulations: {
    search: {
      products: [
        { id: 1, name: "Alpha Gaming Laptop", category: "Electronics", price: 1200, rating: 4.8 },
        { id: 2, name: "Quantum Smart Watch", category: "Electronics", price: 199, rating: 4.3 },
        { id: 3, name: "Wireless Noise-Canceling Headphones", category: "Electronics", price: 299, rating: 4.6 },
        { id: 4, name: "Ergonomic Office Chair", category: "Furniture", price: 250, rating: 4.5 },
        { id: 5, name: "Mechanical Gaming Keyboard", category: "Electronics", price: 89, rating: 4.7 },
        { id: 6, name: "Minimalist Leather Wallet", category: "Accessories", price: 45, rating: 4.2 },
        { id: 7, name: "Stainless Steel Water Bottle", category: "Home & Kitchen", price: 25, rating: 4.4 },
        { id: 8, name: "Smart LED Desk Lamp", category: "Home & Kitchen", price: 59, rating: 4.5 },
        { id: 9, name: "Durable Travel Backpack", category: "Accessories", price: 79, rating: 4.6 },
        { id: 10, name: "Organic Cotton Hoodie", category: "Apparel", price: 65, rating: 4.1 }
      ]
    },
    quiz: {
      questions: [
        {
          question: "Which keyword in Java is used to inherit properties from another class?",
          options: ["implements", "extends", "inherits", "super"],
          answer: 1,
          explanation: "The 'extends' keyword is used in Java to establish inheritance between classes."
        },
        {
          question: "How do you achieve 100% abstraction in Java?",
          options: ["Using Abstract Classes", "Using Interfaces", "Using Private Methods", "Using Final Classes"],
          answer: 1,
          explanation: "In Java, interfaces allow you to specify methods without implementation details, achieving 100% abstraction."
        },
        {
          question: "Which of the following data structures is typically queried using SQL?",
          options: ["Hierarchical Document Store", "Graph Database", "Relational Database Management System", "Key-Value Store"],
          answer: 2,
          explanation: "SQL (Structured Query Language) is the standard language for querying Relational Database Management Systems (RDBMS)."
        },
        {
          question: "What is the purpose of encapsulation in OOP?",
          options: ["To speed up execution", "To allow multiple inheritance", "To bind data and code together and restrict direct access", "To override parent methods"],
          answer: 2,
          explanation: "Encapsulation hides the internal state of an object and requires all interaction to be performed through public methods."
        },
        {
          question: "In Python, which list method adds an element to the end of a list?",
          options: ["add()", "push()", "append()", "insert()"],
          answer: 2,
          explanation: "The append() method adds a single item to the end of an existing Python list."
        }
      ]
    }
  }
};
