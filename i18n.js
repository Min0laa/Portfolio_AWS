// Unified Theme and Language Controller

const translations = {
  en: {
    "comp.title": "Skills",
    "comp.subtitle": "Technical stack — AI, evaluation, cloud, systems and robotics",
    "hl.bench": "skill_bench — evaluation suite for AI agents",
    "hl.bench.meta": "2026 // OVHcloud",
    "hl.bench.desc": "A Python tool that tests our AI agents automatically from their execution traces. It replaced a manual campaign of about 45 minutes per skill version and is covered by 1,400+ pytest tests. One “Do not use for” line in a skill description cut wrong loads on tricky cases from 42% to 18%, and to zero with the agent.",
    "comp.eval.h3": "LLM & Agent Evaluation",
    "comp.eval.p": "Measuring what a model or an agent really does, and giving the sample size with every number.",
    "comp.robot.h3": "Robotics & CAD",
    "comp.robot.p": "Self-taught, evenings and weekends, plus two CentraleSupélec projects.",
    "comp.role4.t": "AI for Robotics",
    "comp.role4.p": "Simulation (MuJoCo), learning and evaluation for robots.",
    "komo.title": "KOMO — Apple WWDR Build Challenge",
    "komo.meta": "2026 // 42 Paris · Live on the App Store",
    "komo.desc": "On-device AI energy companion for iPhone, built as a team. I owned the ML backend: trained a stress classifier (XGBoost) on WESAD wrist signals, then converted it to Core ML so it runs on the watch's heart rate and HRV, with a rule-based fallback. It drives the app's daily energy score. <a href=\"https://github.com/cduchinois/komo_apple_challenge_2026\" target=\"_blank\" style=\"text-decoration:underline; font-weight:600;\">GitHub</a> · <a href=\"https://apps.apple.com/fr/app/komo-your-energy-companion/id6786379713\" target=\"_blank\" style=\"text-decoration:underline; font-weight:600;\">App Store</a>.",
    "portpage.robot": "Robotics & Simulation",
    "robot.car.title": "Line-following robot — Adeept PiCar-B",
    "robot.car.meta": "2025 // CentraleSupélec project I contributed to",
    "robot.car.desc": "I wrote the Python control code for a 3-sensor line follower: PID steering, direction choice at junctions, reversing, lights and several speed modes. The robot passed the final demo.",
    "robot.spine.title": "CFR-PEEK spine implant FEA",
    "robot.spine.meta": "2026 // CentraleSupélec research project (LMPS / AP-HP)",
    "robot.spine.desc": "I modelled a simplified lumbar spine (5 vertebrae, 4 discs) and CFR-PEEK implants in Fusion, then set up the ANSYS static analyses myself: materials, bonded contacts, mesh, boundary conditions. I compared von Mises stress for a healthy spine against 1-, 2- and 3-level implant reconstructions.",
    "nav.index": "Index",
    "nav.background": "Background",
    "nav.skills": "Skills",
    "nav.portfolio": "Portfolio",
    "nav.cv": "CV",
    
    "status.available": "[ STATUS: AVAILABLE_FROM_1_MARCH_2027 ]",
    
    "footer.github": "GitHub",
    "footer.linkedin": "LinkedIn",
    
    // Index Page
    "index.hi": "Hi, I'm Sacha Morin.",
    "index.desc": "Final-year student at <strong>42 Paris</strong>. At <strong>OVHcloud</strong> I build the tools that test our AI agents and show what they really do, and I deploy internal AI services on Kubernetes. I won the Gemini 3 Paris hackathon and reached the top 7 worldwide at Mistral AI. In the evenings I work on robotics. From <strong>1 March 2027</strong>, in Paris, I'm looking for an end-of-studies internship or a first full-time role, on AI agents, evaluation or robotics.",
    "index.dl_cv": "[0] Download_CV.pdf",
    "index.view_port": "[1] View_Portfolio",
    "index.highlights": "Top Highlights",
    
    // Portfolio Data
    "port.ad_super": "1st Place — Gemini 3 Paris Hackathon",
    "port.ad_super.meta": "2026 // Google DeepMind",
    "port.ad_super.desc": "Ad-SuperSense: picks ad slots from YouTube retention peaks and scene cuts (OpenCV), then generates a native ad with Gemini image editing and Veo video. I built the backend. Won $50,000 in Gemini API credits + access to Google AIFF founders. <a href=\"https://www.linkedin.com/posts/42paris_42paris-42beyondthecode-activity-7441881588356833280-Qgoc?utm_source=share&utm_medium=member_ios&rcm=ACoAAEtjeTgB0-I0K8rfNmNIM151WpyCHImYY3g\" target=\"_blank\" style=\"text-decoration:underline; font-weight:600;\">Featured by 42 Paris</a> · <a href=\"https://github.com/Min0laa/Ad-SuperSense\" target=\"_blank\" style=\"text-decoration:underline; font-weight:600;\">GitHub</a>.",
    
    "port.mistral": "Top 7 Worldwide — Mistral AI Hackathon",
    "port.mistral.meta": "2026 // Mistral",
    "port.mistral.desc": "Vibe AR: Voice-controlled AR code assistant running directly inside a Meta Quest 3. Built with Mistral Large 3, Voxtral, and Three.js/WebXR. Finalist among 100+ global teams. My part: WebXR hand interactions (pinch and ray grab, pointing gesture, palm menu) and the 3D file explorer. <a href=\"https://github.com/ethux/Vibe-AR\" target=\"_blank\" style=\"text-decoration:underline; font-weight:600;\">GitHub</a>.",
    
    "port.mcp": "Mistral AI × MCP Hackathon",
    "port.mcp.meta": "2025 // MCP Protocol",
    "port.mcp.desc": "Quiz Game MCP: Real-time multiplayer quiz with LLM-generated questions. Implemented an MCP server allowing autonomous AI assistants to play the game securely via API constraints.",
    
    "index.stack": "Stack",
    "index.philosophy": "Core Philosophy & Interests",
    
    "phil.problem.title": "Hardcore Problem Solving",
    "phil.problem.desc": "I love racking my brain on complex algorithms and low-level system intricacies. No black boxes, just pure understanding of the mechanics underneath.",
    
    "phil.learning.title": "Continuous Learning",
    "phil.learning.desc": "My primary drive is learning new paradigms. Throw any new technology, whitepaper or language at me, and I will understand and build with it rapidly.",
    
    "phil.robot.title": "Robotics, Evenings and Weekends",
    "phil.robot.desc": "After a year of LLMs I wanted to touch the physical world. So I started small: Arduino in simulation, then real motors, then MuJoCo. I wrote the control code of a line-following robot, and modelled spinal implants for a finite-element study. What fascinates me is the gap between a model that reasons and a robot that actually moves. Closing it is what I want to do for the next ten years.",
    "phil.euro.title": "European Tech Sovereignty",
    "phil.euro.desc": "Deeply committed to the European AI ecosystem. I believe we have the talent to compete globally, and I want to be on the front lines building our sovereign infrastructure.",
    
    "comp.ai.h3": "AI & LLM — Core Expertise",
    "comp.ai.p": "Building end-to-end AI systems, pipelines and agents, and training small models when the problem needs one.",
    "comp.cloud.h3": "Cloud & DevOps",
    "comp.cloud.p": "Deploying, scaling, and running AI workloads in production: Kubernetes, Docker, Terraform, AWS.",
    "comp.sys.h3": "Low-Level Systems — 42 Base",
    "comp.sys.p": "Memory management, networking, and system calls.",
    "comp.web.h3": "Web & Full-Stack",
    "comp.soft.h3": "Soft Skills",
    "comp.soft1.t": "Leadership & Execution",
    "comp.soft1.p": "Managed an association of 2,000+ members. Built and united a team from scratch. Proven ability to execute and ship under 48h pressure during hackathons.",
    "comp.soft2.t": "Fast Learning & Problem Solving",
    "comp.soft2.p": "Trained in self-directed learning at 42. I learn a new technology by building something with it.",
    "comp.soft3.t": "International & Negotiation",
    "comp.soft3.p": "English B2, with 9 months in the US and the UK. Hackathons on 4 continents. Negotiated partnerships with Algorand, Solana and Ledger.",
    "comp.roles.h3": "Target Roles",
    "comp.role1.t": "LLM Engineering",
    "comp.role1.p": "Fine-tuning, advanced prompt engineering, model evaluation, and inference pipelines.",
    "comp.role2.t": "AI Agents & MCP",
    "comp.role2.p": "Multi-agent systems, orchestration, Model Context Protocol integration, agentic workflows.",
    "comp.role3.t": "RAG & Knowledge Bases",
    "comp.role3.p": "Retrieval-augmented generation, vector stores, semantic search systems.",

    // Parcours Page
    "parc.title": "Background",
    "parc.subtitle": "Education · Experience · Commitments",
    "parc.exp.h3": "Experience & Leadership",
    "parc.exp0.t": "AI Software Intern — OVHcloud",
    "parc.exp0.m": "Sep 2026 – Feb 2027 // Roubaix, France",
    "parc.exp0.p": "Internal AI tooling team, tools used by engineering teams across the company. I built skill_bench, a Python tool that tests our AI agents automatically. It replaced a manual campaign of about 45 minutes per skill version and is covered by 1,400+ pytest tests. I wrote the epic, validated by management, and I'm designing the next version as a shared service. I also built the internal AI tools portal, with a weekly changelog drafted by an LLM and reviewed by a human, and I deploy internal AI services on Kubernetes with Helm and Temporal. The part I like most is when an engineer tells me they use something I built every day.",
    "parc.exp1.t": "Co-President — 42Blockchain",
    "parc.exp1.m": "Jan 2024 – 2025 // Paris, France",
    "parc.exp1.p": "Revitalized an abandoned student association into the world's largest student blockchain union with 2,063 members across 30+ countries. Secured partnerships with Algorand, Solana, and Ledger. Organized events and dispatched students to international hackathons (Bangkok, Singapore, Brussels, Berlin).",
    "parc.exp2.t": "Human Resources Advisor",
    "parc.exp2.m": "2022 - 2024 // Pôle Emploi - France Travail",
    "parc.exp2.p": "Analyzed complex organizational logic and advised businesses on talent acquisition structuring.",
    "parc.exp3.t": "Hotel Receptionist",
    "parc.exp3.m": "Sept – Dec 2022 // London, UK",
    "parc.exp3.p": "Front desk in a 100% English-speaking environment, three months of full immersion.",
    "parc.cert.h3": "Certifications",
    "parc.cert3.t": "Alyra — Rust Programming",
    "parc.cert3.m": "Completed 2024",
    "parc.cert3.p": "Rust certification applied to low-level systems and blockchain (Ownership, borrowing, lifetimes, safe concurrency).",
    "parc.edu.h3": "Education",
    "parc.edu1.t": "42 Paris — Software Engineering",
    "parc.edu1.m": "Nov 2023 – Present // Paris, France",
    "parc.edu1.tag": "IT Architecture Expert, RNCP Level 7 (equiv. Master's), in progress",
    "parc.edu1.p": "Intensive peer-to-peer curriculum. System programming in C (memory, processes, sockets), OOP in C++, networking (TCP/IP, HTTP servers from scratch), multithreading, and advanced Linux/Docker administration.",
    "parc.edu2.t": "EF Education First — Language & Finance",
    "parc.edu2.m": "Jan – Jun 2023 // San Diego, CA",
    "parc.edu2.p": "English language diploma with supplementary modules in finance. 6 months of total immersion on an American campus.",
    "parc.edu3.t": "General Baccalaureate",
    "parc.edu3.m": "2022 // France",
    "parc.edu3.p": "Solid scientific foundation. Specialties in Physics, Chemistry, Biology, and Expert Mathematics.",
    "parc.lang.h3": "Languages",
    "parc.lang1": "French (Native)",
    "parc.lang2": "English (B2, 9 months in the US and UK)",

    "portpage.h1": "Portfolio",
    "portpage.h2": "Hackathons, internship work, school and side projects",
    "portpage.ai": "AI Hackathons & Challenges",
    "portpage.cloud": "Cloud & Infrastructure",
    "portpage.ovh": "AI Tooling @ OVHcloud",
    "ovh.pages.title": "Internal AI tools portal",
    "ovh.pages.meta": "2026 // OVHcloud \u00b7 MkDocs \u00b7 Python \u00b7 CDS",
    "ovh.pages.desc": "Built from scratch the internal portal that lists the company\u2019s AI tools: MkDocs Material, dark mode, search, per-tool tiles and a changelog tab. The changelog writes itself every week: a Python script pulls merged PRs from the Bitbucket API, an LLM drafts the summary through the OVHcloud AI Gateway, a bot opens the PR, a human reviews it, and the CI (CDS) deploys to Artifactory.",
    "ovh.bench.title": "skill_bench — evaluation suite for AI agent skills",
    "ovh.bench.meta": "2026 // OVHcloud \u00b7 AI agents \u00b7 Python \u00b7 LLM evals",
    "ovh.bench.desc": "Does an AI coding agent load the right skill for a request, and only when the request needs it? Checking that used to take a manual campaign of about 45 minutes per skill version. I ran the company's agent headless, parsed its JSONL traces to see which skill it loaded, and turned that into a Python tool, now covered by 1,400+ pytest tests. Test sets are drafted by an LLM, traps included, then filtered by deterministic checks and reviewed by a human. A direct model call gives the same verdict as the full agent on 94% of clear-cut cases (157/167), so most cases can run cheaper. One “Do not use for” line in a skill description cut wrong loads on traps from 42% to 18% by direct call (16 traps × 10 calls), and to zero with the agent (0/38). A prompt instruction did not stop a recurring generation error, so a deterministic check now flags it for a human to decide. Along the way I found the agent installing packages and downloading browsers without asking, and reported it to the security team. Compared with NVIDIA's SkillEvaluator on 25 skills, our traps exposed wrong loads in 35% of calls, theirs in 5%. I wrote the epic, validated by management.",
    "portpage.sys": "Low-Level Systems & Infrastructure",
    "portpage.web3": "Web3 Hackathons",

    "cloud.portfolio.title": "sachamorin.fr \u2014 Serverless AWS Deployment",
    "cloud.portfolio.meta": "2026 // AWS \u00b7 Terraform \u00b7 OVH",
    "cloud.portfolio.desc": "First deployment of this portfolio, fully serverless on AWS: S3 static hosting behind CloudFront CDN, Lambda visit counter, API Gateway, DynamoDB, all provisioned with Terraform IaC. Custom domain sachamorin.fr via OVH Cloud with ACM SSL and Route 53 DNS, AWS Budgets for FinOps monitoring. The site is now served by GitHub Pages; the Terraform code is on GitHub.",
    
    "sys.inc.title": "Inception",
    "sys.inc.meta": "System Administration / Docker",
    "sys.inc.desc": "Production Docker infrastructure from scratch. A WordPress setup served via Nginx with TLS, backed by MariaDB, and cached with Redis. Built entirely with custom Dockerfiles without raw images.",
    
    "sys.irc.title": "ft_irc",
    "sys.irc.meta": "C++ / Networking",
    "sys.irc.desc": "RFC-compliant IRC server in C++. Features non-blocking I/O with poll(), channel management, operator privileges, private messaging, and concurrent clients.",
    
    "sys.trans.title": "ft_transcendence",
    "sys.trans.meta": "Full-Stack Web",
    "sys.trans.desc": "Real-time multiplayer Pong application with WebSockets, OAuth2, matchmaking, user profiles, and a multi-service Docker architecture.",
    
    "sys.mini.title": "Minishell",
    "sys.mini.meta": "C / Unix Systems",
    "sys.mini.desc": "Unix shell written from scratch in C. Complete lexer/parser, pipes, redirections, variable expansion, signal handling, and nested quotes.",
    
    "web3.ape.title": "APE ID",
    "web3.ape.meta": "EthGlobal Bangkok 2024 // $20,000+ Prize",
    "web3.ape.desc": "Web3 passport linking ENS subdomains to NFC wristbands. Scanning the wristband proves on-chain identity and grants event access.",
    
    "web3.algo.title": "Algorand ASA Minter",
    "web3.algo.meta": "Blockspace Hackathon // 1st Place",
    "web3.algo.desc": "dApp to mint NFTs and tokens (ASAs) on the Algorand TestNet using a Svelte frontend and Flask backend."
  },
  
  fr: {
    "comp.title": "Compétences",
    "comp.subtitle": "Stack technique — IA, évaluation, cloud, systèmes et robotique",
    "hl.bench": "skill_bench — banc d'évaluation pour agents IA",
    "hl.bench.meta": "2026 // OVHcloud",
    "hl.bench.desc": "Un outil Python qui teste automatiquement nos agents IA à partir de leurs traces d'exécution. Il a remplacé une campagne manuelle d'environ 45 minutes par version de skill et est couvert par plus de 1 400 tests pytest. Une seule ligne « Do not use for » dans la description d'une skill a fait passer les mauvais chargements sur les cas piégeux de 42 % à 18 %, et à zéro avec l'agent.",
    "comp.eval.h3": "Évaluation de LLM et d'agents",
    "comp.eval.p": "Mesurer ce qu'un modèle ou un agent fait vraiment, et donner la taille de l'échantillon avec chaque chiffre.",
    "comp.robot.h3": "Robotique & CAO",
    "comp.robot.p": "En autodidacte, le soir et le week-end, plus deux projets CentraleSupélec.",
    "comp.role4.t": "IA pour la robotique",
    "comp.role4.p": "Simulation (MuJoCo), apprentissage et évaluation pour les robots.",
    "komo.title": "KOMO — Apple WWDR Build Challenge",
    "komo.meta": "2026 // 42 Paris · En ligne sur l'App Store",
    "komo.desc": "Compagnon d'énergie IA embarqué pour iPhone, construit en équipe. J'ai pris en charge le backend ML : entraînement d'un classifieur de stress (XGBoost) sur les signaux de poignet du jeu de données WESAD, puis conversion en Core ML pour qu'il tourne sur la fréquence cardiaque et la VFC de la montre, avec un repli à base de règles. Il calcule le score d'énergie quotidien de l'app. <a href=\"https://github.com/cduchinois/komo_apple_challenge_2026\" target=\"_blank\" style=\"text-decoration:underline; font-weight:600;\">GitHub</a> · <a href=\"https://apps.apple.com/fr/app/komo-your-energy-companion/id6786379713\" target=\"_blank\" style=\"text-decoration:underline; font-weight:600;\">App Store</a>.",
    "portpage.robot": "Robotique & simulation",
    "robot.car.title": "Robot suiveur de ligne — Adeept PiCar-B",
    "robot.car.meta": "2025 // Projet CentraleSupélec auquel j'ai contribué",
    "robot.car.desc": "J'ai écrit le code Python de contrôle d'un suiveur de ligne à 3 capteurs : direction en PID, choix de direction aux intersections, marche arrière, feux et plusieurs modes de vitesse. Le robot a réussi la démo finale.",
    "robot.spine.title": "Implant rachidien CFR-PEEK, analyse par éléments finis",
    "robot.spine.meta": "2026 // Projet de recherche CentraleSupélec (LMPS / AP-HP)",
    "robot.spine.desc": "J'ai modélisé un rachis lombaire simplifié (5 vertèbres, 4 disques) et des implants CFR-PEEK dans Fusion, puis paramétré moi-même les analyses statiques ANSYS : matériaux, contacts collés, maillage, conditions aux limites. J'ai comparé les contraintes de von Mises entre un rachis sain et des reconstructions sur 1, 2 et 3 niveaux.",
    "nav.index": "Accueil",
    "nav.background": "Parcours",
    "nav.skills": "Compétences",
    "nav.portfolio": "Portfolio",
    "nav.cv": "CV",
    
    "status.available": "[ STATUT : DISPONIBLE_1ER_MARS_2027 ]",
    
    "footer.github": "GitHub",
    "footer.linkedin": "LinkedIn",
    
    // Index Page
    "index.hi": "Salut, je suis Sacha Morin.",
    "index.desc": "Étudiant en dernière année à <strong>42 Paris</strong>. Chez <strong>OVHcloud</strong>, je construis les outils qui testent nos agents IA et montrent ce qu'ils font vraiment, et je déploie des services IA internes sur Kubernetes. J'ai gagné le hackathon Gemini 3 Paris et fini dans le top 7 mondial chez Mistral AI. Le soir, je fais de la robotique. À partir du <strong>1er mars 2027</strong>, à Paris, je cherche un stage de fin d'études ou un premier CDI, sur les agents IA, l'évaluation ou la robotique.",
    "index.dl_cv": "[0] Mon_CV.pdf",
    "index.view_port": "[1] Voir_Portfolio",
    "index.highlights": "Faits Marquants",
    
    // Portfolio Data
    "port.ad_super": "1ère Place — Hackathon Gemini 3 Paris",
    "port.ad_super.meta": "2026 // Google DeepMind",
    "port.ad_super.desc": "Ad-SuperSense : repère les emplacements de pub à partir des pics de rétention YouTube et des changements de plan (OpenCV), puis génère une pub intégrée avec Gemini (image) et Veo (vidéo). J'ai construit le backend. 50 000 $ de crédits API Gemini remportés + one-on-one avec les fondateurs Google AIFF. <a href=\"https://www.linkedin.com/posts/42paris_42paris-42beyondthecode-activity-7441881588356833280-Qgoc?utm_source=share&utm_medium=member_ios&rcm=ACoAAEtjeTgB0-I0K8rfNmNIM151WpyCHImYY3g\" target=\"_blank\" style=\"text-decoration:underline; font-weight:600;\">Mis en avant par 42 Paris</a> · <a href=\"https://github.com/Min0laa/Ad-SuperSense\" target=\"_blank\" style=\"text-decoration:underline; font-weight:600;\">GitHub</a>.",
    
    "port.mistral": "Top 7 Mondial — Hackathon Mistral AI",
    "port.mistral.meta": "2026 // Mistral",
    "port.mistral.desc": "Vibe AR : Assistant code AR contrôlé vocalement tournant dans le Meta Quest 3. Construit avec Mistral Large 3, Voxtral, et Three.js/WebXR. Finaliste mondial parmi +100 équipes. Ma part : les interactions à la main en WebXR (saisie par pincement et par rayon, geste de pointage, menu de paume) et l'explorateur de fichiers 3D. <a href=\"https://github.com/ethux/Vibe-AR\" target=\"_blank\" style=\"text-decoration:underline; font-weight:600;\">GitHub</a>.",
    
    "port.mcp": "Hackathon Mistral AI × MCP",
    "port.mcp.meta": "2025 // Protocol MCP",
    "port.mcp.desc": "Quiz Game MCP : Jeu de quiz multijoueur temps réel avec questions générées à la volée. Serveur MCP permettant à des assistants IA autonomes de jouer via API sécurisée.",
    
    "index.stack": "Technologies",
    "index.philosophy": "Philosophie & Centres d'Intérêt",
    
    "phil.problem.title": "Algorithms & Résolution Complexe",
    "phil.problem.desc": "J'adore me casser le crâne sur des algorithmes pointus et les détails des systèmes bas niveau. Aucune boîte noire, tout pour la compréhension pure de la mécanique interne.",
    
    "phil.learning.title": "Apprentissage Continu",
    "phil.learning.desc": "Ma motivation principale est l'apprentissage de nouveaux paradigmes. Donnez-moi n'importe quelle nouvelle techno ou langage, je l'apprendrai rapidement.",
    
    "phil.robot.title": "Robotique, le soir et le week-end",
    "phil.robot.desc": "Après un an de LLM, j'avais envie de toucher le monde physique. J'ai commencé petit : Arduino en simulation, puis de vrais moteurs, puis MuJoCo. J'ai écrit le code de contrôle d'un robot suiveur de ligne et modélisé des implants vertébraux pour une étude par éléments finis. Ce qui me fascine, c'est l'écart entre un modèle qui raisonne et un robot qui bouge vraiment. Le combler, c'est ce que je veux faire pendant les dix prochaines années.",
    "phil.euro.title": "Souveraineté Technologique Européenne",
    "phil.euro.desc": "Profondément engagé dans l'écosystème IA européen et français. Nous avons les talents pour rivaliser mondialement, et je veux être en première ligne sur l'infrastructure.",
    
    "comp.ai.h3": "IA & LLM — Expertise Principale",
    "comp.ai.p": "Construire des systèmes IA, des pipelines et des agents de bout en bout, et entraîner de petits modèles quand le problème le demande.",
    "comp.cloud.h3": "Cloud & DevOps",
    "comp.cloud.p": "Déployer, scaler et faire tourner des charges IA en production : Kubernetes, Docker, Terraform, AWS.",
    "comp.sys.h3": "Systèmes Bas Niveau — Socle 42",
    "comp.sys.p": "Gestion de mémoire, réseau et appels système.",
    "comp.web.h3": "Web & Full-Stack",
    "comp.soft.h3": "Compétences Humaines (Soft Skills)",
    "comp.soft1.t": "Leadership & Exécution",
    "comp.soft1.p": "Gestion d'une association de +2000 membres. Construction et fédération d'une équipe de zéro. Capacité éprouvée à exécuter sous pression (48h) en hackathon.",
    "comp.soft2.t": "Apprentissage Rapide & Problem Solving",
    "comp.soft2.p": "Formé à l'apprentissage autonome à 42. J'apprends une nouvelle techno en construisant quelque chose avec.",
    "comp.soft3.t": "International & Négociation",
    "comp.soft3.p": "Anglais B2, 9 mois aux États-Unis et au Royaume-Uni. Hackathons sur 4 continents. Partenariats négociés avec Algorand, Solana et Ledger.",
    "comp.roles.h3": "Rôles ciblés",
    "comp.role1.t": "Ingénierie LLM",
    "comp.role1.p": "Fine-tuning, prompt engineering avancé, évaluation de modèles et pipelines d'inférence.",
    "comp.role2.t": "Agents IA & MCP",
    "comp.role2.p": "Systèmes multi-agents, orchestration, intégration Model Context Protocol, workflows orientés agents.",
    "comp.role3.t": "RAG & Bases de connaissance",
    "comp.role3.p": "Génération augmentée par la recherche, bases vectorielles, systèmes de recherche sémantique.",

    // Parcours Page
    "parc.title": "Parcours",
    "parc.subtitle": "Éducation · Expérience · Engagements",
    "parc.exp.h3": "Expérience & Leadership",
    "parc.exp0.t": "Stagiaire AI Software — OVHcloud",
    "parc.exp0.m": "Sept 2026 – Fév 2027 // Roubaix, France",
    "parc.exp0.p": "Équipe d'outillage IA interne, des outils utilisés par les équipes techniques de toute l'entreprise. J'ai construit skill_bench, un outil Python qui teste automatiquement nos agents IA. Il a remplacé une campagne manuelle d'environ 45 minutes par version de skill et est couvert par plus de 1 400 tests pytest. J'ai écrit l'epic, validé par la direction, et je conçois la version suivante sous forme de service partagé. J'ai aussi construit le portail interne des outils IA, avec un changelog hebdomadaire rédigé par un LLM et relu par un humain, et je déploie des services IA internes sur Kubernetes avec Helm et Temporal. Ce que je préfère, c'est quand un ingénieur me dit qu'il utilise un truc que j'ai fait tous les jours.",
    "parc.exp1.t": "Co-Président — 42Blockchain",
    "parc.exp1.m": "Jan 2024 – 2025 // Paris, France",
    "parc.exp1.p": "Relance d'une association étudiante abandonnée pour en faire la plus grande association blockchain étudiante au monde (2 063 membres dans 30 pays). Partenariats avec Algorand, Solana, et Ledger. Envoi d'équipes à l'étranger (Bangkok, Singapour, Bruxelles, Berlin).",
    "parc.exp2.t": "Conseiller Ressources Humaines",
    "parc.exp2.m": "2022 - 2024 // Pôle Emploi - France Travail",
    "parc.exp2.p": "Analyse de logiques organisationnelles complexes et conseil en structuration des recrutements.",
    "parc.exp3.t": "Réceptionniste d'Hôtel",
    "parc.exp3.m": "Sept – Déc 2022 // Londres, RU",
    "parc.exp3.p": "Accueil en environnement 100 % anglophone, trois mois d'immersion totale.",
    "parc.cert.h3": "Certifications",
    "parc.cert3.t": "Alyra — Programmation Rust",
    "parc.cert3.m": "Validé en 2024",
    "parc.cert3.p": "Certification Rust appliquée aux systèmes de bas niveau et à la blockchain (Ownership, emprunts, cycles de vie).",
    "parc.edu.h3": "Éducation",
    "parc.edu1.t": "42 Paris — Ingénierie Logicielle & IA",
    "parc.edu1.m": "Nov 2023 – Présent // Paris, France",
    "parc.edu1.tag": "Expert en architecture informatique, RNCP niveau 7 (éq. Master), en cours",
    "parc.edu1.p": "Cursus peer-to-peer intensif. Systèmes bas niveau en C (mémoire, process, sockets), C++ (serveurs HTTP from scratch), multi-threading et administration Linux/Docker avancée.",
    "parc.edu2.t": "EF Education First — Langues & Finance",
    "parc.edu2.m": "Jan – Jun 2023 // San Diego, CA",
    "parc.edu2.p": "Diplôme d'anglais approfondi avec modules universitaires en finance. 6 mois d'immersion totale sur un campus américain.",
    "parc.edu3.t": "Baccalauréat Général",
    "parc.edu3.m": "2022 // France",
    "parc.edu3.p": "Solide socle scientifique. Spécialités Physique, Chimie, SVT et Mathématiques Expertes.",
    "parc.lang.h3": "Langues parlées",
    "parc.lang1": "Français (Natif)",
    "parc.lang2": "Anglais (B2, 9 mois aux États-Unis et au Royaume-Uni)",
    
    // Portfolio Subpage
    "portpage.h1": "Portfolio",
    "portpage.h2": "Hackathons, stage, école et projets perso",
    "portpage.ai": "Hackathons & challenges IA",
    "portpage.cloud": "Cloud & Infrastructure",
    "portpage.ovh": "Outillage IA @ OVHcloud",
    "ovh.pages.title": "Portail interne des outils IA",
    "ovh.pages.meta": "2026 // OVHcloud · MkDocs · Python · CDS",
    "ovh.pages.desc": "Construit de A à Z le portail interne qui recense les outils IA de l'entreprise : MkDocs Material, mode sombre, recherche, tuiles par outil et onglet changelog. Le changelog s'écrit tout seul chaque semaine : un script Python récupère les PR mergées via l'API Bitbucket, un LLM rédige le résumé via l'AI Gateway OVHcloud, un robot ouvre la PR, un humain relit, et la CI (CDS) déploie sur Artifactory.",
    "ovh.bench.title": "skill_bench — banc d'évaluation des skills d'agents IA",
    "ovh.bench.meta": "2026 // OVHcloud · agents IA · Python · évals LLM",
    "ovh.bench.desc": "Est-ce qu'un agent de code IA charge la bonne skill pour une demande, et seulement quand la demande en a besoin ? Le vérifier demandait une campagne manuelle d'environ 45 minutes par version de skill. J'ai lancé l'agent de l'entreprise en headless, analysé ses traces JSONL pour voir quelle skill il chargeait, et j'en ai fait un outil Python, aujourd'hui couvert par plus de 1 400 tests pytest. Les jeux de test sont rédigés par un LLM, pièges compris, puis filtrés par des vérifications déterministes et relus par un humain. Un appel direct au modèle donne le même verdict que l'agent complet sur 94 % des cas nets (157/167), donc la plupart des cas peuvent tourner pour moins cher. Une seule ligne « Do not use for » dans la description d'une skill a fait passer les mauvais chargements sur les pièges de 42 % à 18 % en appel direct (16 pièges × 10 appels), et à zéro avec l'agent (0/38). Une consigne dans le prompt n'a pas arrêté une erreur de génération récurrente, alors une vérification déterministe la signale désormais pour qu'un humain tranche. Au passage, j'ai vu l'agent installer des paquets et télécharger des navigateurs sans rien demander, et je l'ai signalé à l'équipe sécurité. Face à SkillEvaluator de NVIDIA sur 25 skills, nos pièges ont révélé des chargements à tort dans 35 % des appels, les siens dans 5 %. J'ai écrit l'epic, validé par la direction.",
    "portpage.sys": "Infrastructures & Bas Niveau",
    "portpage.web3": "Hackathons Web3",

    "cloud.portfolio.title": "sachamorin.fr — Déploiement Serverless AWS",
    "cloud.portfolio.meta": "2026 // AWS · Terraform · OVH",
    "cloud.portfolio.desc": "Premier déploiement de ce portfolio, entièrement serverless sur AWS : S3 statique derrière CloudFront CDN, compteur de visites Lambda + API Gateway + DynamoDB, le tout provisionné par Terraform IaC. Domaine sachamorin.fr via OVH Cloud avec certificat SSL ACM et DNS Route 53, AWS Budgets pour le monitoring FinOps. Le site est aujourd'hui servi par GitHub Pages ; le code Terraform est sur GitHub.",
    
    "sys.inc.title": "Inception",
    "sys.inc.meta": "Administration Système / Docker",
    "sys.inc.desc": "Infrastructure Docker de production from scratch. Setup WordPress servi via Nginx (TLS), backend MariaDB, cache Redis. Construit sans images pré-faites (alpine pur).",
    
    "sys.irc.title": "ft_irc",
    "sys.irc.meta": "C++ / Réseaux Socket",
    "sys.irc.desc": "Serveur IRC respectant la stricte RFC en C++. I/O non bloquants avec poll(), gestion complète des channels et privilèges opérateurs.",
    
    "sys.trans.title": "ft_transcendence",
    "sys.trans.meta": "Full-Stack / TypeScript",
    "sys.trans.desc": "Jeu Pong online temps réel avec WebSockets, authentification OAuth2, matchmaking et micro-services Docker interconnectés.",
    
    "sys.mini.title": "Minishell",
    "sys.mini.meta": "C / Mécaniques OS Unix",
    "sys.mini.desc": "Shell Unix refait de zéro. Traitement AST, Lexer/parser exhaustif, signaux POSIX, pipes multithread, et redirections fd.",
    
    "web3.ape.title": "APE ID",
    "web3.ape.meta": "EthGlobal Bangkok 2024 // +20 000$ Total",
    "web3.ape.desc": "Passeport Web3 liant des Subdomains ENS à des bracelets NFC cryptés pour authentification Event on-chain.",
    
    "web3.algo.title": "Algorand ASA Minter",
    "web3.algo.meta": "Blockspace Hackathon // 1ère Place",
    "web3.algo.desc": "Interface décentralisée pour minter des ASAs (Algorand Standard Assets) via SDK Python Flask et UI Svelte."
  }
};

