export const personalInfo = {
  name: "Dheeraj Yadav",
  shortName: "Dheeraj",
  title: "Computer Science (AI & ML) Student",
  status: "Open to Internship Opportunities",
  location: "Mathura, Uttar Pradesh, India",
  email: "dheerajy2603@gmail.com",
  phone: "+91 9792054787",
  linkedIn: "https://www.linkedin.com/in/dheeraj-yadav-2a5498326/",
  github: "https://github.com/idheeraj2603",
  leetcode: "https://leetcode.com/u/idheeraj2603/",
  portfolio: "https://portfolio-five-weld-tjwmyg4zdh.vercel.app/",
  certificates: "https://drive.google.com/drive/folders/13X7P7DHchIUKactOLqs8V5X7N2J4wR1S",
  profileImage: "/images/profile.jpg",
  bio: "Computer Science (AI & ML) undergraduate at GLA University with project experience in Data Science, Machine Learning, Deep Learning, and Generative AI. I have built RAG-based applications, a conversational agent with long-term memory, and an Indian Sign Language translation project. I enjoy applying technology to practical problems and continuing to strengthen my skills through hands-on work.",
  taglines: [
    "AI & Machine Learning Student",
    "Data Science Enthusiast",
    "Generative AI & RAG Builder",
    "Building Practical AI Applications"
  ],
  stats: [
    { label: "B.Tech CGPA", value: "7.93", sub: "GLA University" },
    { label: "Featured Projects", value: "3", sub: "AI, RAG & Computer Vision" },
    { label: "Microsoft Certifications", value: "3", sub: "AZ-900, AI-900 & DP-900" },
    { label: "Hackathon Rank", value: "#2", sub: "GLA ML Manthan 2.0" }
  ]
};

export const skillsData = {
  categories: [
    {
      id: "programming",
      title: "Programming",
      icon: "Code",
      color: "from-emerald-400 to-teal-500",
      skills: ["Python", "Java", "C", "SQL"]
    },
    {
      id: "data-science",
      title: "Data Science & Analytics",
      icon: "BarChart3",
      color: "from-amber-400 to-orange-500",
      skills: ["NumPy", "Pandas", "Scikit-learn", "Data Analysis", "Microsoft Excel", "Power BI"]
    },
    {
      id: "machine-learning",
      title: "Machine Learning & Deep Learning",
      icon: "Brain",
      color: "from-cyan-500 to-blue-500",
      skills: ["Machine Learning", "Deep Learning", "NLP", "TensorFlow", "Keras", "CNN"]
    },
    {
      id: "genai",
      title: "Generative AI",
      icon: "Sparkles",
      color: "from-purple-500 to-pink-500",
      skills: ["RAG", "LangChain", "LLMs", "Generative AI", "Prompt Engineering", "Groq LLaMA"]
    },
    {
      id: "backend-data",
      title: "Backend, Databases & Cloud",
      icon: "Server",
      color: "from-blue-500 to-indigo-600",
      skills: ["FastAPI", "Flask", "REST APIs", "Streamlit", "ChromaDB", "FAISS", "PostgreSQL", "Microsoft Azure"]
    },
    {
      id: "tools",
      title: "Tools & Platforms",
      icon: "Wrench",
      color: "from-rose-500 to-red-500",
      skills: ["Git", "GitHub", "Docker", "Jupyter", "Kaggle"]
    }
  ]
};

