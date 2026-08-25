/**
 * ============================================================
 * PORTFOLIO CONFIGURATION
 * ============================================================
 * Update your personal information, projects, services, and
 * social links here. You should not need to edit index.html
 * for content changes.
 * ============================================================
 */

const CONFIG = {

  // ─── PERSONAL INFORMATION ────────────────────────────────
  name: "Muhammad Umer Nadeem",
  shortName: "Muhammad Umer Nadeem",
  title: "Flutter Developer & Software Engineer",
  subtitle: "Full-Stack Mobile Developer",
  email: "flutter.umer@gmail.com", // ← Replace with your actual email

  bio: "I build scalable, modern mobile applications using Flutter, Dart, Firebase, REST APIs and clean architecture, while expanding my backend development skills with Spring Boot.",

  profileImage: "assets/images/profile/photo.png",
  cvPath: "assets/cv/resume.pdf", // ← Place your CV here

  // ─── SOCIAL LINKS ────────────────────────────────────────
  github: "https://github.com/flutter-umer",
  linkedin: "https://www.linkedin.com/in/umer-nadeem-dev", // ← Add your LinkedIn URL here (e.g. https://linkedin.com/in/yourname)

  // ─── SERVICES ────────────────────────────────────────────
  services: [
    {
      icon: "fa-mobile-screen",
      iconFamily: "fas",
      title: "Flutter App Development",
      description: "Build modern, responsive and cross-platform mobile applications using Flutter and Dart for Android and iOS.",
      capabilities: ["Custom UI Development", "Responsive Layouts", "Reusable Components", "Material 3", "Android & iOS"],
      category: "Mobile"
    },
    {
      icon: "fa-plug",
      iconFamily: "fas",
      title: "API & Backend Integration",
      description: "Connect mobile applications with reliable backend services and REST APIs for real-world data-driven applications.",
      capabilities: ["REST API Integration", "Dio & Retrofit", "Authentication Flows", "JSON Serialization", "Error Handling"],
      category: "Integration"
    },
    {
      icon: "fa-fire",
      iconFamily: "fas",
      title: "Firebase App Development",
      description: "Build connected mobile applications using Firebase services for authentication, databases and cloud-powered functionality.",
      capabilities: ["Firebase Authentication", "Cloud Firestore", "Real-time Data", "User Management", "Secure App Flows"],
      category: "Cloud"
    },
    {
      icon: "fa-layer-group",
      iconFamily: "fas",
      title: "App Architecture & State Management",
      description: "Structure applications using maintainable architecture and modern state-management approaches.",
      capabilities: ["Clean Architecture", "Riverpod", "BLoC Pattern", "Modular Code", "Maintainable Structure"],
      category: "Architecture"
    },
    {
      icon: "fa-server",
      iconFamily: "fas",
      title: "Spring Boot Backend Development",
      description: "Develop backend services and REST APIs using Spring Boot to support scalable mobile and web applications.",
      capabilities: ["Spring Boot", "REST APIs", "Java Backend", "Authentication", "Database Integration"],
      category: "Backend"
    },
    {
      icon: "fa-wand-magic-sparkles",
      iconFamily: "fas",
      title: "UI & Application Modernization",
      description: "Improve existing applications with cleaner interfaces, responsive layouts, better architecture and maintainable code.",
      capabilities: ["UI Improvements", "Responsive Design", "Component Refactoring", "Performance Tuning", "Bug Fixing"],
      category: "Optimization"
    }
  ],

  // ─── WHAT I BUILD ─────────────────────────────────────────
  whatIBuild: [
    {
      icon: "fa-mobile-screen",
      title: "Cross-Platform Applications",
      description: "Building modern, performant applications for Android and iOS from a single codebase using Flutter."
    },
    {
      icon: "fa-cubes",
      title: "Scalable Architecture",
      description: "Structuring apps with Clean Architecture, Riverpod and BLoC for long-term maintainability."
    },
    {
      icon: "fa-arrows-turn-to-dots",
      title: "API-Driven Applications",
      description: "Connecting mobile apps to powerful backends with REST APIs using Dio and Retrofit."
    },
    {
      icon: "fa-cloud",
      title: "Backend & Cloud",
      description: "Leveraging Spring Boot and Firebase to build connected, cloud-powered application experiences."
    }
  ],

  // ─── CORE SKILLS ─────────────────────────────────────────
  coreSkills: [
    { label: "Flutter Development", icon: "fa-mobile-screen" },
    { label: "State Management", icon: "fa-sliders" },
    { label: "Clean Architecture", icon: "fa-layer-group" },
    { label: "REST API Integration", icon: "fa-plug" },
    { label: "Firebase", icon: "fa-fire" },
    { label: "Backend Development", icon: "fa-server" },
    { label: "Responsive UI", icon: "fa-display" },
    { label: "Authentication", icon: "fa-lock" },
    { label: "Database Integration", icon: "fa-database" }
  ],

  // ─── TECH STACK ───────────────────────────────────────────
  // devicon class or Font Awesome fallback
  techStack: [
    // Programming
    { name: "Dart", icon: "devicon-dart-plain colored", category: "Language" },
    { name: "Java", icon: "devicon-java-plain colored", category: "Language" },
    { name: "C++", icon: "devicon-cplusplus-plain colored", category: "Language" },
    { name: "SQL", icon: "devicon-mysql-plain colored", category: "Language" },
    // Mobile
    { name: "Flutter", icon: "devicon-flutter-plain colored", category: "Mobile" },
    // Backend
    { name: "Spring Boot", icon: "devicon-spring-plain colored", category: "Backend" },
    // State Management
    { name: "Riverpod", icon: null, faIcon: "fa-layer-group", category: "State" },
    { name: "BLoC", icon: null, faIcon: "fa-cubes", category: "State" },
    // Flutter Ecosystem
    { name: "Dio", icon: null, faIcon: "fa-plug", category: "Flutter" },
    { name: "GoRouter", icon: null, faIcon: "fa-route", category: "Flutter" },
    { name: "Freezed", icon: null, faIcon: "fa-snowflake", category: "Flutter" },
    { name: "Retrofit", icon: null, faIcon: "fa-arrows-turn-to-dots", category: "Flutter" },
    // Firebase
    { name: "Firebase", icon: "devicon-firebase-plain colored", category: "Cloud" },
    { name: "Firestore", icon: null, faIcon: "fa-database", category: "Cloud" },
    { name: "Google Maps", icon: "devicon-google-plain colored", category: "Cloud" },
    // Tools
    { name: "Git", icon: "devicon-git-plain colored", category: "Tools" },
    { name: "GitHub", icon: "devicon-github-original", category: "Tools" },
    { name: "Android Studio", icon: "devicon-androidstudio-plain colored", category: "Tools" },
    { name: "VS Code", icon: "devicon-vscode-plain colored", category: "Tools" },
    { name: "Postman", icon: "devicon-postman-plain colored", category: "Tools" },
    { name: "Maven", icon: "devicon-maven-plain colored", category: "Tools" },
    // UI
    { name: "Material 3", icon: null, faIcon: "fa-palette", category: "UI" },
  ],

  // ─── PROJECTS ─────────────────────────────────────────────
  projects: [
    {
      title: "Food Factory Management System",
      category: "ERP Application",
      description: "A Flutter-based ERP application for managing food factory operations including inventory, production, packaging, sales and expenses.",
      image: "assets/images/projects/food-factory.png",
      technologies: ["Flutter", "Riverpod", "Clean Architecture", "REST API", "Dio"],
      features: [
        "Inventory & production management",
        "Packaging and sales tracking",
        "Expense tracking",
        "Automated stock workflows",
        "Transaction logging & audit trails",
        "Role-based access control",
        "Material 3 dashboards & reports"
      ],
      github: "",
      liveDemo: "",
      featured: true
    },
    {
      title: "Quran Tutoring Management System",
      category: "Education Platform",
      description: "A Flutter tutoring management platform supporting Tutor and Student roles with scheduling, attendance, lectures and virtual meetings.",
      image: "assets/images/projects/quran-tutoring.png",
      technologies: ["Flutter", "Riverpod", "Clean Architecture", "Retrofit", "Dio", "GoRouter", "JWT"],
      features: [
        "Tutor & Student panels",
        "Scheduling & availability",
        "Attendance tracking",
        "Lecture management",
        "JWT authentication",
        "Role-based access",
        "Jitsi virtual meetings"
      ],
      github: "",
      liveDemo: "",
      featured: true
    },
    {
      title: "Chat App with Gemini AI",
      category: "AI Application",
      description: "An AI-powered Flutter chat application using the Gemini API and Firebase for real-time conversations and persistent chat history.",
      image: "assets/images/projects/gemini-chat.png",
      technologies: ["Flutter", "Firebase", "Gemini API"],
      features: [
        "Gemini AI integration",
        "Streaming AI responses",
        "Firebase Authentication",
        "Firestore chat history",
        "Message threading",
        "Responsive UI"
      ],
      github: "",
      liveDemo: "",
      featured: true
    },
    {
      title: "Car Rental App",
      category: "Mobile Application",
      description: "A Flutter car rental application with authentication, vehicle discovery, location services and booking functionality.",
      image: "assets/images/projects/car-rental.png",
      technologies: ["Flutter", "Firebase", "BLoC", "Clean Architecture", "Google Maps"],
      features: [
        "Vehicle discovery & browsing",
        "Firebase authentication",
        "Google Maps integration",
        "Booking functionality",
        "Clean Architecture",
        "BLoC state management"
      ],
      github: "",
      liveDemo: "",
      featured: false
    },
    {
      title: "Weather App",
      category: "Mobile Application",
      description: "A Flutter weather application providing real-time weather data and multi-day forecasts from a REST API.",
      image: "assets/images/projects/weather.png",
      technologies: ["Flutter", "Dart", "REST API"],
      features: [
        "Real-time weather data",
        "Multi-day forecasts",
        "Location-based weather",
        "Clean UI design"
      ],
      github: "",
      liveDemo: "",
      featured: false
    }
  ],

  // ─── EXPERIENCE ───────────────────────────────────────────
  experience: [
    {
      role: "Flutter Developer Intern",
      company: "Orizon",
      period: "June 2026 – Present",
      description: "Working on production Flutter applications, collaborating with the engineering team to deliver scalable mobile solutions.",
      responsibilities: [
        "Flutter & Dart development",
        "Firebase integration",
        "Reusable UI component development",
        "Riverpod & BLoC state management",
        "Application architecture design",
        "Performance optimization",
        "QA and debugging",
        "Android & iOS application delivery"
      ]
    }
  ],

  // ─── EDUCATION ────────────────────────────────────────────
  education: [
    {
      degree: "BS Software Engineering",
      institution: "Khwaja Fareed University of Engineering and Information Technology",
      period: "2023 – 2027",
      description: "Studying software engineering fundamentals, algorithms, system design, and modern development practices."
    }
  ],

  // ─── CERTIFICATIONS ───────────────────────────────────────
  certifications: [
    {
      title: "Software Engineering Job Simulation",
      issuer: "Forage",
      verificationUrl: "https://www.theforage.com/completion-certificates/fgHAi6dLhpRsGKyyN/da2T3WZCbMAJD7bNB_fgHAi6dLhpRsGKyyN_6a8b2ff9806df61d2fc0ad4d_1787582824083_completion_certificate.pdf",
      iconClass: "",
      iconAsset: "assets/icons/forage.svg",
      faFallback: "fa-briefcase",
      color: "#8B5CF6"
    },
    {
      title: "HackerRank Certified Software Engineer",
      issuer: "HackerRank",
      verificationUrl: "https://www.hackerrank.com/certificates/9b68a0df0f40",
      // devicon-hackerrank-plain does NOT exist in Devicon v2.16.0.
      // Font Awesome Free 6.5.2 includes fa-hackerrank under the Brands set.
      iconClass: "",
      faPrefix: "fab",
      faFallback: "fa-hackerrank",
      color: "#2EC866"   // HackerRank green
    },
    {
      title: "Flutter and Dart: Developing iOS, Android, and Mobile Apps",
      issuer: "Coursera",
      verificationUrl: "https://coursera.org/verify/VTRU6HJU4UHB",
      iconClass: "devicon-flutter-plain",
      faFallback: "fa-mobile-screen",
      color: "#54C5F8"   // Flutter blue
    },
    {
      title: "Mobile App Notifications, Databases, and Publishing",
      issuer: "Coursera",
      verificationUrl: "https://coursera.org/verify/O88UIYN7XRYC",
      iconClass: "",
      faFallback: "fa-database",
      color: "#E91E63"   // site accent
    },
    {
      title: "Google AI Essentials",
      issuer: "Coursera",
      verificationUrl: "https://coursera.org/verify/specialization/P3MFHPAPN60C",
      iconClass: "devicon-google-plain",
      faFallback: "fa-brain",
      color: "#4285F4"   // Google blue
    }
  ]
};
