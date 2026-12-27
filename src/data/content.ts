/**
 * All of the site's content lives in this file. Edit it and the resume, the All work page,
 * the About page and every detail panel update together.
 *
 * Resume text here must match public/resume.pdf word for word; `npm test` checks it.
 *
 * - `onResume: false` keeps an entry off the resume page but shows it on All work.
 * - `draft: true` shows an entry only while running `npm run dev`.
 * - `todo` sections and `imageTodo` are notes to yourself, visible only in dev.
 */
import type { About, Entry, Profile, SkillGroup } from "../lib/types";

export const profile: Profile = {
  name: "QiYing Huang",
  displayName: "QiYing Kevin Huang",
  preferredName: "Kevin",
  email: "hkevin16811@gmail.com",
  links: [
    { name: "LinkedIn", label: "linkedin.com/in/kevinhunag", url: "https://www.linkedin.com/in/kevinhunag/" },
    { name: "GitHub", label: "github.com/kevinh127", url: "https://github.com/kevinh127" },
  ],
  resumePdf: "/resume.pdf",
  description:
    "QiYing (Kevin) Huang, Computer Science at York University. Data internships, pipelines and AI workflows.",
};

export const about: About = {
  greeting: "Hi, I'm Kevin.",
  intro: [
    "I'm a Computer Science student at York University in Toronto. When I do the same tedious task a few times, I start thinking about how to automate it.",
    "I like building pipelines of all kinds: agentic, extraction and data. I enjoy breaking a big problem into steps, tracing a bad result back to the step that caused it, and then watching the whole thing run without me.",
  ],
  // photo: { src: "/images/me.jpg", alt: "Kevin Huang" },
  now: [
    { label: "Studying", text: "BSc Computer Science, York University", open: "york" },
    { label: "Latest role", text: "Data Intern at Ubineer", open: "ubineer-anomaly" },
    { label: "Latest build", text: "ClaudeTutor", open: "claude-tutor" },
    { label: "Based in", text: "Toronto, ON" },
  ],
  aspirations: [
    {
      title: "Work with AI, automation and data",
      text: "Ideally as a data engineer, building agentic, extraction and data pipelines.",
    },
    {
      title: "Save real people time",
      text: "Making someone's life a little easier has a big impact, and it frees people to do the parts that need judgment. It feels most worthwhile when a real person saves time with something I built.",
    },
    {
      title: "Find what people would have missed",
      text: "I'd rather look at the evidence than guess, and I like that it helps someone make a better decision.",
    },
  ],
  facts: [
    {
      title: "The project I've enjoyed most",
      text: "ClaudeTutor. I use AI to help me learn, but I was juggling different chats and re-uploading files, so I automated it. I liked using AI to build something that helps me work with AI even more.",
    },
    {
      title: "How I like to work",
      text: "Give me a clear goal and some freedom in how I reach it. On a team, I like to split work around what each person is good at and what they want to learn.",
    },
    { title: "Outside of code", todo: "Hobbies, sports, music, anything you'd talk about over coffee." },
  ],
  featured: ["ubineer-extraction", "claude-tutor", "rag-support-bot"],
};

export const education: Entry[] = [
  {
    id: "york",
    title: "York University",
    subtitle: "Bachelor of Science in Computer Science",
    dates: "Expected Apr 2029",
    location: "Toronto, ON",
    summary: "Computer Science degree at York, alongside data internships and side projects.",
    imageTodo: "Campus photo",
    sections: [
      { heading: "Relevant coursework", todo: "List the courses that back up your data and AI work." },
      { heading: "Clubs & activities", todo: "Hackathons, clubs, TA roles, competitions." },
    ],
  },
];

