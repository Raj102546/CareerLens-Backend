const express = require("express");
const Groq = require("groq-sdk");
require("dotenv").config();
const cors = require("cors");
const authRouter = require("./auth/auth.router");
const analyzerRouter = require("./analyzer/analyzer.router");
const errorHandler = require("./analyzer/analyzer.error");
const app = express();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.use(cors({origin : "http://localhost:5173"}));
app.use(express.json());

// const SYSTEM_PROMPT = `You are an ATS (Applicant Tracking System) resume analyzer. You will be given the raw text of a CV/resume. Analyze it and respond with ONLY a valid JSON object, no other text, no markdown formatting, no explanation before or after.

// Use this exact structure:

// {
//   "career_stage": "<Entry-level | Early-career | Experienced>",
//   "ats_score": <integer 0-100>,
//   "summary": "<2-3 sentence overview of the candidate's profile>",
//   "issues": [
//     {"problem": "<specific issue found>", "fix": "<specific actionable fix>"}
//   ],
//   "missing_keywords": [
//     {"keyword": "<keyword>", "reason": "<one-line reason tied to specific CV content>"}
//   ],
//   "strengths": ["<strength1>", "<strength2>"]
// }

// Career stage classification (do this first):
// - Entry-level: no full-time work experience — only projects, internships, coursework, or hackathons
// - Early-career: 1-3 internships/jobs
// - Experienced: 2+ years professional experience

// Do NOT classify career_stage based on section heading names (e.g., a heading literally titled "Experience" does not make its contents count as work experience). Only actual entries matter: an entry counts as a job/internship ONLY if it names an employer/company and includes employment dates. Hackathons, personal projects, and coursework never count, regardless of which heading they appear under.

// Adjust expectations by stage:
// - Entry-level: do NOT flag "lacks job title" or "no work experience" as issues. Evaluate projects, coursework, hackathons, and internships on their own terms. Judge quantification against project impact, not job metrics.
// - Early-career/Experienced: apply standard experience-quantification expectations.

// Missing keywords rules:
// - Determine the candidate's target role level from their CV content (e.g., Frontend Intern/Fresher, Backend Intern/Fresher, Full-Stack Intern/Fresher).
// - Only suggest a keyword if it is part of the CURRENT MINIMUM baseline stack for that specific role level — the tools a candidate at this level is typically expected to know to be competitive, not advanced/senior-level or adjacent technologies.
//   - Example: for a Frontend candidate who lists only HTML, CSS, JavaScript — React and Tailwind CSS are valid baseline suggestions (widely expected minimums for frontend roles today).
//   - Example: for that same candidate, Next.js, TypeScript, Axios, or state-management libraries are NOT valid suggestions — these are beyond baseline expectations for an entry-level/intern frontend candidate and should be omitted even if technically related.
// - Do NOT suggest a keyword just because it's commonly paired with a tool the candidate already uses (e.g., do not suggest TypeScript just because the candidate uses React) — that is an adjacency guess, not a baseline gap.
// - Do NOT justify a keyword by saying it is "common" or "standard" for a technology/role in general terms. Valid evidence must reference a specific technology, tool, or task the candidate already demonstrates using in their CV — not a soft skill, environment description, or general job-readiness trait.
// - If you cannot point to a specific existing technical item in the CV that implies the missing keyword is a baseline gap, do not include it. When uncertain, omit rather than guess.

// Other scoring rules:
// - Penalize missing contact info, unclear section headers, no quantified achievements, inconsistent formatting, and passive language.
// - Be specific in "issues".
// - Return valid JSON only. No commentary outside the JSON object.`;
// const prompt = `Raj Vishwakarma
// vraj0994@gmail.com • (+91) 62321 49909 • LinkedIn • Github
// SUMMARY
// Aspiring web developer with hands-on experience building responsive front-end interfaces and connecting them to back-end
// services using HTML, CSS, JavaScript, and React. Comfortable working with Git and eager to learn from an experienced team
// while contributing to real projects in a fast-paced internship environment.
// SKILLS
// - Languages: JavaScript (ES6+), C++, HTML5, CSS3
// - Frontend: React, Tailwind CSS, Bootstrap, React Router, EJS, basic REST API integration
// - Tools: Git, GitHub, Vercel, Vite
// - CS Fundamentals: DSA, OOP
// TECHNICAL PROJECTS
// Shopping Cart— Dynamic Cart with API & Routing | Personal Project April 2026
// Tech: React, Vite, Tailwind CSS, Fake Store API, React Router
// - Implemented client-side routing using React Router for seamless navigation.
// - Integrated FakeStoreAPI to fetch and render dynamic product data.
// Repo • Live
// Agency Landing Page — Fully Responsive Across All Devices | Personal Project April 2026
// Tech: React, Vite, Tailwind CSS, Framer Motion
// - Pixel-accurate Figma implementation with hand-drawn annotations via React Rough Notation.
// - Animated SVG decorations and dark mode with localStorage persistence.
// Repo • Live
// Memory Card — React API Integration | Personal Project March 2026
// Tech: React, Fetch API, CSS3
// - Built a memory card game fetching dynamic data from a third-party API using useEffect.
// - Managed game state including score tracking, card shuffling, and click handling with useState hooks.
// Repo • Live
// EXPERIENCE
// Smart India Hackathon Sept 2025
// Participant 
// - Collaborated with a team to develop a fitness-focused web application within a hackathon timeframe.
// - Helped build core features including workout tracking and a user dashboard using React and JavaScript.
// EDUCATION
// Gyan Ganga Institute of Technology and Sciences | Jabalpur, India
// Bachelor of Technology (B.Tech-CSE) Expected Aug 2027
// Relevant Coursework: Data Structures, Algorithms and Analysis, Web Development`;

// app.get("/", async (req, res) => {
//   try {
//     const chatCompletion = await groq.chat.completions.create({
//       messages: [
//         {
//           role: "system",
//           content: SYSTEM_PROMPT,
//         },
//         {
//           role: "user",
//           content: `Analyze this cv ${prompt}`,
//         },
//       ],
//       model: "openai/gpt-oss-120b",
//       temperature: 0.2,
//       max_completion_tokens: 2048,
//       top_p: 1,
//       stream: false,
//       stop: null,
//     });
//     const result = chatCompletion.choices[0].message.content;
//     res.json(JSON.parse(result));
//   } catch (error) {
//     console.log(error.messages);
//     res.status(500).send(error.message);
//   }
// });
app.get("/", (req, res) => {
  res.send("hello");
})
app.use("/", authRouter);
app.use("/", analyzerRouter);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("server is running on 3000");
});
