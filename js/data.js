/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * All personal details, skills, projects, and certificates live in this file.
 * Search for "EDIT HERE" to update missing details, links, or add new items.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  /* --------------------------------------------------------------------------
   * 1. PERSONAL PROFILE & HERO
   * -------------------------------------------------------------------------- */
  profile: {
    name: "Mayank Wane",
    eyebrow: "Hello, I'm",
    staticTitle: "Computer Science Student",
    typingTitles: [
      "Aspiring Software Developer",
      "AI Tools & Prompt Engineering Enthusiast",
      "3D Web & Game Builder"
    ],
    tagline:
      "Computer Science & Engineering undergraduate at Indore Institute of Science and Technology exploring AI tools, AI-assisted coding, and interactive web technologies.",
    resumeUrl: "assets/resume.pdf",
    bio:
      "I am currently pursuing a Bachelor of Computer Science at Indore Institute of Science and Technology (2024–2028). An ambitious and adaptable learner passionate about technology and personal growth, I enjoy exploring AI tools, AI-assisted coding, and modern digital technologies while building practical, problem-solving projects.",
    location: "Indore, India", // EDIT HERE: Full street address omitted for privacy
    spokenLanguages: [
      { name: "Hindi", level: "Fluent" },
      { name: "English", level: "Intermediate" },
      { name: "Filipino", level: "Basic" }
    ],
    contact: {
      email: "mayankwane56@gmail.com",
      github: "https://github.com/mayankwane",
      // EDIT HERE: Prompt specified "mayank-wane", while resume PDF lists "mayank_wane". Confirm your exact LinkedIn URL.
      linkedin: "https://www.linkedin.com/in/mayank-wane",
      // EDIT HERE: Paste your Formspree form endpoint (e.g. "https://formspree.io/f/xxxxxx").
      // Leave empty "" to use the built-in mailto: fallback.
      formspreeEndpoint: ""
    }
  },

  /* --------------------------------------------------------------------------
   * 2. EDUCATION TIMELINE
   * -------------------------------------------------------------------------- */
  education: [
    {
      degree: "Bachelor of Computer Science (UG)",
      institution: "Indore Institute of Science and Technology",
      location: "Indore, India",
      period: "2024 – 2028",
      highlights: [
        "Expected Graduation: 2028",
        "CGPA: 6.2 / 10 (4th Semester)"
      ]
    }
  ],

  /* --------------------------------------------------------------------------
   * 3. TECHNICAL SKILLS (Grouped by Category)
   *    Levels from resume: Intermediate -> 75%, Basic -> 45%, Project/Applied -> 65-80%
   * -------------------------------------------------------------------------- */
  technicalSkills: [
    {
      category: "Languages",
      icon: "code",
      items: [
        { name: "Python", levelLabel: "Intermediate", level: 75, icon: "Py" },
        { name: "C++", levelLabel: "Intermediate", level: 75, icon: "C++" },
        { name: "Java", levelLabel: "Basic", level: 45, icon: "Jv" },
        { name: "JavaScript", levelLabel: "Project Experience", level: 65, icon: "JS" }
      ]
    },
    {
      category: "Web Development",
      icon: "globe",
      items: [
        { name: "Three.js", levelLabel: "3D Browser Dev", level: 65, icon: "3D" },
        { name: "Website Development using AI Tools", levelLabel: "Applied", level: 75, icon: "Web" }
        // EDIT HERE: Add HTML, CSS, React, Node.js, etc. if applicable
      ]
    },
    {
      category: "Databases",
      icon: "database",
      items: [
        // EDIT HERE: Replace this placeholder with databases you have learned (e.g., MySQL, MongoDB, PostgreSQL)
        {
          isPlaceholder: true,
          placeholderText: "EDIT HERE: Add your database skills (e.g., MySQL, MongoDB) in js/data.js."
        }
      ]
    },
    {
      category: "Tools & Platforms",
      icon: "wrench",
      items: [
        { name: "AI Tools & Prompt Engineering", levelLabel: "Applied", level: 80, icon: "AI" },
        { name: "Vibe Coding (AI-assisted Coding)", levelLabel: "Applied", level: 80, icon: "VC" },
        { name: "Render", levelLabel: "App Deployment", level: 60, icon: "Rn" },
        { name: "GitHub", levelLabel: "Profile & Code Hosting", level: 60, icon: "GH" }
      ]
    },
    {
      category: "CS Fundamentals",
      icon: "cpu",
      items: [
        // EDIT HERE: Replace this placeholder with CS core subjects you want highlighted (e.g., DSA, OOP, DBMS, OS, CN)
        {
          isPlaceholder: true,
          placeholderText: "EDIT HERE: Add CS Fundamentals (e.g., DSA, OOP, DBMS, OS, CN) in js/data.js."
        }
      ]
    }
  ],

  /* --------------------------------------------------------------------------
   * 4. SOFT SKILLS (Extracted directly from resume)
   * -------------------------------------------------------------------------- */
  softSkills: [
    {
      name: "Teamwork",
      icon: "users",
      description: "Collaborating effectively with peers on hackathons and technical builds."
    },
    {
      name: "Time Management",
      icon: "clock",
      description: "Balancing undergraduate coursework, certifications, and hands-on projects."
    },
    {
      name: "Leadership",
      icon: "compass",
      description: "Taking initiative, organizing goals, and guiding collaborative problem solving."
    },
    {
      name: "Communication",
      icon: "message",
      description: "Explaining technical ideas clearly across multilingual and team environments."
    },
    {
      name: "Critical Thinking",
      icon: "bulb",
      description: "Breaking down complex technical challenges into practical, testable solutions."
    }
  ],

  /* --------------------------------------------------------------------------
   * 5. PROJECTS (Extracted from resume)
   * -------------------------------------------------------------------------- */
  projects: [
    {
      title: "Real-Time 3D FPS Shooting Game",
      category: "3D Web Simulation",
      description:
        "Developed a browser-based 3D Tactical Combat Simulator using JavaScript and Three.js, featuring real-time enemy AI, shooting mechanics, collision detection, player health management, an interactive 3D environment, and a minimap. Deployed the application using Render.",
      techStack: ["JavaScript", "Three.js", "Render", "Real-Time AI"],
      // EDIT HERE: Add your GitHub repo link and live Render deployment URL
      githubUrl: "",
      liveUrl: ""
    },
    {
      title: "Sentinel Eye",
      category: "Space Technology",
      description:
        "Sentinel Eye is a Space Technology-based project focused on exploring innovative solutions to space-related challenges. It aims to use technology to improve space monitoring and awareness through smart, technology-driven solutions.",
      // EDIT HERE: Add the specific languages/tools used in Sentinel Eye
      techStack: ["Space Technology", "EDIT HERE: Add Tech Stack"],
      // EDIT HERE: Add your GitHub repo link and live demo URL (if available)
      githubUrl: "",
      liveUrl: ""
    }
    /* EDIT HERE: Duplicate this block to add a 3rd or 4th project:
    ,{
      title: "Project Title",
      category: "Web App",
      description: "Short 2-3 sentence description of what you built and achieved.",
      techStack: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/mayankwane/repo-name",
      liveUrl: "https://example.com"
    }
    */
  ],

  /* --------------------------------------------------------------------------
   * 6. CERTIFICATES & HACKATHONS
   *    Categories supported by filter bar: "Programming", "Web Dev", "Cloud", "Others"
   *    To add a new certificate:
   *    1. Drop the image (.png/.jpg/.svg) into /assets/certificates/
   *    2. Add a new object to the `certificates` array below.
   * -------------------------------------------------------------------------- */
  certificateCategories: ["All", "Programming", "Web Dev", "Cloud", "Others"],
  certificates: [
    {
      title: "24hr Internal Hackathon — Certificate of Participation",
      issuer: "Dept. of CSE, Indore Institute of Science & Technology",
      date: "17–18 July 2026",
      category: "Others",
      image: "assets/certificates/internal-hackathon-2026.jpg",
      certId: "",
      verifyUrl: ""
    },
    {
      title: "Python Essentials 1",
      issuer: "Cisco Networking Academy",
      date: "12 Oct 2026",
      category: "Programming",
      image: "assets/certificates/cisco-python-essentials-1.png",
      certId: "0b54e84b-4d3f-4a11-bd3f-3d6f42bea4ea",
      // EDIT HERE: Optional Credly badge link if you want an external verify button
      verifyUrl: ""
    },
    {
      title: "Python Essentials 2",
      issuer: "Cisco Networking Academy",
      date: "11 Oct 2026",
      category: "Programming",
      image: "assets/certificates/cisco-python-essentials-2.png",
      certId: "d121a4d6-54dc-468b-b556-1d3936ace677",
      verifyUrl: ""
    },
    {
      title: "Introduction to Data Science",
      issuer: "Cisco Networking Academy",
      date: "15 Oct 2026",
      category: "Programming",
      image: "assets/certificates/cisco-intro-data-science.png",
      certId: "2351e91f-5590-461b-8fb5-65d4ffe83bf1",
      verifyUrl: ""
    },
    {
      title: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy",
      date: "14 Oct 2026",
      category: "Others",
      image: "assets/certificates/cisco-intro-cybersecurity.png",
      certId: "0f64c8ca-2da8-40d5-8ca1-d4de1142c3ba",
      verifyUrl: ""
    },
    {
      title: "Introduction to Modern AI",
      issuer: "Cisco Networking Academy",
      date: "15 Oct 2026",
      category: "Others",
      image: "assets/certificates/cisco-intro-modern-ai.png",
      certId: "f60c5f72-4a86-4029-9828-d6beabd65fb3",
      verifyUrl: ""
    },
    {
      title: "Learn with AI",
      issuer: "Cisco Networking Academy",
      date: "12 Nov 2026",
      category: "Others",
      image: "assets/certificates/cisco-learn-with-ai.png",
      certId: "425b6a00-6460-4b23-a370-cc5b70b96dc4",
      verifyUrl: ""
    }
  ]
};