export const experience: Entry[] = [
  {
    id: "ubineer-anomaly",
    title: "Data Intern",
    subtitle: "Ubineer Corp",
    dates: "May 2026 - Jul 2026",
    location: "Toronto, ON",
    bullets: [
      "Developed an anomaly-detection pipeline in Python and Vertex AI that cut manual review time by about 92%.",
      "Defined 5 categories of rule-based anomaly checks by analyzing 10 years of metrics from 25+ companies.",
      "Automated scanning of 5-year histories for 250+ KPI groups from SEC filings to detect 5 types of anomalies.",
      "Supplied anomaly results to Deep Dive, Ubineer's paid SEC insights product for investment managers.",
    ],
    summary:
      "My second term at Ubineer. I built a pipeline that scans years of company metrics from SEC filings and flags unusual values, so people spend less time reviewing each company by hand.",
    stats: [
      { value: "~92%", label: "Less manual review per company" },
      { value: "250+", label: "KPI groups scanned" },
      { value: "10 yrs", label: "Of metrics behind the checks" },
      { value: "25+", label: "Companies analyzed" },
    ],
    imageTodo: "Pipeline diagram: SEC filings → KPIs → anomaly checks → Deep Dive",
    sections: [
      {
        heading: "Deciding what counts as unusual",
        text: "I analyzed past operational and guidance metrics across a range of companies, then designed rule-based threshold checks from what I found. The pipeline covers both operational and guidance KPIs.",
      },
      {
        heading: "Where the results go",
        text: "They feed Deep Dive, Ubineer's pay-per-insight product, which surfaces overlooked signals in SEC filings for buy-side investment managers.",
      },
    ],
    skills: ["Python", "Vertex AI", "GCP", "Anomaly detection"],
  },
  {
    id: "ubineer-extraction",
    title: "Data Intern",
    subtitle: "Ubineer Corp",
    dates: "Jan 2026 - Mar 2026",
    location: "Toronto, ON",
    bullets: [
      "Led a 2-person team adapting a Python and Vertex AI pipeline to extract metrics from 1,000+ 8-K filings.",
      "Cut processing time per SEC filing from about 1 hour to 5 minutes by optimizing the extraction pipeline.",
      "Loaded 300+ metrics per filing for about 50 public companies into BigQuery to expand an SEC data product.",
      "Reduced LLM token usage by about 10% by adding Vertex AI caching to the extraction pipeline.",
    ],
    summary:
      "My first term at Ubineer. I led a 2-person team that turned the company's guidance-metrics pipeline into one that extracts operational metrics from 8-K filings.",
    stats: [
      { value: "1 hr → 5 min", label: "Processing time per filing" },
      { value: "1,000+", label: "8-K filings processed" },
      { value: "300+", label: "Metrics per filing" },
      { value: "~10%", label: "Fewer LLM tokens" },
    ],
    imageTodo: "Before / after timing chart, or extraction pipeline diagram",
    sections: [
      {
        heading: "How it works",
        text: "The pipeline uses LLMs through Vertex AI to pull operational metrics out of 8-K filings. I added context caching to cut the number of tokens it used.",
      },
      {
        heading: "Where the data goes",
        text: "I loaded the extracted metrics into BigQuery using SQL, which expanded Layers, Ubineer's SEC data product for fund managers.",
      },
    ],
    skills: ["Python", "SQL", "Vertex AI", "BigQuery", "GCP", "Context caching"],
  },
  {
    id: "global-cleantech",
    onResume: false,
    title: "Database Developer Assistant",
    subtitle: "Global Cleantech Directory",
    dates: "Oct 2025 - Nov 2025",
    location: "Remote",
    bullets: [
      "Designed the initial MongoDB schema for the company's first database.",
      "Modeled cleantech company directory records in ER diagrams and data-flow models to support backend search and directory queries.",
    ],
    summary: "Designed the first database for a cleantech company directory.",
    imageTodo: "ER diagram",
    skills: ["MongoDB", "Data modeling"],
  },
];

