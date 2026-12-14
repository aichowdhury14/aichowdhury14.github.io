/**
 * ============================================================
 *  PORTFOLIO CONTENT — edit this file to update your site.
 *  No HTML/CSS knowledge needed. Save, commit, push — done.
 *  Every array below renders automatically in main.js.
 * ============================================================
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Atiqul Islam Chowdhury",
    initials: "AIC",
    title: "AI & ML Engineer · Senior Data Scientist",
    motto: "From data to decisions.",
    tagline:
      "I build end-to-end machine learning systems — from raw data pipelines to production models — for banking, fintech, and research.",
    location: "Dhaka, Bangladesh",
    email: "a.i.shovan10@gmail.com",
    phone: "+8801766999954",
    photo: "assets/img/profile-cutout.webp",
    photoSmall: "assets/img/profile-cutout-480.webp",
    focusAreas: [
      { name: "Artificial Intelligence", detail: "Generative AI, LLMs, deep learning and computer vision" },
      { name: "Data Analytics", detail: "Dashboards, BI and data storytelling that drive decisions" },
      { name: "Predictive Modeling", detail: "Fraud, credit risk, churn and demand forecasting in production" },
    ],
    social: {
      linkedin: "https://www.linkedin.com/in/atiqulislamchowdhury/",
      github: "https://github.com/aichowdhury14",
      site: "https://sites.google.com/view/atiqulislamchowdhury",
      scholar: "https://scholar.google.com/citations?user=Q-crQH4AAAAJ&hl=en",
      researchgate: "https://www.researchgate.net/profile/Atiqul-Islam-Chowdhury/research",
      youtube: "https://www.youtube.com/@Inferloop-ai",
    },
    researchInterests: ["Machine Learning", "Deep Learning", "Image Processing", "Data Mining", "Internet of Things (IoT)"],
  },

  about: [
    "I turn raw, messy data into machine learning systems that make real decisions — in production, at scale, under regulatory scrutiny. That's the work I've built my career around.",
    "Over 6+ years in the data and AI industry and 8+ years in research, I've taken models from notebook to production across banking, fintech, and applied science: fraud detection that runs in near real-time, AML monitoring that flags what humans miss, credit risk and churn models banks can rely on, and forecasting that changes how businesses plan.",
    "Today that means architecting predictive AI at BRAC Bank PLC — end-to-end, from data pipelines to deployed models. I've partially completed my M.Sc. in Computer Science and Engineering (Data Science) at United International University — major courses done, thesis pending — and completed an Advanced Certificate for Management Professionals (ACMP) from the Institute of Business Administration, University of Dhaka. Alongside that, I've co-authored 22 publications across journals, conferences, and book chapters in machine learning, deep learning, and computer vision.",
    "Beyond delivery, I teach data analytics, judge data science competitions, and mentor the next wave of analysts on responsible AI.",
  ],

  experience: [
    {
      company: "BRAC Bank PLC",
      logoMark: "assets/img/logos/brac-bank-mark.webp",
      role: "Associate Manager, R&D (Predictive AI)",
      location: "Dhaka, Bangladesh",
      start: "Apr 2025",
      end: "Present",
      points: [
        "Architect and deploy end-to-end ML pipelines — from data ingestion and feature engineering to model training, evaluation, and on-premise production deployment on Windows Server infrastructure.",
        "Develop and maintain secure, scalable AI/ML solutions in adherence with data privacy regulations (GDPR-equivalent standards) and internal compliance frameworks.",
        "Designed customer segmentation and personalization models using clustering and RFM algorithms, improving targeting precision for banking products.",
        "Fine-tune predictive models for credit risk scoring, churn prediction, and revenue forecasting under strict banking regulatory compliance.",
        "Engineered end-to-end data pipelines and optimized database procedures for production-grade data reliability feeding ML and reporting.",
        "Built an ATM cash-loading optimization model forecasting cash demand across branches, reducing idle cash and cash-out incidents.",
        "Built an occupation-based transaction portfolio monitoring model for AML compliance, flagging anomalous customer behavior.",
        "Designed and deployed a near real-time fraud detection model for bKash transactions, reducing false positives.",
        "Build interactive executive dashboards in Power BI integrating ML-driven KPIs for strategic decision-making.",
        "Mentor junior analysts on ML best practices, model explainability, and responsible AI.",
      ],
    },
    {
      company: "Next Ventures",
      logoMark: "assets/img/logos/next-ventures-mark.webp",
      role: "Senior Data Analyst",
      location: "Dhaka, Bangladesh",
      start: "Feb 2024",
      end: "Apr 2025",
      points: [
        "Conducted in-depth EDA and statistical modeling to surface actionable business insights that directly influenced product roadmap decisions.",
        "Built and deployed ML models (regression, time-series forecasting with Prophet/ARIMA) for revenue prediction, improving forecast accuracy.",
        "Designed and maintained interactive dashboards in Metabase and Looker Studio for real-time KPI monitoring.",
        "Architected database replication pipelines for MySQL and PostgreSQL using AWS DMS, ensuring high availability and zero-downtime migrations.",
        "Created comprehensive Data Flow Diagrams (DFDs) and technical documentation for engineering/business stakeholders.",
      ],
    },
    {
      company: "FinSource Limited",
      logoMark: "assets/img/logos/finsource-mark.webp",
      role: "Team Lead (Data)",
      location: "Dhaka, Bangladesh",
      start: "Jun 2023",
      end: "Jan 2024",
      points: [
        "Managed the Data team's day-to-day operations and deliverables.",
        "Maintained accurate participant records for 401(k) plans.",
        "Developed and optimized complex database objects — stored procedures, functions, triggers, views — for scalable application development.",
        "Partnered cross-functionally to resolve data challenges and support decision-making.",
        "Generated compliance reports for plan sponsors and participants and monitored plan performance.",
      ],
    },
    {
      company: "FinSource Limited",
      logoMark: "assets/img/logos/finsource-mark.webp",
      role: "Data Analyst",
      location: "Dhaka, Bangladesh",
      start: "Aug 2021",
      end: "May 2023",
      points: [
        "Worked on US Retirement Plan Services.",
        "Developed Crystal Reports/APIs for data migration, scrubbing, and file mapping across stakeholder systems.",
        "Produced operational reports covering essential business metrics for executive decision-making.",
        "Wrote scripts to enhance company application functionality and performance.",
        "Provided Salesforce admin support and cross-department reporting.",
      ],
    },
    {
      company: "SureCash · TallyKhata",
      logoMark: "assets/img/logos/tallykhata-mark.webp",
      role: "Associate Data Analyst",
      location: "Dhaka, Bangladesh",
      start: "Dec 2020",
      end: "Jul 2021",
      points: [
        "Designed SQL/PL-SQL and automated Python scripts for data extraction, reporting, and stakeholder email generation.",
        "Created investor-facing dashboards in Google Data Studio (Looker Studio) for board meetings.",
        "Developed Python ETL scripts.",
        "Built ML classification models predicting user behavior categories for a fintech platform.",
      ],
    },
    {
      company: "Pioneer Alpha",
      logoMark: "assets/img/logos/pioneer-alpha-mark.webp",
      role: "Research & Data Analyst",
      location: "Dhaka, Bangladesh",
      start: "Dec 2019",
      end: "Dec 2020",
      points: [
        "Developed research projects through to publication.",
        "Collected, organized, and interpreted organizational data to inform decisions.",
        "Built Machine Learning and Neural Network models for research projects.",
      ],
    },
  ],

  projects: [
    {
      title: "PricePulse BD",
      tag: "Personal Project · Price Analytics",
      image: "assets/img/projects/pricepulse-bd.jpg",
      summary: "Daily price intelligence for Bangladesh's essentials: spike alerts, Ramadan and Eid effects, and calibrated 80% price ranges, refreshed every day in English and বাংলা.",
      metrics: [["105k", "price rows, 61 items"], ["6 / 6", "price shocks caught"], ["r 0.85–0.97", "match with WFP survey"]],
      description:
        "Daily price intelligence for Bangladesh's essentials, built on 105k scraped rows covering 61 commodities in Dhaka since 2020 (TCB) and validated against WFP's independent survey (r = 0.85–0.97). It detects price spikes (caught 6 of 6 documented shocks within 0–5 days), measures Ramadan and Eid effects with event studies, and publishes calibrated 80% price ranges from conformal ML after a rolling backtest of 39,652 forecasts. Bilingual site (English / বাংলা), refreshed every day by a GitHub Action.",
      stack: ["Python", "pandas", "statsmodels", "scikit-learn", "GitHub Actions"],
      link: "https://pricepulsebd.vercel.app/",
      linkLabel: "Visit the live site",
      featured: true,
    },
    {
      title: "BD Salary Compass",
      tag: "Personal Project · Salary Analytics",
      image: "assets/img/projects/bd-salary-compass.jpg",
      summary: "Free, private salary tools for Bangladesh: fair-pay checks at named employers, take-home pay and tax under the Finance Act 2026, and job-offer comparison.",
      metrics: [["82", "published salaries modelled"], ["2026", "tax rules built in"], ["0", "data stored, runs in browser"]],
      description:
        "Free, private salary tools for Bangladesh: check whether you're paid fairly at named employers (Unilever, City Bank, Grameenphone, bKash and more), work out take-home pay and income tax under the Finance Act 2026, compare job offers, check a job post, and look up the 2026 government pay scale. Estimates come from a weighted ridge-regression model fitted to 82 published salary figures, and everything runs in the browser — nothing you enter is stored.",
      stack: ["Next.js", "TypeScript", "Python", "Ridge Regression", "Recharts"],
      link: "https://bd-salary-compass.vercel.app/",
      linkLabel: "Visit the live site",
      featured: true,
    },
    {
      title: "BD Invest Hub",
      tag: "Personal Project · FinTech",
      image: "assets/img/projects/bd-invest-hub.jpg",
      summary: "Rate comparison and investment calculator for Bangladeshi savers, with tax-aware maturity projections across FDR, DPS, Sanchayapatra and Treasury instruments.",
      metrics: [["55+", "products tracked"], ["25", "institutions"], ["PWA", "installable app"]],
      description:
        "A live rate-comparison and investment calculator for Bangladeshi savers — tracks 55+ products across 25 institutions (FDR, DPS, Sanchayapatra, Treasury instruments) with tax-aware maturity projections and smart recommendations. Backed by a scheduled scraper pipeline feeding the same database as a manual-entry admin panel, shipped as an installable PWA.",
      stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "GitHub Actions"],
      link: "https://bd-invest-hub.vercel.app/",
      linkLabel: "Visit the live site",
      featured: true,
    },
    {
      title: "Data Lab · ডেটা ল্যাব",
      tag: "Personal Project · EdTech",
      image: "assets/img/projects/data-lab.jpg",
      summary: "A free, bilingual playground for learning data and AI by doing, with live in-browser SQL, ML and LLM labs. Nothing to install, no sign-up.",
      metrics: [["18", "SQL lessons"], ["8", "interactive ML models"], ["8", "AI / LLM labs"]],
      description:
        "A free, bilingual (English & বাংলা) playground for learning data and AI by doing — 18 SQL lessons on a live in-browser SQLite console, a step-by-step data-cleaning pipeline, 8 interactive ML models including RFM segmentation, and 8 AI/LLM labs that open up tokens, attention, RAG and agents. Built on 8 Bangladesh-flavored practice datasets; nothing to install, no sign-up.",
      stack: ["React", "Vite", "SQLite", "SVG Charts", "Vercel"],
      link: "https://data-lab-ai.vercel.app/",
      linkLabel: "Visit the live site",
      featured: true,
    },
    {
      title: "HoloCall",
      tag: "AI Engineering · Computer Vision",
      image: "assets/img/projects/holo-call.jpg",
      summary: "Hologram video calls and real-size product viewing from any phone: on-device AI cuts the person out of the video and stands them in your room, over your camera or life-size on your floor.",
      metrics: [["6", "use-case modes"], ["12", "viewers per broadcast"], ["0", "installs, runs in browser"]],
      description:
        "Hologram video calls and real-size product viewing from any phone. MediaPipe person segmentation runs on the device, three.js places the cut-out in a virtual room, over the camera or on the real floor with WebXR, and WebRTC connects the call. Modes for calls, shopping in a Bangladeshi room, live selling, classes and stage talks.",
      stack: ["JavaScript", "MediaPipe", "three.js", "WebRTC", "WebXR"],
      link: "https://holo-call.vercel.app/",
      linkLabel: "Visit the live site",
      featured: true,
    },
    {
      title: "LLM Eval Pipeline",
      tag: "AI Engineering · LLM Evaluation",
      image: "assets/img/projects/llm-eval-pipeline.svg",
      description:
        "Regression testing for a question-answering bot: runs a frozen SQuAD question set through a local RAG bot, logs every answer and retrieved passage to DuckDB, and scores exact match, F1 and retrieval hit rate. A planted retrieval fault dropped F1 from 0.71 to 0.05 and was flagged automatically.",
      stack: ["Python", "DuckDB", "Ollama", "Streamlit", "GitHub Actions"],
      link: "https://github.com/aichowdhury14/llm-eval-pipeline",
      linkLabel: "View on GitHub",
    },
    {
      title: "SLM Lab: Offline Tax Bot",
      tag: "AI Engineering · Small Language Models",
      image: "assets/img/projects/slm-lab.svg",
      description:
        "A Bangladesh salary-tax assistant on a 1.7B small language model that runs fully offline on a CPU, in English and Bangla. The model only reads the question; code validates its JSON, computes the tax and writes the verdict, and bge-m3 retrieval grounds the explanation in the rules.",
      stack: ["Python", "Ollama", "Qwen3", "bge-m3 RAG", "FastAPI"],
      link: "https://github.com/aichowdhury14/slm-lab",
      linkLabel: "View on GitHub",
    },
    {
      title: "Bangla Mini-GPT",
      tag: "AI Engineering · LLM from Scratch",
      image: "assets/img/projects/bangla-mini-gpt.svg",
      description:
        "A Bangla language model built from scratch: a 16k-piece SentencePiece tokenizer and a Llama-style transformer (RoPE, RMSNorm, SwiGLU) up to 49M parameters, trained on Bangla Wikipedia and exported to GGUF to run in Ollama. A test proves exact output parity with Hugging Face's Llama.",
      stack: ["PyTorch", "SentencePiece", "Transformers", "GGUF", "Ollama"],
      link: "https://github.com/aichowdhury14/bangla-mini-gpt",
      linkLabel: "View on GitHub",
    },
    {
      title: "Bangladesh MFS Market Analysis",
      tag: "Personal Project · FinTech Analytics",
      image: "assets/img/projects/mfs-analysis.svg",
      description:
        "Time-series forecasting, anomaly detection, and market share estimation across Bangladesh's mobile financial services (bKash, Nagad, Rocket), with a Streamlit dashboard for exploring trends interactively.",
      stack: ["Python", "Streamlit", "Pandas", "Statsmodels", "Scikit-learn"],
      link: "https://github.com/aichowdhury14/mfs-analysis",
      linkLabel: "View on GitHub",
    },
    {
      title: "Fake Medicine Identifier",
      tag: "Personal Project · Healthcare AI",
      image: "assets/img/projects/fake-medicine-identifier.svg",
      description:
        "Photo-based medicine authenticity checker for Bangladesh — uses Gemini Vision OCR to cross-check packaging against the MedEx drug directory and validate expiry dates, flagging likely counterfeits.",
      stack: ["Python", "FastAPI", "Gemini Vision", "OCR"],
      link: "https://github.com/aichowdhury14/fake-medicine-identifier",
      linkLabel: "View on GitHub",
    },
    {
      title: "Dhaka Traffic Optimizer",
      tag: "Personal Project · Urban Analytics",
      image: "assets/img/projects/dhaka-traffic-optimizer.svg",
      description:
        "Traffic and transit optimization for Dhaka using real OpenStreetMap road networks and XGBoost-based congestion forecasting, presented through a Next.js dashboard with interactive maps.",
      stack: ["Next.js", "XGBoost", "OpenStreetMap", "Python"],
      link: "https://github.com/aichowdhury14/dhaka-traffic-optimizer",
      linkLabel: "View on GitHub",
    },
    {
      title: "CV–JD Matcher",
      tag: "Personal Project · NLP Tool",
      image: "assets/img/projects/cv-jd-matcher.svg",
      description:
        "Fully client-side CV-to-job-description matcher combining TF-IDF similarity with a skill taxonomy — no backend, runs entirely in the browser, deployable to Hugging Face Spaces.",
      stack: ["JavaScript", "TF-IDF", "NLP"],
      link: "https://github.com/aichowdhury14/cv-jd-matcher",
      linkLabel: "View on GitHub",
    },
    {
      title: "Real-Time Fraud Detection — bKash Transactions",
      tag: "Banking · Fraud & Risk",
      image: "assets/img/projects/fraud-detection.svg",
      description:
        "Behavioral and transactional feature engineering to identify suspicious mobile-financial-services activity in near real-time while reducing false positives.",
      stack: ["Python", "Scikit-learn", "SQL", "Production ML"],
    },
    {
      title: "ATM Cash-Loading Optimization",
      tag: "Banking · Forecasting",
      image: "assets/img/projects/atm-cash-optimization.svg",
      description:
        "Forecasting model for branch-level cash demand that reduced idle cash and cash-out incidents while improving provisioning efficiency.",
      stack: ["Time-Series", "Prophet", "SQL", "Power BI"],
    },
    {
      title: "AML Transaction Monitoring by Occupation Profile",
      tag: "Banking · Compliance",
      image: "assets/img/projects/aml-monitoring.svg",
      description:
        "Behavioral monitoring model that profiles customer transactions against declared occupation to flag anomalous patterns for AML investigation.",
      stack: ["Python", "Feature Engineering", "SQL"],
    },
    {
      title: "Customer Segmentation & Personalization",
      tag: "Banking · Marketing Analytics",
      image: "assets/img/projects/customer-segmentation.svg",
      description:
        "Clustering and RFM-based segmentation to improve targeting precision for banking product campaigns.",
      stack: ["K-Means", "RFM", "Scikit-learn"],
    },
    {
      title: "Revenue Forecasting (Prophet / ARIMA)",
      tag: "Product Analytics",
      image: "assets/img/projects/revenue-forecasting.svg",
      description:
        "Time-series forecasting models for revenue prediction, improving accuracy of product and business planning.",
      stack: ["Prophet", "ARIMA", "Python", "Looker Studio"],
    },
    {
      title: "Lung Cancer Early Detection Framework (IoT + DSS)",
      tag: "Published Research",
      image: "assets/img/projects/lung-cancer-detection.svg",
      description:
        "A decision-support framework combining IoT signals with ML for early-stage lung cancer detection, published at IEEE 3ICT 2023.",
      stack: ["Machine Learning", "IoT", "Research"],
      link: "https://ieeexplore.ieee.org/document/10391757",
    },
    {
      title: "Credit Risk Scoring & Churn Prediction",
      tag: "Banking · Risk Modeling",
      image: "assets/img/projects/credit-risk-churn.svg",
      description:
        "Predictive models for credit risk scoring and customer churn, tuned to hold up under strict banking regulatory compliance requirements.",
      stack: ["Python", "Logistic Regression", "XGBoost", "SQL"],
    },
    {
      title: "Zero-Downtime Database Migration (AWS DMS)",
      tag: "Data Engineering",
      image: "assets/img/projects/db-migration.svg",
      description:
        "Architected MySQL and PostgreSQL replication pipelines with AWS Database Migration Service, achieving high availability with zero downtime during cutover.",
      stack: ["AWS DMS", "MySQL", "PostgreSQL"],
    },
    {
      title: "Executive KPI Dashboards",
      tag: "Banking · BI",
      image: "assets/img/projects/executive-dashboards.svg",
      description:
        "Interactive, ML-integrated executive dashboards in Power BI that support strategic decision-making across departments at BRAC Bank.",
      stack: ["Power BI", "DAX", "SQL"],
    },
  ],

  skills: [
    { category: "Programming & Web", items: ["Python", "R", "SQL / PL-SQL", "Java", "C", "HTML", "CSS", "JavaScript"] },
    {
      category: "Machine Learning",
      items: [
        "XGBoost",
        "LightGBM",
        "Random Forest",
        "SVM",
        "KNN",
        "Logistic & Linear Regression",
        "K-Means",
        "Scikit-learn",
        "RFM Analysis",
        "Model Explainability (SHAP/LIME)",
      ],
    },
    {
      category: "Deep Learning & AI",
      items: [
        "TensorFlow",
        "Keras",
        "CNNs",
        "RNNs / LSTMs",
        "Transfer Learning",
        "NLP",
        "Computer Vision",
        "Generative AI / LLMs",
      ],
    },
    {
      category: "Data Science",
      items: [
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "Plotly",
        "SciPy",
        "OpenCV",
        "Prophet",
        "ARIMA",
        "Feature Engineering",
      ],
    },
    {
      category: "Databases & Migration",
      items: ["Oracle", "PostgreSQL", "MySQL", "PL/SQL", "T-SQL", "Stored Procedures", "Query Optimization", "Database Design", "ETL", "AWS Database Migration Service", "DBConvert"],
    },
    {
      category: "Visualization & Reporting",
      items: ["Power BI", "Tableau", "Looker Studio", "Metabase", "Superset", "DAX", "Dashboard Design", "Data Storytelling", "Crystal Reports", "Advanced Excel", "Report Automation", "MS Office"],
    },
    { category: "MLOps & Tools", items: ["Git", "Model Deployment", "CI/CD Pipelines", "Azure DevOps", "ClickUp", "Notion"] },
  ],

  education: [
    {
      school: "United International University",
      degree: "M.Sc. in Computer Science and Engineering — Data Science",
      date: "2020 – 2022",
      detail: "MSCSE Scholarship, Fall 2020 Trimester · Coursework complete, thesis pending",
    },
    {
      school: "Ahsanullah University of Science and Technology",
      degree: "B.Sc. in Computer Science and Engineering",
      date: "Jun 2015 – Jul 2019",
      detail: "Thesis: A Study on Image Processing to Facilitate Business System by Multiple Barcode Detection",
    },
    {
      school: "Institute of Business Administration, University of Dhaka",
      degree: "Advanced Certificate for Management Professionals (ACMP) 4.0",
      date: "Jul 2025 – Sep 2025",
      detail: "",
    },
  ],

  // "link" points to a locally-hosted PDF where we have the actual certificate on file
  // (assets/certificates/) — guaranteed to work, no dependency on third-party verify pages.
  certifications: [
    {
      title: "Oracle Agentic AI Certified Foundations Associate",
      issuer: "Oracle University",
      date: "Oct 2026",
      link: "assets/certificates/oracle-agentic-ai-foundations-associate.pdf",
    },
    {
      title: "Google Advanced Data Analytics (Specialization)",
      issuer: "Coursera / Google",
      date: "Apr 2026",
      link: "assets/certificates/google-advanced-data-analytics-specialization.pdf",
    },
    {
      title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
      issuer: "Oracle University",
      date: "Oct 2025",
      link: "assets/certificates/oracle-oci-genai-professional.pdf",
    },
    {
      title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle University",
      date: "Aug 2025",
      link: "assets/certificates/oracle-ai-foundations-associate.pdf",
    },
    {
      title: "Applied Machine Learning: Algorithms",
      issuer: "LinkedIn Learning",
      date: "Dec 2024",
      link: "assets/certificates/linkedin-applied-ml-algorithms.pdf",
    },
    {
      title: "SQL (Advanced) Certificate",
      issuer: "HackerRank",
      date: "Aug 2022",
      link: "https://www.hackerrank.com/certificates/3aa2e454b635",
    },
    {
      title: "Google Data Analytics (Specialization)",
      issuer: "Coursera / Google",
      date: "Mar 2022",
      link: "assets/certificates/google-data-analytics-specialization.pdf",
    },
    {
      title: "Database Design",
      issuer: "DataCamp",
      date: "Apr 2021",
      link: "assets/certificates/datacamp-database-design.pdf",
    },
    {
      title: "SQL (Intermediate) Certificate",
      issuer: "HackerRank",
      date: "Apr 2021",
      link: "https://www.hackerrank.com/certificates/7d5d74f387f5",
    },
    {
      title: "Machine Learning and AI Foundations: Predictive Modeling Strategy at Scale",
      issuer: "LinkedIn Learning",
      date: "Apr 2020",
      link: "assets/certificates/linkedin-ml-ai-foundations-predictive-modeling.pdf",
    },
    {
      title: "Machine Learning for Everyone",
      issuer: "DataCamp",
      date: "Mar 2020",
      link: "assets/certificates/datacamp-ml-for-everyone.pdf",
    },
    {
      title: "Understanding Machine Learning",
      issuer: "DataCamp",
      date: "Mar 2020",
      link: "https://shorturl.at/HOtUt",
    },
    {
      title: "Machine Learning with Tree-Based Models in Python",
      issuer: "DataCamp",
      date: "Feb 2020",
      link: "assets/certificates/datacamp-ml-tree-based-models.pdf",
    },
  ],

  // 22 publications total, grouped by type — sourced from Google Scholar / sites.google.com/view/atiqulislamchowdhury/publications
  publications: [
    {
      category: "Journal Articles",
      items: [
        {
          title: "A Survey on Dimensionality Reduction Techniques for Time-series Data",
          venue: "IEEE Access",
          date: "Apr 2023",
          link: "https://ieeexplore.ieee.org/document/10107391",
        },
        {
          title: "An Approach to Facilitate Business System by Multiple Barcode Detection using Faster RCNN",
          venue: "International Journal of Applied Information Systems (IJAIS), Vol. 12, No. 26",
          date: "Dec 2019",
          link: "https://www.ijais.org/archives/volume12/number26/1073-2019451835",
        },
        {
          title: "A Study on Multiple Barcode Detection from an Image in Business System",
          venue: "International Journal of Computer Applications (IJCA), Vol. 181, No. 37",
          date: "Jan 2019",
          link: "https://www.ijcaonline.org/archives/volume181/number37/30275-2019918340",
        },
        {
          title: "A Brief Review on Different Driver's Drowsiness Detection Techniques",
          venue: "International Journal of Image, Graphics and Signal Processing (IJIGSP), Vol. 12, No. 3",
          date: "Jun 2020",
          link: "https://www.mecs-press.org/ijigsp/ijigsp-v12-n3/v12n3-5.html",
        },
        {
          title: "A Study to Evaluate Different Classifiers on the Basis of Performance of the Prediction for Major Common Diseases",
          venue: "International Journal of Science and Research (IJSR), Vol. 8, No. 7",
          date: "Jul 2019",
          link: "https://www.ijsr.net/search_index_results_paperid.php?id=ART20199345",
        },
      ],
    },
    {
      category: "Conference Papers",
      items: [
        {
          title: "A Framework for Lung Cancer Detection at Early Stages with IoT and Decision Support System",
          venue: "IEEE 3ICT — Bahrain",
          date: "Nov 2023",
          link: "https://ieeexplore.ieee.org/document/10391757",
        },
        {
          title: "An Automated System in ATM Booth Using Face Encoding and Emotion Recognition Process",
          venue: "ACM IPMV — Thailand",
          date: "Aug 2020",
          link: "https://dl.acm.org/doi/10.1145/3421558.3421567",
        },
        {
          title: "hActNET: An Improved Neural Network based Method in Recognizing Human Activities",
          venue: "IEEE — Multidisciplinary Studies & Innovative Technologies — Turkey",
          date: "Oct 2020",
          link: "https://ieeexplore.ieee.org/document/9254992",
        },
        {
          title: "An Automated Approach for the Recognition of Bengali License Plates",
          venue: "IEEE ICECIT — Bangladesh",
          date: "Sep 2021",
          link: "https://ieeexplore.ieee.org/abstract/document/9641214",
        },
        {
          title: "A Deep Learning Based Approach for Real-time Driver Drowsiness Detection",
          venue: "IEEE ICEEICT — Bangladesh",
          date: "Nov 2021",
          link: "https://ieeexplore.ieee.org/document/9667944",
        },
        {
          title: "An Optimization Approach to Improve Classification Performance in Cancer and Diabetes Prediction",
          venue: "IEEE ECCE — Bangladesh",
          date: "Feb 2019",
          link: "https://ieeexplore.ieee.org/document/8679413",
        },
        {
          title: "A Neural Network Based Approach for Recognition of Basic Emotions from Speech",
          venue: "IEEE TENSYMP — Bangladesh",
          date: "Jun 2020",
          link: "https://ieeexplore.ieee.org/document/9230641",
        },
        {
          title: "A Comparative Analysis of Different Approach for Basic Emotions Recognition from Speech",
          venue: "IEEE ICECIT — Bangladesh",
          date: "Sep 2021",
          link: "https://ieeexplore.ieee.org/abstract/document/9641208",
        },
        {
          title: "Internet of Things (IoT): Vulnerabilities, Security Concerns and Things to Consider",
          venue: "IEEE ICCCNT — India",
          date: "Jul 2020",
          link: "https://ieeexplore.ieee.org/document/9225283",
        },
        {
          title: "A Comparative Analysis on Bangla Handwritten Digit Recognition with Data Augmentation and Non-Augmentation Process",
          venue: "IEEE HORA — Turkey",
          date: "Jun 2020",
          link: "https://ieeexplore.ieee.org/document/9152905",
        },
        {
          title: "A Review on Diabetes Self-management Applications for Android Smartphones: Perspective of Developing Countries",
          venue: "IEEE HORA — Turkey",
          date: "Jun 2020",
          link: "https://ieeexplore.ieee.org/document/9152932",
        },
        {
          title: "An Investigation into the Level of Valence Offered by Different Pointing Devices Against Challenging Tasks",
          venue: "IEEE ICACSIS — Indonesia",
          date: "Oct 2020",
          link: "https://ieeexplore.ieee.org/document/9263179",
        },
      ],
    },
    {
      category: "Book Chapters",
      items: [
        {
          title: "An Exploration of Machine Learning and Deep Learning-Based Diabetes Prediction Techniques",
          venue: "Springer — Emerging Technologies in Data Mining and Information Security (AISC)",
          date: "Sep 2022",
          link: "https://link.springer.com/chapter/10.1007/978-981-19-4676-9_23",
        },
        {
          title: "Artistic Natural Images Generation Using Neural Style Transfer",
          venue: "Springer — Emerging Technologies in Data Mining and Information Security (AISC)",
          date: "2021",
          link: "https://link.springer.com/chapter/10.1007/978-981-15-9927-9_31",
        },
        {
          title: "Robo-friend: Can a Social Robot Empathize with Your Feelings Effectively?",
          venue: "Springer — Advanced Computing and Intelligent Engineering (AISC)",
          date: "2021",
          link: "https://link.springer.com/chapter/10.1007/978-981-33-4299-6_63",
        },
      ],
    },
    {
      category: "Abstracts & Short Papers",
      items: [
        {
          title: "Empowering Bangladesh with the Aid of Artificial Intelligence & Industry 4.0",
          venue: "Academia Letters",
          date: "Aug 2021",
          link: "https://www.academia.edu/50948115",
        },
        {
          title: "A Study to Test the Performance of Different Classifiers for Predicting Major Common Diseases",
          venue: "6th International Conference on Natural Science and Technology (ICNST) — Bangladesh",
          date: "Mar 2019",
          link: "https://scholar.google.com/citations?user=Q-crQH4AAAAJ&hl=en",
        },
      ],
    },
  ],

  // Visual badges/certificate images — drop matching files into assets/img/certificates/
  // Any entry whose image file isn't present yet is automatically hidden (no broken-image icons).
  certificateGallery: [
    { image: "assets/img/certificates/ml.jpg", label: "Machine Learning" },
    { image: "assets/img/certificates/android.jpg", label: "Android Development" },
    { image: "assets/img/certificates/hackerrank-python.png", label: "HackerRank — Python" },
    { image: "assets/img/certificates/sql-1-certificate.png", label: "SQL Certificate I" },
    { image: "assets/img/certificates/sql-2-certificate.png", label: "SQL Certificate II" },
    { image: "assets/img/certificates/cf-jquery.jpg", label: "jQuery" },
    { image: "assets/img/certificates/cf-python.jpg", label: "Python" },
    { image: "assets/img/certificates/cf-sql.jpg", label: "SQL" },
  ],

  academicProjects: [
    { title: "SAir AIR BD LTD — Official Website", image: "assets/img/projects/academic-website.svg", stack: ["HTML", "CSS", "JavaScript", "Python", "Django"] },
    { title: "Face Encoding with Emotion Recognition", image: "assets/img/projects/academic-face-encoding.svg", stack: ["Python", "Jupyter Notebook"] },
    { title: "BMI & CGPA Analysis Based on Personality", image: "assets/img/projects/academic-bmi-cgpa.svg", stack: ["Python", "Jupyter Notebook"] },
    { title: "Banking Management System", image: "assets/img/projects/academic-banking.svg", stack: ["Java", "NetBeans"] },
    { title: "String Recognizer (Android)", image: "assets/img/projects/academic-string-recognizer.svg", stack: ["Java", "Android Studio"] },
    { title: "Text to Speech (Android)", image: "assets/img/projects/academic-text-to-speech.svg", stack: ["Java", "Android Studio"] },
    { title: "Teacher-Student Collaboration System", image: "assets/img/projects/academic-teacher-student.svg", stack: ["C#", "ASP.NET"] },
    { title: "Hospital Management System", image: "assets/img/projects/academic-hospital.svg", stack: ["PL/SQL", "XAMPP"] },
    { title: "Restaurant Management System", image: "assets/img/projects/academic-restaurant.svg", stack: ["MySQL", "XAMPP"] },
  ],

  book: {
    title: "ডেটার রাজ্যে মেশিন লার্নিং এবং এআই",
    titleEn: "Machine Learning and AI in the Realm of Data",
    cover: "assets/img/book-cover.webp",
    description:
      "A Bengali-language beginner's guide to data science and machine learning, written for readers starting from zero prior knowledge.",
    rating: 5,
    ratingCount: 12,
    link: "https://www.rokomari.com/book/570822/datar-rajje-machine-learning-ebong-ai?hasEbook=on",
  },

  // YouTube channel, shown as a feature card in Talks & Teaching.
  // "videos" is a hand-picked list (not "latest"), so it never goes stale; swap entries freely.
  channel: {
    name: "InferLoop",
    handle: "@Inferloop-ai",
    url: "https://www.youtube.com/@Inferloop-ai",
    banner: "assets/img/youtube/inferloop-banner.webp",
    avatar: "assets/img/youtube/inferloop-avatar.webp",
    tagline: "How real AI systems work, animated.",
    description:
      "My YouTube channel of short, visual explainers on AI, machine learning, LLMs, RAG, AI agents, data engineering and MLOps. Complex systems taken apart one piece at a time, with a new video every week.",
    videos: [
      { id: "sGLRQKYeu9U", title: "AI vs Machine Learning vs Deep Learning — Explained Simply", duration: "6:11", thumb: "assets/img/youtube/ai-ml-dl.webp" },
      { id: "4tJkhZZfarQ", title: "Welcome to InferLoop: How Real AI Systems Work", duration: "0:55", thumb: "assets/img/youtube/welcome.webp" },
      { id: "EE8OLOa3Xto", title: "Why AI can't count the R's in \"strawberry\"", short: true, thumb: "assets/img/youtube/short-strawberry.webp" },
      { id: "GoydwW_nIFY", title: "How does AI actually work?", short: true, thumb: "assets/img/youtube/short-how-ai-works.webp" },
    ],
  },

  // Talks, teaching, press, and milestones. type: Teaching | Talk | Press | Judge | Milestone.
  // The one with featured: true gets the large card; the rest render newest-first in the grid.
  engagements: [
    {
      type: "Teaching",
      featured: true,
      title: "SQL Mentor — Data Analytics Career Bootcamp",
      org: "Human Development Network Bangladesh (HDNB)",
      date: "Jul 2024 – Present",
      image: "assets/img/hdnb-bootcamp-mentors.jpg",
      imageAlt:
        "HDNB Data Analytics Career Bootcamp mentors: Fatehin Siddique Chowdhury (Banglalink), Atiqul Islam Chowdhury (BRAC Bank) and S. M. Al Faruqui (Field Nation)",
      description:
        "Mentor on HDNB's live, mentor-led bootcamp that takes aspiring analysts from Excel through SQL to Python, taught by practitioners from Banglalink, BRAC Bank and Field Nation. I teach Module 2, SQL (classes 5–8): relational databases and core SQL, JOINs and multi-table analysis, subqueries, CTEs and window functions, and turning SQL into business KPIs.",
      stats: [
        ["12", "live classes"],
        ["3", "modules"],
        ["5,000+", "HDNB learners"],
      ],
      link: "https://hdnb.net/bootcamp/data-analytics",
      linkLabel: "View the bootcamp",
    },
    {
      type: "Milestone",
      title: "Completed ACMP 4.0",
      org: "Institute of Business Administration, University of Dhaka",
      date: "Dec 2025",
      description: "Finished the Advanced Certificate for Management Professionals, covering modern management theory and its practical application in organisations.",
      link: "https://www.linkedin.com/posts/atiqulislamchowdhury_acmp-iba-ugcPost-7401630745968218112-fhe9/",
      linkLabel: "See the post",
    },
    {
      type: "Milestone",
      title: "Oracle OCI 2025 Certified Generative AI Professional",
      org: "Oracle University",
      date: "Oct 2025",
      description: "Earned Oracle's professional-level certification in generative AI on Oracle Cloud Infrastructure.",
      link: "https://www.linkedin.com/posts/atiqulislamchowdhury_genai-oci-ugcPost-7381911443526311937-10aN/",
      linkLabel: "See the post",
    },
    {
      type: "Press",
      title: "From data to decisions: A beginner's guide to data visualisation",
      org: "The Daily Star",
      date: "Feb 2025",
      description: "Quoted as an expert on how visualisation turns complex data into faster decisions, and where beginners should start: SQL, small projects, and storytelling with data.",
      link: "https://www.thedailystar.net/tech-startup/news/data-decisions-beginners-guide-data-visualisation-3827306",
      linkLabel: "Read the article",
    },
    {
      type: "Judge",
      title: "Judge — 1st Data Innovators Challenge",
      org: "AI Expert Career · hosted at DIPTI, Dhaka",
      date: "Oct 2024",
      description: "One of three judges for Bangladesh's first data competition for students and freshers: 40 universities, 74 individual entrants and 40 teams over five days.",
      link: "https://www.linkedin.com/feed/update/urn:li:activity:7256306669725339648/",
      linkLabel: "See the post",
    },
    {
      type: "Talk",
      title: "Exploring Data Analytics: Basics & Career Opportunities",
      org: "UITS IT Club · Department of IT, UITS · AI Expert Career",
      date: "Oct 2024",
      description: "Seminar for university students on data analytics fundamentals, career pathways into the field, and lessons from working in industry.",
      link: "https://www.linkedin.com/posts/atiqulislamchowdhury_dataanalytics-careerguidance-uits-ugcPost-7249020115667591170-HZhP/",
      linkLabel: "See the post",
    },
    {
      type: "Talk",
      title: "Guest Speaker — Data Analysis Seminar",
      org: "Dhaka College Data Analytics Club (DCDAC)",
      date: "Sep 2024",
      description: "Invited guest speaker for club members starting out in data analysis.",
      link: "https://www.linkedin.com/posts/assalamualaikum-everyone-meet-our-guest-share-7237350698508554241-FzR1/",
      linkLabel: "See the post",
    },
  ],
};
