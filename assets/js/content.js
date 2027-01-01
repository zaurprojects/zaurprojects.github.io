// The node and project text, links and colors: one entry in NODES per node.
// (The page header and the intro of the list view are in index.html and list.js.)

const COLORS = {
  me: "#e8f1ff", skills: "#38bdf8", live: "#f59e0b",
  done: "#2dd4bf", side: "#a78bfa", contact: "#fb7185",
};

const LINKEDIN = "https://www.linkedin.com/in/zaurkhosrovov";
const GITHUB = "https://github.com/zaurprojects";
const CV_FILE = "assets/cv/Zaur_Khosrovov_CV.pdf";

const NODES = [
  {
    id: "me", label: "Zaur", small: "source", color: COLORS.me, r: 0.62, pos: [-7, 0, 0],
    kicker: "source · about me",
    title: "Zaur Khosrovov",
    body: [
      "I like working with information. With correct, trustworthy data you can build really useful things. The hard part is finding it, especially in Azerbaijan, where data is often scattered or not published in a usable form. That's what I enjoy most: finding the data, cleaning it and turning it into tools people can use.",
      "Junior data engineer based in Baku, building my projects in public on GitHub.",
    ],
    tags: ["Baku", "Data engineering", "Python", "SQL"],
    links: [["LinkedIn", LINKEDIN]],
  },
  {
    id: "journey", label: "Journey", small: "experience", color: COLORS.me, r: 0.38, pos: [-5.5, 3.4, -1.6],
    kicker: "experience · timeline",
    title: "Journey",
    timeline: [
      { when: "Now", text: "Building data projects in public and looking for a junior data engineering role." },
      { when: "2024", title: "Data Engineer, VABITECH, Baku", text: "Built data pipelines that delivered the data other team members needed, and maintained the team's databases. My first job in data and my first time working with professional tools in a team. Tools: Python, SQL, relational databases." },
      { when: "2021–2025", title: "BSc Computer Engineering, Khazar University, Baku", text: "Strongest areas: Database Systems, Artificial Intelligence, Machine Learning, Digital Logic." },
    ],
    tags: ["VABITECH", "Khazar University"],
    links: [["LinkedIn", LINKEDIN]],
  },
  {
    id: "skills", label: "Skills", small: "transform", color: COLORS.skills, r: 0.5, pos: [-3.4, 0, 0],
    kicker: "transform · toolkit",
    title: "Skills",
    body: ["The tools I use to turn raw data into something useful."],
    groups: [
      ["Programming", ["Python (pandas, NumPy)", "SQL", "JavaScript (basic)", "HTML/CSS"]],
      ["Data engineering", ["ETL/ELT pipelines", "Apache Airflow", "Spark", "Kafka", "dbt", "Docker"]],
      ["Databases", ["PostgreSQL", "MySQL", "SQLite", "Database design"]],
      ["Data collection", ["REST and GraphQL APIs", "Web scraping (Requests, BeautifulSoup)"]],
      ["Machine learning", ["scikit-learn", "Feature engineering", "Model evaluation"]],
      ["Analytics", ["Excel", "Power BI", "Matplotlib", "Seaborn"]],
      ["Tools", ["Git", "GitHub", "pytest", "AWS (fundamentals)"]],
    ],
  },
  {
    id: "khazri", label: "Khazri", small: "in progress", color: COLORS.live, r: 0.46,
    kicker: "data pipeline · in progress",
    title: "Khazri",
    body: ["Baku's weather and air quality change fast, and there's no easy way to see when it's actually good to train outside. Khazri collects weather and air-quality forecasts for training spots around Baku, stores them in a database and works out the best hours to train. A daily Telegram alert is coming next. Named after Baku's famous north wind."],
    tags: ["Python", "SQL", "ETL pipeline", "REST APIs", "Requests", "pandas", "Data cleaning", "Data modeling", "Scheduling", "Telegram Bot API", "Git"],
    updated: "Dec 2026",
    links: [["View on GitHub", GITHUB + "/khazri"]],
  },
  {
    id: "ishchi", label: "Ishchi", small: "in progress", color: COLORS.live, r: 0.42,
    kicker: "web scraping · in progress",
    title: "Ishchi",
    body: ["Job vacancies in Azerbaijan are spread across many sites, and some only appear on one of them. Ishchi (Azerbaijani for \"worker\") collects them into one place, starting with jobs.glorri.az. I'm rebuilding it from scratch with regular commits, and anyone can run it on Windows."],
    tags: ["Python", "Web scraping", "Requests", "BeautifulSoup", "HTML parsing", "Data cleaning", "Deduplication", "ETL", "Git", "GitHub", "Open source (MIT)"],
    updated: "Dec 2026",
    links: [["View on GitHub", GITHUB + "/ishchi"]],
  },
  {
    id: "idmanchi", label: "Idmanchi", small: "early stage", color: COLORS.live, r: 0.4,
    kicker: "platform · early stage",
    title: "Idmanchi",
    body: ["Want to start swimming, boxing or football but don't know where? Idmanchi will list sports training places across Baku and Absheron, grouped by sport, so you can find the one closest to you."],
    tagsLabel: "Planned",
    tags: ["Python", "Data collection", "Web scraping", "SQL", "Geolocation", "Maps"],
    updated: "Dec 2026",
  },
  {
    id: "avtosh", label: "Avtosh", small: "side project", color: COLORS.side, r: 0.38,
    kicker: "side project · game",
    title: "Avtosh",
    body: ["A small retro pixel racing game inspired by an old Nokia phone game. Keyboard-controlled and written in Python. I'm building it for fun and to sharpen my core programming skills."],
    tags: ["Python", "pygame", "Object-oriented programming", "Game loop", "Keyboard input", "Collision detection", "Pixel art", "Git"],
    links: [["View on GitHub", GITHUB + "/avtosh"]],
  },
  {
    id: "churn", label: "Customer Churn", small: "completed", color: COLORS.done, r: 0.42,
    kicker: "machine learning · classification",
    title: "Customer Churn",
    body: ["Companies often lose customers without seeing it coming, and keeping a customer is cheaper than finding a new one. This model predicts which customers are likely to leave, so a business can act before they go."],
    tags: ["Python", "pandas", "NumPy", "scikit-learn", "Exploratory data analysis", "Feature engineering", "Encoding & scaling", "Classification", "ROC-AUC", "Matplotlib", "Seaborn"],
    links: [["View on GitHub", GITHUB + "/customer-churn"]],
  },
  {
    id: "baku", label: "Baku Apartments", small: "pilot", color: COLORS.done, r: 0.42,
    kicker: "machine learning · regression",
    title: "Baku Apartments",
    body: ["Apartment prices in Baku vary a lot, and it's hard to tell whether a listing is priced fairly. This project collects apartment listings and predicts a fair price from area, rooms, floor and location. Tested on a pilot sample so far."],
    tags: ["Python", "Web scraping", "pandas", "NumPy", "Data cleaning", "Exploratory data analysis", "Feature engineering", "scikit-learn", "Regression", "Model evaluation"],
    links: [["View on GitHub", GITHUB + "/baku-house-prices"]],
  },
  {
    id: "contact", label: "Contact", small: "output", color: COLORS.contact, r: 0.55, pos: [5.4, 0, 0],
    kicker: "output · get in touch",
    title: "Let's talk",
    body: ["I'm looking for a junior data engineering role in Baku. The quickest way to reach me is on LinkedIn, and all my code is on GitHub."],
    links: [["LinkedIn", LINKEDIN], ["GitHub", GITHUB]],
    cv: true,
  },
];

// Projects fan out in a ring between Skills and Contact
const RING = ["khazri", "ishchi", "idmanchi", "baku", "churn", "avtosh"];
const PROJECTS = ["khazri", "ishchi", "idmanchi", "avtosh", "churn", "baku"];
// Each project sits at a slightly different stage (x) so labels never stack up
const STAGE = [0.8, 0.4, 1.6, 2.0, 1.2, 0.0];
RING.forEach((id, i) => {
  const a = (i / RING.length) * Math.PI * 2 + (300 * Math.PI) / 180;  // offset so no two overlap at the start
  NODES.find((n) => n.id === id).pos = [STAGE[i], Math.sin(a) * 3.5, Math.cos(a) * 3.5];
});

const EDGES = [
  ["me", "journey"], ["journey", "skills"], ["me", "skills"],
  ...PROJECTS.map((p) => ["skills", p]),
  ...PROJECTS.map((p) => [p, "contact"]),
];

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
