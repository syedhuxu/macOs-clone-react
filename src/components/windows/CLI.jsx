/* eslint-disable no-unused-vars */
import React from "react";
import MacWindow from "./MacWindow";
import TerminalModule from "react-console-emulator";
import "./Cli.scss";

const Terminal = TerminalModule.default || TerminalModule;

const Cli = ({ windowName, setWindowsState }) => {
  const commands = {
    about: {
      description: "About me",
      usage: "about",
      fn: () =>
        "Hi, I'm Syed Mohammad Huzaif — an MCA candidate and full-stack MERN developer focused on building clean React interfaces and reliable Node.js/Express backend APIs.",
    },
    skills: {
      description: "List technical skills",
      usage: "skills",
      fn: () => `Frontend:   React (Vite), JavaScript (ES6+), SCSS / CSS3, HTML5
Backend:    Node.js, Express.js, REST APIs, JWT Auth, bcrypt
Database:   MongoDB, Mongoose
Languages:  JavaScript, Core Java, C++, Python
Tools:      Git, GitHub, Render, VS Code, Matplotlib`,
    },
    projects: {
      description: "View my projects",
      usage: "projects",
      fn: () => `1. Habit Tracker (MERN)        - JWT cookie auth, 8 REST APIs, daily streak logic
2. Personal Expense Tracker    - Full-stack MERN dashboard deployed on Render
3. Notes REST API              - Node.js, Express, MongoDB/Mongoose CRUD backend
4. macOS-Style Portfolio       - React, Vite & SCSS desktop UI
5. DF Trace 101 (Team Project) - Digital forensics investigation & reporting`,
    },
    experience: {
      description: "Display education & academic experience",
      usage: "experience",
      fn: () => `MCA Candidate (In Progress)
- Building & deploying full-stack MERN apps on Render
- Coursework: DSA (C++), File Organization, Core Java, ML & Python EDA

DF Trace 101 — Digital Forensics Investigation (Oct 2026)
- Roles: Acquisition Specialist & Reporting Officer
- WinPmem RAM capture, Guymager imaging & SHA-256 chain of custody`,
    },
    education: {
      description: "View academic background",
      usage: "education",
      fn: () => `Master of Computer Applications (MCA)
Status:   In Progress
Focus:    Backend Development, Data Structures & Algorithms, Machine Learning`,
    },
    contact: {
      description: "Get contact information",
      usage: "contact",
      fn: () => `Name:     Syed Mohammad Huzaif
GitHub:   https://github.com/syedhuxu
Location: Srinagar, Jammu & Kashmir (Open to Remote)
Status:   Open to Internships & Placements`,
    },
    github: {
      description: "Open GitHub profile",
      usage: "github",
      fn: () => {
        window.open("https://github.com/syedhuxu", "_blank");
        return "Opening github.com/syedhuxu...";
      },
    },
    resume: {
      description: "Open resume window",
      usage: "resume",
      fn: () => {
        if (setWindowsState) {
          setWindowsState((prev) => ({ ...prev, resume: true }));
          return "Opening Resume...";
        }
        return "Resume available in the Resume window.";
      },
    },
    social: {
      description: "View social links",
      usage: "social",
      fn: () => `GitHub: https://github.com/syedhuxu`,
    },
    echo: {
      description: "Echo a passed string",
      usage: "echo <string>",
      fn: (...args) => args.join(" "),
    },
  };

  const welcomeMessage = `
╔════════════════════════════════════════╗
║   Welcome to Huzaif's Portfolio CLI!   ║
╚════════════════════════════════════════╝

Hello! Welcome to my interactive portfolio terminal.
Explore my skills, projects, and background using commands.

Type 'help' to see all available commands, or try:
- about      - Learn about me
- skills     - View my technical skills
- projects   - Check out my projects
- experience - View projects & academic roles
- education  - See academic background
- github     - Open my GitHub profile
- contact    - Get in touch
`;

  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState}>
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage={welcomeMessage}
          promptLabel={"syedhuxu:~$"}
          promptLabelStyle={{ color: "#4ade80" }}
        />
      </div>
    </MacWindow>
  );
};

export default Cli;