// ── LOGIC STATE ── //
let currentLang = localStorage.getItem('site_lang') || 'fr'; // User prefers FR starting point maybe? Or EN standard. Let's do FR since he's french. Actually, user speaks French. Let's start with EN since it's global tech standard, wait the prompt said "add button fr when u click u have alll the website in franch and une can click and u have english". Let's default to EN.
if (!localStorage.getItem('site_lang')) {
    // Check if browser prefers FR
    if (navigator.language.startsWith('fr')) {
        currentLang = 'fr';
    } else {
        currentLang = 'en';
    }
}
let currentTheme = localStorage.getItem('site_theme') || 'light';

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  applyLang(currentLang);
  updateToggles();
});

// ── THEME TOGGLE ── //
function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  localStorage.setItem('site_theme', currentTheme);
  applyTheme(currentTheme);
  updateToggles();
}

function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark-theme');
  } else {
    document.body.classList.remove('dark-theme');
  }
}

// ── LANG TOGGLE ── //
function toggleLang() {
  currentLang = currentLang === 'en' ? 'fr' : 'en';
  localStorage.setItem('site_lang', currentLang);
  applyLang(currentLang);
  updateToggles();
}

function applyLang(lang) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
        // If it's the download cv link, we want to preserve the href if we had separate EN/FR cvs. But here it's text.
        el.innerHTML = translations[lang][key];
    }
  });
}

const svgSun = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" /></svg>`;
const svgMoon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z" /></svg>`;

function updateToggles() {
  const themeBtn = document.getElementById('theme-toggle');
  const langBtn = document.getElementById('lang-toggle');
  
  if (themeBtn) {
    themeBtn.innerHTML = currentTheme === 'light' ? svgMoon : svgSun;
  }
  
  if (langBtn) {
    langBtn.innerHTML = currentLang.toUpperCase();
  }
}

// Global Nav
function toggleMobileNav() {
  document.getElementById('mobile-nav').classList.toggle('open');
}
