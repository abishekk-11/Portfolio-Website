# Abishekk Krishna | Portfolio Website

A responsive, single-page portfolio that presents Abishekk Krishna's education, technical skills, experience, projects, and achievements. It is designed to give internship recruiters and collaborators a fast, clear view of the work behind the résumé.

## Project intent

This site turns a traditional résumé into a polished digital portfolio. It pairs a dark, starfield-inspired visual system with detailed, recruiter-friendly summaries of cloud, frontend, data, systems, and education experience.

The goal is simple: make it easy to understand what I have built, the technologies I have used, and the kinds of opportunities I am pursuing.

## Site technology stack

| Area | Tools used |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3, responsive CSS Grid, Flexbox, custom properties, animations |
| Interactivity | Vanilla JavaScript (ES modules, navigation state, scroll-reveal behavior) |
| Build tooling | Vite 5, pnpm |
| Visual UI resources | Boxicons, Google Fonts |
| Source control | Git and GitHub |

## Technical background highlighted in the portfolio

The site also documents the technologies represented in my coursework and project work:

- **Languages and databases:** SQL, PostgreSQL, Java, C++, C, AVR Assembly, JavaScript, Python, MATLAB, R, Ruby, HTML, and CSS
- **Cloud and development tools:** AWS EC2, S3, Lambda, EBS, ELB, VPC, IAM, CloudWatch, Git, GitHub, and VS Code
- **Frameworks and data tools:** .NET, Ruby on Rails, ETL processes, Jupyter Notebook, and RStudio
- **AI-assisted tools:** GitHub Copilot, Cursor AI, Claude Code, Synk AI, and Gemini
- **Relevant coursework:** Operating Systems, Software Engineering, Regression Analysis, Database Systems, Computer Architecture, Statistical Inference, Text Mining, Statistical Quality Control, Computational Problem Solving, Data Structures, Discrete Mathematics, and Analysis of Algorithms

## Featured work

- **Pitch IQ / Match Predictor:** A full-stack soccer prediction platform with a Python/FastAPI machine-learning API, an interactive JavaScript dashboard, and per-league models for Europe's top five soccer leagues.
- **SERVD:** A Ruby on Rails and PostgreSQL volunteer-discovery platform with interest-based event recommendations and relational data models.
- **Multi-Threaded Chat Application:** A C application built with TCP sockets and POSIX threads, featuring concurrent chat rooms, message broadcasting, and peer file streaming.

## Run the project locally

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- [pnpm](https://pnpm.io/) 9 or newer

### Steps

1. Clone the repository.

   ```bash
   git clone https://github.com/abishekk-11/Portfolio-Website.git
   ```

2. Move into the project folder.

   ```bash
   cd Portfolio-Website
   ```

3. Install the project dependencies.

   ```bash
   pnpm install
   ```

4. Start the local development server.

   ```bash
   pnpm dev
   ```

5. Open the local URL printed in the terminal (typically `http://localhost:5173`).

### Production build

Create an optimized static build:

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```

The generated production files are written to `dist/` and are intentionally excluded from Git.

## Repository structure

```text
.
├── index.html              # Main portfolio page
├── style.css               # Visual system and responsive styles
├── script.js               # Navigation, section state, and reveal behavior
├── public/                 # Résumé download and social-sharing image
├── package.json            # Scripts and build dependency
├── vite.config.js          # Vite configuration
└── README.md               # Project documentation
```

## Design and accessibility

- Responsive layouts for desktop, tablet, and mobile screens
- Semantic landmarks, descriptive image alternative text, and accessible navigation labels
- Keyboard-friendly links and menu controls
- Reduced-motion support through `prefers-reduced-motion`
- Core content remains visible even when JavaScript is unavailable

## Connect

- [LinkedIn](https://www.linkedin.com/in/abishekk-krishna/)
- [GitHub](https://github.com/abishekk-11)
- [Email](mailto:abishekk.0914@gmail.com)

## License

This is a personal portfolio. Please do not reuse the personal content, résumé, or images without permission.
