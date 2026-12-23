
import { SystemProject, ResearchPaper } from './types';

export const HERO_TEXT = {
  headline: "I build tools that show what actually caused what, and AI that checks before it acts.",
  subtext: "M.Sc. Data Science @ Philipps-Universität Marburg · Causal ML · Simulation"
};

export const ABOUT_TEXT = {
  title: "Engineering Reality",
  content: "I study data science in Marburg and build tools that are honest about cause and effect: simulations that split a decision into its first-, second- and third-order effects, causal experiments, and guardrails that stop an AI agent from acting on a guess."
};

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/vibhorjoshi",
  github: "https://github.com/vibhorrrrr",
  email: "mailto:jvibhor74@gmail.com"
};

// The three projects shown in full on the home page; the rest go to the archive.
export const FEATURED_IDS = ["twokey", "shift", "vajra"];

export const PROJECTS: SystemProject[] = [
  {
    id: "second-order",
    title: "SecondOrder Simulation",
    philosophy: "In complex systems, first-order thinking is how you lose.",
    description: "A stock-and-flow simulator of a SaaS company with five switchable feedback loops: channel saturation, word of mouth, capacity strain, morale and competitor response. Loop ablation on shared random scenarios splits every decision into first-, second- and third-order effects that sum exactly to the net. Doubling a seed company's ad spend adds $480k on paper, loses $912k to feedback, and cuts 18-month survival from 62% to 9%.",
    capabilities: ["Monte Carlo (common random numbers)", "Loop-ablation attribution", "Successive-halving optimizer"],
    techStack: ["TypeScript", "React", "Vite", "Vitest"],
    repoUrl: "https://github.com/vibhorrrrr/SecondOrder"
  },
  {
    id: "vajra",
    title: "VAJRA Legal Assistant",
    philosophy: "Access to justice must be practical, not theoretical.",
    description: "A multilingual AI legal assistant designed to demystify India's criminal laws (BNS, BNSS, BSA). Accessible via WhatsApp, VAJRA employs a Retrieval-Augmented Generation (RAG) system to map user queries to specific legal sections, generating citations and explanations in plain language to bridge the gap between citizens and the justice system.",
    capabilities: ["RAG Pipeline", "Legal NLP", "Multilingual Support"],
    techStack: ["Python", "LangChain", "WhatsApp API", "Vector DB"],
    repoUrl: "https://github.com/vibhorrrrr/VAJRA"
  },
  {
    id: "f1-strategy",
    title: "F1 Strategy Intelligence",
    philosophy: "Optimal decisions emerge from chaos and probability.",
    description: "A professional-grade race strategy engine modeling Formula One decision-making under uncertainty. Combining real-time telemetry with Monte Carlo simulations, it evaluates tire degradation, pit windows, and undercut risks to predict optimal strategies. The system processes live data to offer pit-wall-grade decision support in high-stakes environments.",
    capabilities: ["Real-Time Telemetry", "Stochastic Simulation", "Game Theory"],
    techStack: ["Python", "FastF1", "OpenF1", "Plotly"],
    repoUrl: "https://github.com/vibhorrrrr/F1-Intelligence-Suite"
  },
  {
    id: "counterfactual-lab",
    title: "Counterfactual Lab",
    philosophy: "Correlation answers what happened; Counterfactuals answer why.",
    description: "A causal inference framework designed to estimate the unseen impact of decisions. Using Difference-in-Differences (DiD) and synthetic controls, this project explicitly models what would have happened in the absence of an intervention, allowing for rigorous impact assessment beyond simple before-after comparisons.",
    capabilities: ["Causal Inference", "Difference-in-Differences", "Synthetic Controls"],
    techStack: ["Python", "StatsModels", "Scikit-Learn"],
    repoUrl: "https://github.com/vibhorrrrr/counterfactual-lab"
  },
  {
    id: "placebo-lab",
    title: "Placebo Causal Tests",
    philosophy: "A causal effect should disappear when the cause is fake.",
    description: "A robust validation pipeline for causal models. This project stresses causal claims by running hundreds of placebo simulations by faking intervention dates and randomizing treatment groups to construct an empirical null distribution. It ensures that reported effects are structural and not artifacts of noise or time trends.",
    capabilities: ["Falsification Testing", "Bootstrap Resampling", "Statistical Robustness"],
    techStack: ["Python", "Pandas", "SciPy"],
    repoUrl: "https://github.com/vibhorrrrr/placebo_causal_lab"
  },
  {
    id: "dating-lab",
    title: "Dating Retention Lab",
    philosophy: "Optimizing for love vs. retention are conflicting objectives.",
    description: "An agent-based simulation studying the trade-offs in matchmaking algorithms. By simulating user populations with latent traits (attractiveness, commitment), this lab demonstrates how algorithms optimized for retention actively suppress relationship formation to maximize platform engagement, visualizing the divergence between user success and platform growth.",
    capabilities: ["Agent-Based Modeling", "System Dynamics", "Pareto Optimization"],
    techStack: ["Python", "Simulation", "Matplotlib"],
    repoUrl: "https://github.com/vibhorrrrr/dating-retention-lab"
  },
  {
    id: "fintel",
    title: "Fintel: NIFTY 50 Quant Research",
    philosophy: "A forecast without a distribution is an opinion.",
    description: "Quant research for every NIFTY 50 stock, refreshed daily from NSE data: five-factor percentile scores, a three-model fair-value ensemble with a reverse DCF, 2,000-path block-bootstrap risk ranges, and a walk-forward momentum backtest (20.0% CAGR vs 8.9% for the index) that lists its own biases.",
    capabilities: ["Cross-sectional factor model", "Reverse DCF", "Block bootstrap", "Walk-forward backtest"],
    techStack: ["TypeScript", "Next.js", "Vitest", "GitHub Actions"],
    repoUrl: "https://github.com/vibhorrrrr/fintel-ai"
  },
  {
    id: "omnitrix",
    title: "Omnitrix Chronicles: Multiplayer Tabletop RPG",
    philosophy: "The server rolls the dice. Nobody gets to fake a critical hit.",
    description: "An open-source, D&D-style multiplayer RPG in the browser, playable live. Players build characters, unlock aliens and fight turn-based battles; a Game Master runs campaigns with narration, NPCs, quest chains, group encounters and rewards. Every roll and rule is resolved on the server, the shared campaign log is sequence-numbered so dropped clients recover exactly what they missed, and sign-in is throttled against password guessing. 119 tests, including a full campaign run.",
    capabilities: ["Deterministic combat engine + enemy AI", "Realtime multiplayer (Socket.IO / HTTP polling)", "Server-authoritative dice", "Game Master tooling"],
    techStack: ["TypeScript", "Next.js", "PostgreSQL", "Prisma", "Socket.IO"],
    repoUrl: "https://github.com/vibhorrrrr/Omnitrix-Chronicles"
  },
  {
    id: "twokey",
    title: "twokey: The Two-Person Rule for AI Agents",
    philosophy: "An agent should never be able to authorise its own actions.",
    description: "An open-source Python library (pip install twokey-agents) that sits between an AI agent and its tools. The model only proposes a tool call; a deny-by-default gate checks the run budget, enabled tools, strict argument schemas, roles and business rules. Writes return a confirmation bound to a SHA-256 of the exact arguments (single use, tied to the user, expiring), run once with an idempotency key that is reconciled before any retry, and must pass an independent verifier that re-reads the result. Includes Claude and OpenAI adapters and an attack benchmark: a naive tool executor was harmed in 8 of 8 measured scenarios, twokey let 0 of 13 through.",
    capabilities: ["Deny-by-default authorization", "Hash-bound human confirmation", "Idempotent writes + reconciliation", "Independent verification"],
    techStack: ["Python", "Pydantic", "SQLite", "GitHub Actions"],
    repoUrl: "https://github.com/vibhorrrrr/twokey"
  },
  {
    id: "shift",
    title: "SHIFT: ML Model Stress Testing",
    philosophy: "A test-set score tells you how a model does on yesterday's data.",
    description: "Give SHIFT a dataset and a trained model and it finds where the model breaks. It applies seeded distribution shifts (noise, missing values, scale and mean shifts, unseen categories, subgroup and temporal splits), re-scores the model under each one and ranks the failures. KS and chi-square tests with Bonferroni correction, PSI and a domain-classifier AUC say whether a shift is detectable; calibration, confidence under shift and subgroup gaps say whether the model can be trusted. On the bundled breast-cancer model, F1 falls from 0.954 to 0.000 under a 2x unit change. CPU only, no external AI APIs, with a live web demo.",
    capabilities: ["Seeded stress scenarios", "Covariate-shift testing (KS, chi-square, PSI, domain AUC)", "Calibration and subgroup analysis", "Streaming FastAPI engine"],
    techStack: ["Python", "scikit-learn", "SciPy", "FastAPI", "React"],
    repoUrl: "https://github.com/vibhorrrrr/SHIFT"
  },
  {
    id: "sfd",
    title: "Solar Flare Detector (Aditya-L1)",
    philosophy: "Space weather gives minutes of warning. Use them.",
    description: "An end-to-end space-weather pipeline on ISRO Aditya-L1 telemetry: 1 Hz ingestion, a physics solver that turns SoLEXS X-ray fluxes into plasma temperature and GOES-equivalent flux, flare nowcasting, and forecasting with a blended PyTorch LSTM and gradient-boosted model. Kolmogorov-Smirnov feature-drift and TSS concept-drift monitoring, Prometheus metrics and a live WebSocket dashboard. Built with Agilesh23.",
    capabilities: ["Physics-based preprocessing", "LSTM + XGBoost forecasting", "Drift monitoring (KS, TSS)", "Real-time WebSockets"],
    techStack: ["Python", "PyTorch", "FastAPI", "SQLite"],
    repoUrl: "https://github.com/Agilesh23/SFD-Solar-Flare-Detector"
  },
  {
    id: "seq2seq",
    title: "Seq2Seq QA Engine",
    philosophy: "Context is the precursor to accuracy.",
    description: "Implemented Seq2Seq models (T5 & BART) for question-answering tasks on the SQUAD dataset. Enhanced context awareness and response accuracy through model fine-tuning. Leveraged attention mechanisms and ensemble learning for improved NLP performance.",
    capabilities: ["Transformer Architecture", "Attention Mechanisms", "Model Fine-tuning"],
    techStack: ["Python", "PyTorch", "HuggingFace", "T5/BART"],
    repoUrl: "https://github.com/amitingits/E-47_QuestionAnswering-seq2seq"
  },
  {
    id: "arc",
    title: "ARC Framework",
    philosophy: "Intelligence is a function of efficient routing.",
    description: "Adaptive Reasoning Collaboration (ARC) is a hybrid framework combining large foundation models (Scout 17B) with efficient edge models (Mistral 7B). Using prompt-based routing, it delegates tasks based on complexity, achieving a 42% latency reduction and cost efficiency without sacrificing context-aware accuracy.",
    capabilities: ["Hybrid Intelligence", "Model Routing", "Edge Computing"],
    techStack: ["Scout 17B", "Mistral 7B", "Python"]
  },
  {
    id: "agri-policy",
    title: "Policy Dynamics Model",
    philosophy: "Public sentiment is a temporal signal for governance.",
    description: "A temporal simulation framework (RNN + Transformer) designed to model the reaction dynamics of agricultural policies. By simulating the propagation of sentiment through public discourse over time, it provides a look-ahead assessment mechanism for governance strategy and stability.",
    capabilities: ["Temporal Modeling", "Hybrid Architectures", "NLP"],
    techStack: ["TensorFlow", "Keras", "Python"],
    paperUrl: "https://ieeexplore.ieee.org/document/10915148/"
  }
];