export const projectsData = [
  {
    id: "findoc-analyzer",
    title: "FinDoc Analyzer",
    tagline: "Financial Document Analysis with Retrieval-Augmented Generation",
    category: "Generative AI",
    badge: "RAG Application",
    description: "Built a RAG-based application for querying SEC 10-K and 10-Q financial documents using natural-language questions.",
    longDescription: "FinDoc Analyzer helps users explore financial filings through natural-language queries. The project includes document extraction with OCR fallback, intelligent chunking, ChromaDB vector retrieval, Groq LLaMA 3.3 70B for grounded responses, and RAGAS evaluation. FastAPI endpoints and a Streamlit interface provide application access.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1000&q=80",
    tags: ["Python", "RAG", "ChromaDB", "Groq LLaMA 3.3", "FastAPI", "Streamlit", "RAGAS"],
    github: "https://github.com/idheeraj2603/findoc-analyser",
    demo: "",
    features: [
      "SEC 10-K and 10-Q document querying through natural-language questions",
      "Document extraction with OCR fallback and intelligent chunking",
      "ChromaDB vector search and Groq LLaMA 3.3 70B response generation",
      "RAGAS evaluation, FastAPI APIs, and Streamlit interface"
    ]
  },
  {
    id: "conversational-rag-agent",
    title: "Conversational Agent with Long-Term Memory",
    tagline: "Context-Aware Conversations using RAG",
    category: "Generative AI",
    badge: "Conversational AI",
    description: "Developed a conversational AI agent combining RAG with user-specific long-term conversation memory and PDF retrieval.",
    longDescription: "The conversational agent combines retrieval-augmented generation with persistent user-specific context. It uses HuggingFace embeddings and FAISS semantic search to retrieve relevant PDF content and support multi-user, context-aware responses.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80",
    tags: ["Python", "RAG", "LangChain", "FAISS", "Groq Llama 3", "HuggingFace"],
    github: "https://github.com/idheeraj2603/Conversational-Agent-using-RAG",
    demo: "",
    features: [
      "User-specific long-term conversation memory",
      "PDF retrieval using HuggingFace embeddings",
      "FAISS semantic search for relevant document context",
      "Multi-user, context-aware response generation"
    ]
  },
  {
    id: "signtalk-ai",
    title: "SignTalk AI – Indian Sign Language Translation",
    tagline: "Camera-Based Sign Recognition and Text Translation",
    category: "AI & Computer Vision",
    badge: "Team Project · 3 Members",
    description: "Collaborated in a three-member team to build an application that captures Indian Sign Language gestures through a camera and translates recognized signing into readable text.",
    longDescription: "SignTalk AI is a team-built project focused on making communication more accessible. Its proposed workflow captures signing through a camera, extracts body and hand keypoints using MediaPipe and PoseNet, models spatial and temporal gesture patterns using GCN/ST-GCN, and uses a Transformer for text generation. The project has a deployed web application.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
    tags: ["Python", "MediaPipe", "PoseNet", "GCN", "ST-GCN", "Transformer"],
    github: "https://github.com/Devyansh1103/SignTalk-AI",
    demo: "https://signtalk-ai.vercel.app/",
    features: [
      "Camera-based Indian Sign Language gesture input",
      "MediaPipe and PoseNet keypoint extraction",
      "GCN/ST-GCN for spatiotemporal gesture modelling",
      "Transformer-based text generation",
      "Deployed web application"
    ]
  }
];