export const projects: Entry[] = [
  {
    id: "claude-tutor",
    title: "ClaudeTutor: Multi-Agent Tutoring Workflow",
    subtitle: "Agentic Workflows, Multi-Agent Systems, Claude Agent SDK, MCP",
    dates: "Dec 2026",
    resumeLink: { label: "github.com/kevinh127/ClaudeTutor", url: "https://github.com/kevinh127/ClaudeTutor" },
    bullets: [
      "Designed a multi-agent AI workflow that turns course materials into a lesson plan and teaches from it.",
      "Split the work across 3 Claude agents that plan lessons, teach and mark answers, and take side questions.",
      "Designed custom MCP tools that let the teaching agent show slides and record results.",
    ],
    summary:
      "Turns a course syllabus, slides and textbooks into a structured lesson plan, then teaches it one concept at a time. I built it because juggling chats and re-uploading files to study with AI was tedious.",
    stats: [
      { value: "1 evening", label: "From idea to working version" },
      { value: "3", label: "Specialized Claude agents" },
    ],
    imageTodo: "Screenshot of a lesson, or a diagram of the three agents",
    sections: [
      {
        heading: "The three agents",
        bullets: [
          "**Reader:** builds and revises the lesson plan.",
          "**Teacher:** runs the lessons and marks answers.",
          "**Side chat:** answers side questions using the lesson's context, without altering it.",
        ],
      },
      {
        heading: "Design choices",
        bullets: [
          "Opus does the teaching; Sonnet handles document reading and side questions.",
          "Custom MCP tools let the teacher display slides, record results and advance lessons, while the app enforces the lesson sequence.",
          "Shared file-based memory carries the plan and progress between sessions.",
          "No plan takes effect until a person approves it.",
        ],
      },
      {
        heading: "Testing it",
        text: "I tested it with real university course materials. That led me to add drawn diagrams, photo answers, interactive visuals and changing the lesson plan by prompt.",
      },
    ],
    links: [{ label: "GitHub", url: "https://github.com/kevinh127/ClaudeTutor" }],
    skills: ["Multi-agent systems", "Claude Agent SDK", "MCP", "Human-in-the-loop design"],
  },
  {
    id: "rag-support-bot",
    title: "Retrieval-Augmented Support Bot",
    subtitle: "Python, PostgreSQL, pgvector, Ollama, Docker",
    dates: "Nov 2026",
    bullets: [
      "Built a RAG bot that answers customer questions for a small business, handling about 8 chats a day.",
      "Raised accuracy from 81% to 100% on a 100-question test set by resizing document chunks that were too small.",
      "Automated about 75% of customer questions and sent the 25% without supporting documentation to staff.",
      "Replaced a prompt-only bot with a 3-stage Python, pgvector and Ollama pipeline to fit more documentation.",
    ],
    summary:
      "A support bot for a small business that finds the relevant documentation first, then answers from it. Questions the docs don't cover go to staff, so it doesn't make up an answer.",
    stats: [
      { value: "81% → 100%", label: "Accuracy, 100-question test" },
      { value: "~75%", label: "Questions automated" },
      { value: "~8", label: "Customer chats a day" },
      { value: "3", label: "Pipeline stages" },
    ],
    imageTodo: "Chat screenshot or RAG pipeline diagram",
    sections: [
      {
        heading: "Why the old bot fell short",
        text: "It was prompt-only, and it couldn't fit enough documentation into its prompt to answer accurately.",
      },
      {
        heading: "The chunking fix",
        text: "When early answers were weak, I inspected the top-k retrieval results and found the document chunks were too fragmented. I resized them to return fuller context without overloading the prompt.",
      },
    ],
    skills: ["Python", "PostgreSQL", "pgvector", "Ollama", "Docker", "RAG", "Vector search"],
  },
  {
    id: "stocks-predictor",
    title: "Stocks Predictor",
    subtitle: "Python, Keras, Selenium, Pandas",
    dates: "Apr 2024",
    resumeLink: { label: "github.com/kevinh127/StocksPredictor", url: "https://github.com/kevinh127/StocksPredictor" },
    bullets: [
      "Trained a Keras LSTM model on 5 years of Yahoo Finance data to predict daily stock prices.",
      "Cut prediction error (MSE) by 30% by adding moving-average features to the model.",
      "Wrote a Selenium scraper to collect the price data and standardized it with Pandas and NumPy.",
    ],
    summary: "An LSTM model that predicts daily stock prices, along with the scraper that collects its data.",
    stats: [
      { value: "30%", label: "Lower MSE" },
      { value: "5 yrs", label: "Of daily price data" },
    ],
    imageTodo: "Predicted vs. actual price chart",
    sections: [
      {
        heading: "The data",
        text: "The scraper gathers daily OHLCV price records from Yahoo Finance. I standardized the raw tables into time-series datasets with Pandas and NumPy.",
      },
      {
        heading: "Checking the model",
        text: "I used Matplotlib to check the residual errors across different market regimes.",
      },
    ],
    links: [{ label: "GitHub", url: "https://github.com/kevinh127/StocksPredictor" }],
    skills: ["Python", "Keras", "Selenium", "Pandas", "NumPy", "Matplotlib", "LSTM", "Web scraping"],
  },
  {
    id: "this-website",
    onResume: false,
    title: "This website",
    subtitle: "Astro, TypeScript, CSS",
    dates: "2026",
    summary:
      "The site you're on: a one-page resume where every entry opens into the full story, plus a page for everything else.",
    imageTodo: "Screenshot of the site",
    skills: ["Git"],
  },
];

/** Certifications, awards and anything else. Add `onResume: false` unless the PDF prints it. */
export const other: Entry[] = [];

/** `listed: false` keeps a skill out of the resume's Technical Skills list. */
export const skills: SkillGroup[] = [
  { name: "Languages", skills: ["Python", "SQL", "Bash"] },
  {
    name: "Data & Cloud",
    skills: [
      "BigQuery",
      { name: "GCP", label: "Google Cloud Platform (GCP)" },
      "Vertex AI",
      "PostgreSQL",
      "pgvector",
      { name: "MongoDB", listed: false },
      { name: "Data modeling", listed: false },
    ],
  },
  { name: "Libraries", skills: ["Pandas", "NumPy", "BeautifulSoup", "Selenium", "Keras", "Matplotlib"] },
  { name: "Developer Tools", skills: ["Docker", "Git", "Linux", "Jupyter"] },
  {
    name: "AI & ML",
    skills: [
      { name: "Multi-agent systems", listed: false },
      { name: "Claude Agent SDK", listed: false },
      { name: "MCP", listed: false },
      { name: "RAG", listed: false },
      { name: "Vector search", listed: false },
      { name: "Ollama", listed: false },
      { name: "Context caching", listed: false },
      { name: "Anomaly detection", listed: false },
      { name: "LSTM", listed: false },
      { name: "Web scraping", listed: false },
      { name: "Human-in-the-loop design", listed: false },
    ],
  },
];
