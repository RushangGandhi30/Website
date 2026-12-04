// Portfolio Data - Rushang Gandhi (Software Engineer)
const portfolioData = {
  personal: {
    name: "Rushang Gandhi",
    title: "Software Engineer | Full-Stack & Backend Specialist",
    tagline: "Engineering scalable backend systems, high-throughput REST APIs, and high-performance modern web applications.",
    bio: "Software Engineer with 1.5+ years of hands-on production experience in Full-Stack Development using Node.js, React.js, Next.js, MySQL, and REST APIs. Specialist in architecting resilient backend microservices, third-party API integrations, automated messaging pipelines, and deploying zero-downtime production applications on AWS EC2 using Nginx and PM2.",
    location: "Pune, Maharashtra, India",
    phone: "+91 9510818340",
    phoneClean: "919510818340",
    email: "rushangdgandhi@gmail.com",
    linkedin: "https://www.linkedin.com/in/rushang-gandhi-5872b6352/",
    linkedinUsername: "rushang-gandhi-5872b6352",
    github: "https://github.com/rushang-gandhi",
    githubUsername: "rushang-gandhi",
    whatsapp: "https://wa.me/919510818340",
    status: "Open to Software Engineering Opportunities",
    availability: "Immediate / Notice Period Available",
    stats: [
      { label: "Experience", value: "1.5+ Yrs", desc: "Production Engineering" },
      { label: "APIs Built", value: "55+", desc: "RESTful Endpoints" },
      { label: "Flagship Projects", value: "4+", desc: "Enterprise & Consumer" },
      { label: "Deployment Uptime", value: "99.9%", desc: "AWS EC2 + Nginx + PM2" }
    ]
  },

  skills: {
    backend: [
      { name: "Node.js", level: "Advanced", icon: "node", desc: "Event-driven asynchronous backend systems and microservices" },
      { name: "Express.js", level: "Advanced", icon: "express", desc: "RESTful API architecture, routing, middleware & auth flows" },
      { name: ".NET Core", level: "Intermediate", icon: "dotnet", desc: "Enterprise C# APIs, resource planning & forecasting systems" },
      { name: "REST APIs", level: "Expert", icon: "api", desc: "55+ production endpoints with strict validation, pagination & docs" },
      { name: "Baileys API", level: "Advanced", icon: "whatsapp", desc: "WhatsApp automation, multi-device socket connections & bulk scheduling" }
    ],
    frontend: [
      { name: "Next.js", level: "Advanced", icon: "nextjs", desc: "SSR, SSG, API routes, App Router, responsive performance" },
      { name: "React.js", level: "Advanced", icon: "react", desc: "Custom hooks, state management, interactive dashboards" },
      { name: "Angular", level: "Intermediate", icon: "angular", desc: "Enterprise dashboard components, dependency injection, RxJS" },
      { name: "JavaScript (ES6+)", level: "Expert", icon: "javascript", desc: "Modern syntax, promises, closures, async/await patterns" },
      { name: "TypeScript", level: "Intermediate", icon: "typescript", desc: "Strong typing, interfaces, robust enterprise codebases" },
      { name: "HTML5 / CSS3", level: "Expert", icon: "html", desc: "Semantic structure, responsive layouts, CSS grid, Flexbox" }
    ],
    database: [
      { name: "MySQL", level: "Advanced", icon: "mysql", desc: "Schema design, relational indexing, query optimization & ACID compliance" },
      { name: "MS SQL Server", level: "Intermediate", icon: "mssql", desc: "Stored procedures, complex joins & enterprise reporting" },
      { name: "MongoDB", level: "Intermediate", icon: "mongodb", desc: "Document models, aggregation pipelines & NoSQL caching" }
    ],
    authSecurity: [
      { name: "JWT Authentication", level: "Advanced", icon: "jwt", desc: "Stateless secure token generation, verification & refresh cycles" },
      { name: "RBAC (Role-Based Access)", level: "Advanced", icon: "rbac", desc: "Granular permission guards for Admins, Staff, and Users" },
      { name: "API Security", level: "Advanced", icon: "shield", desc: "Rate limiting, CORS, input sanitization, error shielding" }
    ],
    cloudDevops: [
      { name: "AWS EC2", level: "Intermediate", icon: "aws", desc: "Virtual servers, security groups, instance lifecycle & monitoring" },
      { name: "Nginx", level: "Advanced", icon: "nginx", desc: "Reverse proxy, load balancing, SSL/TLS termination, gzip" },
      { name: "PM2", level: "Advanced", icon: "pm2", desc: "Production process management, cluster mode & auto-restarts" },
      { name: "Linux (Ubuntu)", level: "Intermediate", icon: "linux", desc: "Shell scripting, server management, firewall, systemd" },
      { name: "IIS Server", level: "Intermediate", icon: "iis", desc: "Windows hosting, application pools, web.config configurations" }
    ],
    toolsAi: [
      { name: "Git & GitHub", level: "Advanced", icon: "git", desc: "Branching workflows, PR reviews, CI/CD and versioning" },
      { name: "Postman", level: "Expert", icon: "postman", desc: "API testing, automated test collections, mock servers & documentation" },
      { name: "VS Code & Cursor AI", level: "Expert", icon: "cursor", desc: "AI-assisted rapid prototyping, code refactoring & debugging" },
      { name: "Antigravity & ChatGPT", level: "Advanced", icon: "ai", desc: "AI-augmented development, automated testing & architecture analysis" }
    ]
  },

  experience: [
    {
      company: "GeniaTEQ Pvt Ltd",
      role: "Software Engineer",
      period: "Sept 2024 – Jan 2026",
      location: "Pune, Maharashtra",
      type: "Full-Time",
      summary: "Spearheaded full-stack development across multiple production platforms including WhatsApp automation systems, CRM lead management platforms, and logistics dispatch engines. Built and shipped 55+ REST APIs with zero downtime.",
      highlights: [
        "Architected and deployed 55+ robust RESTful endpoints with Node.js, Express.js, and MySQL.",
        "Engineered automated WhatsApp messaging pipelines using Baileys API supporting automated scheduling and bulk broadcasts.",
        "Integrated secure JWT-based Role-Based Access Control (RBAC) across enterprise portals.",
        "Leveraged AI-assisted development (ChatGPT, Cursor AI, Antigravity) to accelerate feature velocity, unit testing, and API debugging.",
        "Maintained and deployed applications on IIS and cloud servers ensuring high availability and uptime."
      ],
      projects: ["Wish Karo", "CRM Portal – Lead Management System", "Courier Management Platform"]
    },
    {
      company: "Skyttus Pvt Ltd",
      role: "Full-Stack Developer",
      period: "Jan 2023 – Apr 2023",
      location: "Valsad, Gujarat",
      type: "Full-Time / Internship",
      summary: "Engineered enterprise Project Management System using .NET Core backend, MS SQL Server, and Angular frontend.",
      highlights: [
        "Designed and implemented modular backend architecture in .NET Core to manage software projects, tasks, and team resources.",
        "Constructed project planning algorithms and resource allocation tools that improved team scheduling efficiency.",
        "Implemented analytical forecasting mechanisms for project delivery timelines and cost constraint predictions.",
        "Integrated MS SQL Server stored procedures and views for high-speed reporting."
      ],
      projects: ["Project Management System"]
    },
    {
      company: "iSyncEvolution Pvt Ltd",
      role: "Backend Developer",
      period: "May 2022 – Jun 2022",
      location: "Ahmedabad, Gujarat",
      type: "Full-Time / Internship",
      summary: "Developed high-performance RESTful APIs in Node.js and MySQL to power dynamic frontend experiences.",
      highlights: [
        "Built dynamic REST APIs delivering structured content (menus, submenus, dynamic banners, and blog posts) from MySQL.",
        "Enabled 100% API-driven frontend rendering, allowing content updates without code deployments.",
        "Designed relational database schemas with foreign key constraints and optimized indexing."
      ],
      projects: ["Homebolt WebAPI"]
    }
  ],

  projects: [
    {
      id: "wish-karo",
      title: "Wish Karo – WhatsApp Automation & Dynamic Template Engine",
      category: "backend-automation",
      categoryLabel: "Backend & Automation",
      company: "GeniaTEQ Pvt Ltd",
      period: "2024 – 2025",
      badge: "Flagship Production App",
      summary: "Automated festival, personal, and business messaging mobile platform with dynamic frame watermarking and scheduled WhatsApp dispatch.",
      techStack: ["Node.js", "Express.js", "Baileys API", "MySQL", "React Native", "AI Tools"],
      stats: {
        apis: "30+ APIs",
        engine: "Baileys API",
        impact: "Automated Bulk & Scheduled Delivery"
      },
      overview: "Wish Karo is a template-driven messaging and branding mobile application built for personal celebrations, professional greetings, and festival campaigns. The application combines dynamic image customization with automated WhatsApp message scheduling.",
      features: [
        "Dynamic Frame Customization: Users can overlay business name, logo, website, and contact information dynamically onto templates.",
        "WhatsApp Automation Engine: Integrated Baileys API to connect user WhatsApp accounts for scheduled and bulk message broadcasts.",
        "Occasion-Based Scheduler: Built an automated queue that sends customized greetings on designated dates without user intervention.",
        "30+ RESTful APIs: Developed complete backend services covering authentication, template catalog, user frames, scheduled queues, and analytics.",
        "AI-Augmented Velocity: Leveraged Cursor AI, ChatGPT, and Antigravity for code generation, rigorous edge-case testing, and query optimization."
      ],
      architecture: "Node.js/Express.js backend handles template assets and scheduling queues. Baileys API manages persistent WebSockets with WhatsApp servers. MySQL stores template metadata, user configurations, and scheduled jobs."
    },
    {
      id: "crm-portal",
      title: "CRM Portal – Enterprise Lead Management System",
      category: "fullstack",
      categoryLabel: "Enterprise SaaS",
      company: "GeniaTEQ Pvt Ltd",
      period: "2024 – 2025",
      badge: "Enterprise Platform",
      summary: "Comprehensive lead management portal featuring multi-stage sales funnels, role-based access control, follow-up tracking, and audit trails.",
      techStack: ["Node.js", "Express.js", "MySQL", "Next.js", "JWT Authentication", "IIS"],
      stats: {
        apis: "20+ APIs",
        auth: "JWT + RBAC",
        deployment: "IIS Web Server"
      },
      overview: "An enterprise lead capture, tracking, and conversion portal tailored for high-volume sales teams. Designed to eliminate lead drop-offs through automated follow-ups and internal collaboration.",
      features: [
        "Secure JWT Authentication: Complete token lifecycle management with fine-grained role-based permissions.",
        "Lead Pipeline & Funnel: REST APIs to capture leads from multiple channels, update statuses, and log stage progression.",
        "Internal Collaboration Engine: Sales team commenting system with mention notifications and historical timeline audit.",
        "Activity & Follow-Up Tracking: Automated reminders for upcoming follow-ups, calls, and meetings.",
        "Next.js Dashboard: Responsive frontend interface deployed on Windows IIS server."
      ],
      architecture: "Next.js frontend connects to an Express.js API gateway. Authenticated endpoints verify JWT signatures and query indexed MySQL tables for fast lead searching and filtering."
    },
    {
      id: "courier-platform",
      title: "Courier & Logistics Management Platform",
      category: "backend-automation",
      categoryLabel: "Logistics & Real-Time",
      company: "GeniaTEQ Pvt Ltd",
      period: "2024 – 2025",
      badge: "Logistics Engine",
      summary: "End-to-end parcel booking, real-time shipment tracking, and logistics operations dashboard with role-based monitoring modules.",
      techStack: ["Node.js", "Express.js", "MySQL", "Next.js", "IIS Server", "RBAC"],
      stats: {
        apis: "25+ APIs",
        tracking: "Real-Time Tracking",
        roles: "Admin, Ops & Couriers"
      },
      overview: "A logistics system built to manage high-volume parcel deliveries, track package lifecycles, and coordinate dispatch drivers with operations control centers.",
      features: [
        "25+ Specialized REST APIs: Complete lifecycle endpoints for shipment booking, parcel status updates, tracking history, and barcode lookups.",
        "Multi-Tier RBAC: Distinct security scopes for Super Admins, Operations Managers, Hub Workers, and Delivery Couriers.",
        "Real-Time Tracking Module: Instant shipment status lookups for customers with timestamped transit checkpoints.",
        "Operations Control Center: Real-time analytics on package delays, hub transit bottlenecks, and delivery success rates.",
        "IIS Deployment: Configured reverse proxying and URL rewrite rules for high-availability production deployment."
      ],
      architecture: "Express.js modular service layer with transaction-safe MySQL queries to ensure zero shipment data inconsistency during multi-hub handoffs."
    },
    {
      id: "grocery-ecommerce",
      title: "Grocery E-Commerce Platform",
      category: "personal-fullstack",
      categoryLabel: "Full-Stack & Cloud",
      company: "Personal Project",
      period: "Personal Flagship",
      badge: "AWS EC2 Production",
      summary: "Full-stack grocery commerce platform with OTP-based auth, Razorpay payments, live order tracking, and multi-role dashboards deployed on AWS EC2.",
      techStack: ["Next.js", "Node.js", "Express.js", "MySQL", "Razorpay", "AWS EC2", "Nginx", "PM2"],
      stats: {
        deploy: "AWS EC2 + Nginx",
        process: "PM2 Cluster",
        payments: "Razorpay Gateway"
      },
      overview: "A production-ready full-stack grocery ordering application built from the ground up, featuring customer storefronts, delivery personnel tracking, and admin management portals.",
      features: [
        "OTP Authentication: Mobile-first OTP-based user registration and frictionless authentication flow.",
        "Razorpay Payment Gateway: Secure checkout with webhook verification, payment signature validation, and refund handling.",
        "Product Catalog & Cart: Dynamic category filtering, real-time stock availability check, and cart state synchronization.",
        "Real-Time Order Tracking: Live progression from order placed, packing, out for delivery, to delivered.",
        "Role-Based Dashboards: Dedicated interfaces for Administrators (catalog & orders), Customers (orders & tracking), and Delivery Personnel (assigned routes).",
        "Production DevOps on AWS: Deployed on an AWS EC2 Ubuntu instance using Nginx as a reverse proxy, SSL termination, and PM2 process management."
      ],
      architecture: "Next.js SSR/Client interface -> AWS EC2 Nginx Reverse Proxy -> Node.js API with PM2 cluster -> MySQL relational database with connection pooling and Razorpay webhooks."
    },
    {
      id: "project-management-system",
      title: "Enterprise Project Management System",
      category: "fullstack",
      categoryLabel: "Enterprise .NET",
      company: "Skyttus Pvt Ltd",
      period: "2023",
      badge: ".NET & Angular",
      summary: "Resource planning, project tracking, and delivery timeline forecasting system built with .NET Core and Angular.",
      techStack: [".NET Core", "C#", "MS SQL Server", "Angular", "REST APIs"],
      stats: {
        stack: ".NET Core + Angular",
        db: "MS SQL Server",
        feature: "Timeline Forecasting"
      },
      overview: "Internal enterprise tool engineered to streamline resource allocation across concurrent software engineering engagements.",
      features: [
        "Task & Resource Planning: Visual task boards, capacity planning, and engineer assignment matrices.",
        "Forecasting Engine: Algorithmic prediction of delivery milestones based on resource velocity and task estimates.",
        "Enterprise Data Layer: High-performance MS SQL stored procedures for complex reporting queries.",
        "Modular Angular UI: Clean component architecture with reactive forms and state services."
      ],
      architecture: ".NET Core Web API with Entity Framework and MS SQL Server, consumed by a responsive Angular single-page application."
    },
    {
      id: "homebolt-webapi",
      title: "Homebolt WebAPI – Dynamic Content CMS",
      category: "backend-automation",
      categoryLabel: "Backend CMS API",
      company: "iSyncEvolution Pvt Ltd",
      period: "2022",
      badge: "API-Driven CMS",
      summary: "High-throughput RESTful API architecture delivering dynamic banners, hierarchical menus, and blog content to frontend applications.",
      techStack: ["Node.js", "Express.js", "MySQL", "REST APIs"],
      stats: {
        stack: "Node.js + MySQL",
        caching: "Relational Indexing",
        impact: "100% Dynamic UI"
      },
      overview: "Headless CMS backend API that powers dynamic frontend client applications without requiring UI redeployment.",
      features: [
        "Dynamic Menu & Submenu Hierarchy: Recursive data structures served with minimal query latency.",
        "Banner & Promotion Engine: Scheduled banner delivery based on active dates and display priority.",
        "Blog & Article Publishing: Structured endpoints supporting rich-text metadata and category tags."
      ],
      architecture: "Node.js REST service with MySQL relational foreign keys and indexed lookups."
    }
  ],

  certifications: [
    {
      name: "IIT Patna Advanced Certification in Cloud Computing & DevOps",
      issuer: "Ethans Tech",
      date: "Pursuing",
      icon: "cloud",
      description: "Currently pursuing an advanced program in Cloud Computing & DevOps covering cloud architecture, CI/CD pipelines, containerization, and production infrastructure."
    },
    {
      name: "Full Stack Developer Certification",
      issuer: "Beyond Engineering Designs, Pune",
      date: "May 2024",
      icon: "award",
      credentialId: "BE202406-0014",
      fileUrl: "assets/certificates/full-stack-developer-beyond-engineering.pdf",
      description: "Rigorous full-stack engineering certification covering modern JavaScript, Node.js backend systems, React frontend architecture, database design, and cloud deployments."
    },
    {
      name: "SQL (Basic) Certification",
      issuer: "HackerRank",
      date: "Jan 2024",
      icon: "database",
      credentialId: "C5F462085DF3",
      fileUrl: "assets/certificates/sql-basic-hackerrank.pdf",
      verifyUrl: "https://www.hackerrank.com/certificates/c5f462085df3",
      description: "Validated proficiency in relational database queries, complex joins, subqueries, indexing principles, and data aggregation."
    }
  ],

  education: {
    degree: "Bachelor of Computer Engineering",
    institution: "Charotar University",
    duration: "2019 – 2023",
    location: "Gujarat, India",
    highlights: [
      "Core Coursework: Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems, Computer Networks, Software Engineering, Object-Oriented Programming (OOP).",
      "Capstone Project: Full-stack web application development with real-world database design and user workflows."
    ]
  },

  architectureBlueprint: [
    {
      layer: "01. Client & Presentation",
      tech: "Next.js / React.js / Responsive Mobile UI",
      desc: "Fast, SSR/SSG-optimized client layer with state management and responsive design."
    },
    {
      layer: "02. Gateway & Reverse Proxy",
      tech: "Nginx / IIS on AWS EC2",
      desc: "Handles SSL/TLS termination, rate limiting, gzip compression, and reverse proxies requests to internal ports."
    },
    {
      layer: "03. Process & Application Cluster",
      tech: "PM2 Cluster Mode + Node.js (Express.js) / .NET Core",
      desc: "Multi-threaded process management with auto-restart, load distribution, and memory monitoring."
    },
    {
      layer: "04. Security & Middleware",
      tech: "JWT Auth Guard + RBAC + CORS + Input Sanitization",
      desc: "Stateless token verification, role-based route protection, and request payload validation."
    },
    {
      layer: "05. Persistence & Data Tier",
      tech: "MySQL / MS SQL Server / MongoDB",
      desc: "ACID-compliant relational schemas, connection pooling, indexed foreign keys, and transaction safety."
    },
    {
      layer: "06. Integrations & Async Queues",
      tech: "Baileys API / Razorpay / Cron Schedulers",
      desc: "Automated WhatsApp socket messaging, payment webhooks, and asynchronous occasion scheduling."
    }
  ]
};

// Make available globally or via module
if (typeof module !== 'undefined' && module.exports) {
  module.exports = portfolioData;
}
