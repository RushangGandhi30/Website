# Rushang Gandhi — Modern Software Engineer Portfolio

A sleek, responsive, and performance-optimized portfolio website for **Rushang Gandhi**, Software Engineer & Full-Stack Developer. Built according to modern web development standards with dark/light theming, an interactive developer terminal, architectural blueprints, project deep-dives, and smooth animations.

---

## 🚀 Live Preview & Running Locally

### Option 1: Using Node.js (Zero Dependencies)
You can launch the built-in lightweight local server:
```bash
npm start
# or
node server.js
```
Then open [http://localhost:3000](http://localhost:3000) in your web browser.

### Option 2: Direct File Opening
Double-click `index.html` or open it with any web browser (Chrome, Firefox, Edge, Safari). No external dependencies or build steps are required.

---

## 🌟 Key Features

1. **Modern Visual Aesthetics**:
   - Deep slate/charcoal glassmorphism design with electric cyan, vibrant indigo, and emerald accents.
   - Interactive Light / Dark theme toggle with persistent state (`localStorage`).
   - Dynamic canvas particle network reacting subtly in the background.
   - Ambient gradient orbs and responsive glowing elements.

2. **Hero Section with Dynamic Roles**:
   - Real-time typewriter effect highlighting key competencies: *Software Engineer*, *Full-Stack Developer*, *Backend Systems Specialist*, *Node.js & Next.js Architect*, *AWS EC2 & DevOps Engineer*.
   - Live availability badge (*Available for Full-Time Roles • Pune / Relocation Open*).
   - Quick stats badges (*1.5+ Years Exp*, *55+ APIs Built*, *4+ Flagship Platforms*, *99.9% Uptime*).
   - Interactive code window mockup demonstrating Node.js/Express and Baileys WhatsApp automation architecture.

3. **Interactive Developer Terminal (`⌘K` or `T`)**:
   - Built-in terminal console emulator designed for engineers and tech recruiters.
   - Supported commands: `help`, `skills`, `projects`, `experience`, `architecture`, `whoami`, `contact`, `theme`, `cat resume`, and `sudo hire` (with easter egg confetti).
   - Command history navigation using Up and Down arrow keys.

4. **Production System Architecture Blueprint**:
   - Interactive 6-tier blueprint showcasing how Rushang designs scalable systems:
     - `Client & Presentation` (Next.js / React)
     - `Gateway & Reverse Proxy` (Nginx on AWS EC2 / IIS)
     - `Process & Cluster Tier` (Node.js Express + PM2 cluster)
     - `Security & Middleware` (JWT Auth Guards + RBAC)
     - `Persistence Tier` (MySQL / MS SQL Server connection pooling)
     - `Integrations & Async Queues` (Baileys WhatsApp sockets, Razorpay, Cron jobs)

5. **Technical Arsenal (Skills Matrix)**:
   - Filterable by *Backend & APIs*, *Frontend & Web*, *Databases*, *Auth & Security*, *Cloud & DevOps*, and *Tools & AI*.
   - Skill cards with vector SVG icons, proficiency badges (Expert, Advanced, Intermediate), and descriptive notes.

6. **Flagship Projects Showcase**:
   - Filterable project grid covering:
     - **Wish Karo** (WhatsApp Automation & Dynamic Template Engine — Baileys API, 30+ REST APIs, AI-augmented development)
     - **CRM Portal** (Enterprise Lead Management System — Next.js, Express, JWT RBAC, IIS)
     - **Courier Management Platform** (Logistics & Real-time Tracking — 25+ REST APIs, Operations Center)
     - **Grocery E-Commerce Platform** (Full-Stack Next.js + Razorpay + OTP Auth + AWS EC2 + Nginx + PM2)
     - **Project Management System** (.NET Core + MS SQL + Angular)
     - **Homebolt WebAPI** (API-Driven dynamic CMS backend)
   - Deep-Dive Modal: Detailed view of each project's architecture, problem statement, key features, and technology stack.

7. **Career Timeline & Credentials**:
   - Detailed timeline for **GeniaTEQ Pvt Ltd**, **Skyttus Pvt Ltd**, and **iSyncEvolution Pvt Ltd**.
   - Highlights for education (*Bachelor of Computer Engineering, Charotar University*) and certifications (*IIT Patna Advanced Certification in Cloud Computing & DevOps - Ethans Tech (Pursuing)*, *Full Stack Developer - Beyond Engineering Designs*, *SQL Basic - HackerRank*).

8. **Contact & Direct Actions**:
   - 1-click clipboard copy for Email (`rushangdgandhi@gmail.com`) and Phone (`+91 9510818340`) with instant toast alerts.
   - Instant WhatsApp chat link and direct LinkedIn / GitHub profiles.
   - Interactive message form that formats inquiries directly into the user's email client.

9. **Print-Ready Resume Viewer**:
   - Clean, formatted A4 printable resume modal with a single-click "Print / Save PDF" feature.

---

## 📁 File Structure

```
Website/
├── index.html            # Main semantic HTML5 application structure
├── package.json          # Node scripts and project metadata
├── server.js             # Zero-dependency local development server
├── README.md             # Documentation and usage guide
├── css/
│   └── style.css         # Modern styling, glassmorphism, responsive breakpoints
├── js/
│   ├── data.js           # Structured portfolio data from resume
│   └── main.js           # Particle canvas, terminal emulator, filters, modals
└── assets/               # Static assets & icons directory
```

---

## 🚢 Deployment Guide

### Deploying to GitHub Pages
1. Push this repository to GitHub.
2. In the repository settings, navigate to **Pages**.
3. Under **Branch**, select `main` and root directory `/`, then click **Save**.
4. The site will be live instantly with zero configuration.

### Deploying to Vercel / Netlify
- Drag and drop the folder into [Netlify Drop](https://app.netlify.com/drop) or connect the GitHub repository to [Vercel](https://vercel.com).
- No build command required. Publish directory: `./`.

### Deploying on AWS EC2 (Like Rushang's Own Architecture!)
```bash
# Clone to your Ubuntu EC2 instance
git clone <repo-url>
cd Website

# Start with PM2
pm2 start server.js --name "rushang-portfolio"

# Setup Nginx Reverse Proxy
# Forward Port 80/443 to localhost:3000
```

---

## 📬 Contact Information

- **Name:** Rushang Gandhi
- **Role:** Software Engineer
- **Location:** Pune, Maharashtra, India
- **Phone:** +91 9510818340
- **Email:** [rushangdgandhi@gmail.com](mailto:rushangdgandhi@gmail.com)
- **LinkedIn:** [linkedin.com/in/rushang-gandhi-5872b6352](https://www.linkedin.com/in/rushang-gandhi-5872b6352/)
- **GitHub:** [github.com/rushang-gandhi](https://github.com/rushang-gandhi)