export const certificationsData = [
  {
    title: "Microsoft Certified: Azure Data Fundamentals",
    code: "DP-900",
    issuer: "Microsoft",
    date: "Passed · 894/1000",
    badgeColor: "from-cyan-600 via-blue-600 to-indigo-600",
    description: "Demonstrates foundational knowledge of core data concepts and Azure data services.",
    skillsLearned: ["Core Data Concepts", "Relational Data", "Non-Relational Data", "Azure Data Services"]
  },
  {
    title: "Microsoft Certified: Azure AI Fundamentals",
    code: "AI-900",
    issuer: "Microsoft",
    date: "Certified",
    badgeColor: "from-blue-600 via-indigo-600 to-purple-600",
    description: "Covers fundamental AI and machine learning concepts and related Microsoft Azure services.",
    skillsLearned: ["AI Workloads", "Machine Learning", "Computer Vision", "Natural Language Processing"]
  },
  {
    title: "Microsoft Certified: Azure Fundamentals",
    code: "AZ-900",
    issuer: "Microsoft",
    date: "Certified",
    badgeColor: "from-cyan-600 via-blue-600 to-indigo-600",
    description: "Covers cloud concepts, Azure services, security, governance, and pricing fundamentals.",
    skillsLearned: ["Cloud Concepts", "Azure Services", "Security & Governance", "Pricing & Support"]
  },
  {
    title: "NPTEL: Management Information System",
    code: "NPTEL-MIS",
    issuer: "NPTEL",
    date: "Elite · 83%",
    badgeColor: "from-purple-600 to-indigo-700",
    description: "Completed the NPTEL Management Information System course with an Elite certificate and a score of 83%.",
    skillsLearned: ["Management Information Systems", "Information Systems"]
  },
  {
    title: "NPTEL: Software Engineering",
    code: "NPTEL-SE",
    issuer: "NPTEL",
    date: "Certified",
    badgeColor: "from-emerald-600 to-teal-700",
    description: "Completed the NPTEL Software Engineering course.",
    skillsLearned: ["Software Development", "Software Engineering"]
  },
  {
    title: "NPTEL: Environmental Science",
    code: "NPTEL-ES",
    issuer: "NPTEL",
    date: "Certified",
    badgeColor: "from-teal-600 to-green-700",
    description: "Completed the NPTEL Environmental Science course.",
    skillsLearned: ["Environmental Science", "Sustainability"]
  }
];

export const educationData = [
  {
    institution: "GLA University",
    location: "Mathura, India",
    degree: "B.Tech. – Computer Science (AI & ML)",
    duration: "2024 – Present",
    score: "CGPA: 7.93",
    badge: "Current Degree",
    highlights: [
      "Specialization in Artificial Intelligence and Machine Learning"
    ]
  },
  {
    institution: "Rani Laxmibai Memorial School",
    location: "Lucknow, India",
    degree: "Intermediate (CBSE)",
    duration: "Apr 2023 – Mar 2024",
    score: "Percentage: 75.8%",
    badge: "Class XII",
    highlights: [
      "Science stream"
    ]
  },
  {
    institution: "Saint Thomas School",
    location: "Khalilabad, India",
    degree: "High School (ICSE)",
    duration: "Apr 2020 – Mar 2021",
    score: "Percentage: 89%",
    badge: "Class X",
    highlights: []
  }
];

export const experienceData = [
  {
    program: "BridgeLabz – Capgemini Program",
    role: "Software Engineering Trainee",
    duration: "Completed",
    status: "Completed",
    type: "Industry Training",
    topics: ["Core Java", "OOP", "Data Structures", "Algorithms", "Problem Solving"],
    description: "Completed training focused on Core Java, object-oriented programming, data structures, algorithms, and problem solving."
  },
  {
    program: "JOVAC Internship Program",
    role: "AI & Machine Learning Intern",
    duration: "Completed",
    status: "Completed",
    type: "Internship",
    topics: ["Artificial Intelligence", "Machine Learning", "Software Development"],
    description: "Completed the JOVAC internship program covering Artificial Intelligence, Machine Learning, and Software Development."
  },
  {
    program: "Microsoft × ByteXL Training Program",
    role: "Azure Data Fundamentals Trainee",
    duration: "Completed",
    status: "Completed",
    type: "Training Program",
    topics: ["Azure Data Fundamentals", "DP-900", "Hands-on Labs"],
    description: "Completed Microsoft × ByteXL training, including Azure Data Fundamentals learning and hands-on labs."
  }
];

export const achievementsData = [
  {
    title: "2nd Rank – GLA ML Manthan 2.0",
    organizer: "GLA University",
    icon: "Trophy",
    description: "Secured second rank in GLA ML Manthan 2.0 for a machine-learning solution addressing the event problem statement."
  },
  {
    title: "Startup Hackathon Participant",
    organizer: "Hackathon",
    icon: "Rocket",
    description: "Participated in a startup hackathon and explored technology-based solutions to real-world problems."
  },
  {
    title: "Data Structures & Algorithms Practice",
    organizer: "LeetCode",
    icon: "Flame",
    description: "Practising data structures and algorithms through coding problems and competitive programming."
  }
];