export const RESEARCH: ResearchPaper[] = [
  {
    id: "paper1",
    title: "Quantifying Effectiveness of Governmental Agriculture Policies using RNN-Transformer based Sentiment Analysis",
    venue: "IDCIoT 2025",
    year: "2025",
    abstract: "Presented a hybrid RNN-Transformer based sentiment analysis framework for policy evaluation.",
    url: "https://ieeexplore.ieee.org/document/10915148/"
  },
  {
    id: "paper2",
    title: "A Novel Method for Detecting Alveolar Bone Loss",
    venue: "Copyright / Collaboration",
    year: "2024",
    abstract: "Collaborative research with Swargiya Dadasaheb Kalmegh Smriti Dental College using InceptionV3 & ResNet50.",
    url: "https://www.linkedin.com/posts/vibhorjoshi_copyright-activity-7272977310977269762-nldU?utm_source=share&utm_medium=member_desktop&rcm=ACoAADZ8zFABrkfzqb_Z1JtVPJO72p-XNFmhJqI"
  },
  {
    id: "paper3",
    title: "Adaptive Reasoning Collaboration: A Hybrid Intelligence Framework for Efficient Multi-Agent Reasoning",
    venue: "IETACS",
    year: "2025",
    abstract: "Optimizing large-scale reasoning tasks through hierarchical agent delegation."
  }
];
