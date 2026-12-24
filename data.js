
// EDIT ONLY THIS FILE. Keep the quotes and commas.
const portfolio = {
  name: "Rajashri Savata Mali",
  email: "malirajashree2005@gmail.com",
  location: "Pandharpur, Maharashtra, India",

  links: {
    GitHub: "https://github.com/rjshri25",
    LinkedIn: "https://www.linkedin.com/in/rajashri-mali-7ab7132a3"
  },

  facts: [
    ["9.84/10", "Academic CGPA"],
    ["250+", "LeetCode problems"],
    ["5-star", "HackerRank Java & SQL"],
    ["2x", "University ranker"]
  ],

  // Technical skills
  skills: {

    "Programming Languages": [
      "Java",
      "Python",
      "C",
      "C++ (Basics)",
      "SQL",
      "JavaScript"
    ],

    "Java & Backend Development": [
      "Core Java",
      "OOP",
      "Collections Framework",
      "Exception Handling",
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
      "BCrypt",
      "Role-based access control"
    ],

    "Backend Technologies": [
      "Spring Boot",
      "Flask",
      "Node.js",
      "Express.js",
      "REST API Development"
    ],

    "Frontend Development": [
      "React",
      "HTML5",
      "CSS3",
      "JavaScript"
    ],

    "Databases": [
      "MySQL",
      "MongoDB",
      "Relational Database Design",
      "SQL Queries",
      "Hibernate ORM"
    ],

    "AI & Machine Learning": [
      "Machine Learning",
      "Deep Learning",
      "CNN",
      "Random Forest",
      "Grad-CAM",
      "Model Evaluation",
      "Explainable AI",
      "Pandas",
      "NumPy",
      "Scikit-learn"
    ],

    "Tools & Platforms": [
      "Git",
      "GitHub",
      "Postman",
      "IntelliJ IDEA",
      "VS Code",
      "Google Colab",
      "Linux Basics"
    ],

    "Computer Science Fundamentals": [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks"
    ]
  },

  // Projects
  projects: [

    {
      title: "Drafto | Secure Notes REST API",
      description: "Developed a multi-user Markdown notes API using Spring Boot and Spring Security. Implemented session-based authentication, BCrypt password hashing, and ownership validation to ensure users can access and manage only their own notes. Designed a layered Controller-Service-Repository architecture with RESTful CRUD operations and Markdown-to-HTML rendering.",
      tech: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "Spring Data JPA",
        "MySQL",
        "Postman"
      ],
      code: "https://github.com/rjshri25/Drafto",
      demo: ""
    },

    {
      title: "BookNest | Bookstore Backend",
      description: "Built a bookstore backend with user authentication, book management, search, shopping cart and order processing. Designed relational entities for users, books, carts, orders and order items, and implemented database persistence using Spring Data JPA and Hibernate. Used BCrypt for password hashing and BigDecimal for monetary values.",
      tech: [
        "Java",
        "Spring Boot",
        "Spring Data JPA",
        "Hibernate",
        "MySQL",
        "BCrypt"
      ],
      code: "https://github.com/rjshri25/BookNest",
      demo: ""
    },

    {
      title: "SplitX | Group Expense Sharing App",
      description: "Developed a full-stack MERN application that helps friends, roommates and groups manage shared expenses and settle debts. Implemented JWT-based authentication with protected API routes, group creation and member management, and expense recording with equal or custom participant splits. Built balance calculation logic to track each member's total contributions, expense share and net amount owed or receivable. Implemented debt simplification to generate settlement suggestions with fewer transactions, along with manual payment recording and settlement history. Created backend API tests covering authentication, group workflows, expense validation, balance calculations and settlements, with 30 test cases passing and 0 failures in the last recorded run.",
      tech: [
        "React",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT",
        "bcryptjs",
        "Axios",
        "REST APIs"
      ],
      code: "https://github.com/rjshri25/SplitX",
      demo: ""
    },

    {
      title: "Urban Health Risk Prediction",
      description: "Developed a full-stack urban health assessment application integrating live weather and air-quality data with a Random Forest prediction model. Combines environmental information and model predictions to generate location-based health risk assessments and advisories. Reported model accuracy: 74%.",
      tech: [
        "Python",
        "Flask",
        "React",
        "MySQL",
        "Random Forest",
        "WeatherAPI"
      ],
      code: "",
      demo: ""
    },

    {
      title: "AI-Based Livestock Disease Diagnosis",
      description: "Developed an AI-based livestock disease diagnosis and explainable advisory system combining image-based and symptom-based prediction. Uses CNN-based image analysis and Grad-CAM visual explanations to help interpret model predictions, with care guidance provided in English and Marathi.",
      tech: [
        "Python",
        "Machine Learning",
        "CNN",
        "Grad-CAM",
        "Explainable AI"
      ],
      code: "",
      demo: ""
    },

    {
      title: "Money Tracker",
      description: "Built a MERN stack personal expense tracking application to manage expenses and monitor monthly financial activity.",
      tech: [
        "MongoDB",
        "Express.js",
        "React",
        "Node.js"
      ],
      code: "",
      demo: ""
    }
  ],

  // Academic background
  education: [
    [
      "B.E. Computer Science and Engineering",
      "SKN Sinhgad College of Engineering, Pandharpur | 2023–2027 | CGPA: 9.84/10"
    ],
    [
      "Higher Secondary Certificate (HSC)",
      "Sulakhe High School, Barshi | 2022–2023 | 78.67%"
    ],
    [
      "Secondary School Certificate (SSC)",
      "Dattakala Shikshan Sansthan, Pune | 2020–2021 | 80.50%"
    ]
  ],

  // Certifications and achievements
  achievements: [
    "Microsoft Certified: Azure Fundamentals (AZ-900)",
    "Microsoft Certified: Azure AI Fundamentals (AI-900)",
    "NPTEL: Data Structures and Algorithms using Java – Elite",
    "Cisco Networking Academy: Cybersecurity learning badges",
    "Two-time University Ranker at SKNSCOE",
    "HackerRank 5-Star in Java and SQL"
  ]
};
