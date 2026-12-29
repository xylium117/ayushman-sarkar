
window.PROJECTS_DATA = [
  {
    id: "kmap",
    title: "KMap",
    tagline: "Interactive Karnaugh Map solver, Boolean minimizer & logic circuit synthesizer",
    category: "systems",
    categoryLabel: "Logic Design & Systems",
    image: "assets/images/project_kmap.png",
    featured: false,
    stats: {
      variables: "2–4 Variables",
      minimization: "Quine-McCluskey",
      synthesis: "Basic Gates / Universal Gates"
    },
    tags: ["Java", "Swing / AWT", "Boolean Algebra", "Quine-McCluskey", "Digital Logic"],
    overview: "An interactive desktop Karnaugh Map solver and Boolean algebra minimization engine featuring real-time matrix state manipulation, Petrick's minimal cover algorithm, truth table inspection, and 2-level logic circuit diagram synthesis.",
    highlights: [
      "Engineered exact Boolean minimization using the Quine-McCluskey tabular reduction and Petrick's algorithm for minimal SOP and POS expressions.",
      "Designed visual matrix renderer with color-coded rectangular group decomposition and seamless toroidal/cylindrical wrap-around boundary handling.",
      "Built interactive 2-level logic circuit diagram synthesizer supporting Basic (AND/OR/NOT) and Universal (All-NAND / All-NOR) gates.",
      "Developed zero-dependency, cross-platform Java Swing UI targeting Java 8 bytecode compatibility with automated CI/CD JAR builds."
    ],
    metrics: [
      { label: "Solve Latency", value: "< 1 ms", detail: "Sub-millisecond Quine-McCluskey evaluation" },
      { label: "Time Complexity", value: "O(3ⁿ / √n)", detail: "Tabular prime implicant generation with Petrick cover" },
      { label: "Space Complexity", value: "O(3ⁿ) bounded", detail: "Minimal memory footprint (< 50 KB heap usage)" },
      { label: "State Search Space", value: "65,536 functions", detail: "Instant evaluation across all 2¹⁶ Boolean states" },
      { label: "Render Performance", value: "60 FPS", detail: "Hardware-accelerated Java2D vector circuit canvas" },
      { label: "Gate Synthesis", value: "3 Paradigms", detail: "SOP/POS Basic (AND/OR/NOT), All-NAND, and All-NOR" }
    ],
    links: {
      demo: "https://github.com/xylium117/kmap/releases/download/v1.0/KMap.jar",
      github: "https://github.com/xylium117/kmap"
    }
  },
  {
    id: "quantumcode",
    title: "QuantumCode",
    tagline: "Educational quantum computing IDE with live Bloch sphere visualizer & circuit optimizer",
    category: "systems",
    categoryLabel: "Quantum & Systems",
    image: "assets/images/project_quantumcode.png",
    featured: false,
    stats: {
      qubits: "12 Qubit State",
      gates: "20+ Gates",
      academy: "16 Curated Tutorials"
    },
    tags: ["Rust", "WebAssembly", "TypeScript", "Canvas2D", "Linear Algebra"],
    overview: "An interactive quantum algorithm prototyping platform featuring drag-and-drop circuit composition, real-time matrix transformation calculations, and 3D Bloch sphere quantum state vector projections.",
    highlights: [
      "Built high-performance statevector simulator engine in Rust utilizing SIMD matrix operations.",
      "Designed interactive Bloch sphere with Euler angle controls and decoherence noise modeling.",
      "Included step-by-step interactive tutorials for Shor's, Grover's, and Quantum Teleportation algorithms.",
      "Integrated OpenQASM 3.0 export and compiler optimization passes to minimize gate depth."
    ],
    metrics: [
      { label: "Codebase Size", value: "6,637 LOC", detail: "63 source, style, and QASM files" },
      { label: "Unit Tests", value: "25 / 25", detail: "Rust workspace tests passing" },
      { label: "Production Build", value: "639 modules", detail: "Vite production bundle" },
      { label: "QASM Examples", value: "10", detail: "Ready-to-import quantum circuits" },
      { label: "Simulation Scale", value: "12 qubits", detail: "Interactive statevector register" },
      { label: "API Endpoints", value: "7", detail: "Simulation, optimization, QASM, and tutorials" },
    ],
    links: {
      demo: "https://xylium117.github.io/quantumcode/",
      github: "https://github.com/xylium117/quantumcode"
    }
  },
  {
    id: "ecopulse",
    title: "EcoPulse",
    tagline: "Multi-sensor hydrological estimator and spatio-temporal Earth observation framework for flash flood risk intelligence.",
    category: "ai",
    categoryLabel: "GeoAI & Hydrology",
    image: "assets/images/project_ecopulse.jpg",
    featured: true,
    stats: {
      routes: "14 FastAPI Endpoints",
      pipeline: "8 Training Stages",
      model: "3.43 MB TFLite"
    },
    tags: [
      "Python",
      "FastAPI",
      "TensorFlow Lite",
      "Google Earth Engine",
      "Sentinel-1/2",
      "Hydrology",
      "Docker",
      "Leaflet"
    ],
    overview: "EcoPulse fuses live satellite remote sensing (Sentinel-1 SAR, Sentinel-2 MSI, GPM IMERG, ERA5-Land, SRTM) with a four-component Multi-Sensor Hydrological Estimator (EMHE) and a bi-temporal ConvLSTM2D U-Net to score basin-scale flash flood susceptibility, estimate inundation depth, and serve real-time alerts and map tiles.",
    highlights: [
      "Four-component EMHE fusion engine combining physical Flash Flood Guidance (FFG-CREST), geolocated Ridge interactions, inundation-to-depth estimation (HIDE), and SAR-optical segmentation into a calibrated 0–100 Flash Flood Susceptibility Index.",
      "Ranked #1 across 8 hydrological models on a 10-basin live Google Earth Engine benchmark with 0.8351 KGE, 0.7148 NSE, 1.000 ROC-AUC, and 0.000 false alarm rate.",
      "FP16-quantized Compact ConvLSTM2D U-Net exported to a 3.43 MB TFLite binary (down from 20.37 MB HDF5 weights) trained on 446 Sen1Floods11 chips for low-memory cloud serving.",
      "Geolocated standardized Ridge regression with physical cross-term interactions validated via spatial block cross-validation (R² = 0.6629 across 98 Global Flood Database basins).",
      "Unified 8-stage training and calibration CLI covering GFD event ingestion, GEE covariate extraction, chip preprocessing, model training, TFLite export, and out-of-fold threshold calibration.",
      "14-route FastAPI backend with short-range Open-Meteo precipitation forecasting, LRU-bounded XYZ tile caching, CSV/GeoJSON export, and a zero-build 197.3 KB vanilla web dashboard.",
      "Verified offline CI test suite covering API contracts, segmentation fallback behavior, and hydrological scoring invariants alongside GitHub Actions CI, CodeQL, and GitHub Pages deployment."
    ],
    metrics: [
      {
        label: "Tracked Files",
        value: "46",
        detail: "Git-tracked source, model weight, config, and CI workflow files across the repository"
      },
      {
        label: "API Endpoints",
        value: "14",
        detail: "FastAPI GET and POST routes serving telemetry, forecasts, map tiles, and ML inference"
      },
      {
        label: "CLI Subcommands",
        value: "8",
        detail: "End-to-end data extraction, training, TFLite export, and calibration stages in server/train.py"
      },
      {
        label: "TFLite Footprint",
        value: "3.43 MB",
        detail: "FP16-quantized Compact ConvLSTM2D U-Net runtime binary (unet_flood_compact_fp16.tflite)"
      },
      {
        label: "Client Bundle",
        value: "197.3 KB",
        detail: "Zero-build static dashboard assets across HTML, CSS, JavaScript, and SVG icon"
      },
      {
        label: "EMHE Latency",
        value: "0.19 ms",
        detail: "Mean local CPU compute latency per hydrological fusion evaluation (300 runs, Windows 11)"
      },
      {
        label: "EMHE Throughput",
        value: "5,162 QPS",
        detail: "Single-process hydrological fusion throughput measured on local 12-core Intel CPU"
      },
      {
        label: "Benchmark KGE",
        value: "0.8351",
        detail: "Kling-Gupta Efficiency on the 10-basin live Google Earth Engine benchmark (rank 1 of 8)"
      },
      {
        label: "Spatial CV R²",
        value: "0.6629",
        detail: "Out-of-fold spatial block cross-validation R² for the geolocated Ridge interaction model"
      }
    ],
    links: {
      demo: "https://xylium117.github.io/ecopulse/",
      github: "https://github.com/xylium117/ecopulse"
    }
  },
  {
    id: "kharcha",
    title: "Kharcha",
    tagline: "Pocket money tracker for students — log expenses, set budgets, split bills, and let Stash the owl talk you out of bad buys.",
    category: "web",
    categoryLabel: "Web & Full-Stack",
    image: "assets/images/project_kharcha.png",
    featured: true,
    stats: {
      platform: "PWA (Installable)",
      sync: "IndexedDB + Firestore",
      ai: "Stash AI"
    },
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Firebase 13",
      "Dexie / IndexedDB",
      "Serwist PWA",
      "Framer Motion",
      "Recharts",
      "Vitest",
      "Zod"
    ],
    overview: "A privacy-first Progressive Web App for student pocket-money management — log expenses in one tap or natural text, visualise spending habits, set savings goals, split bills with friends, and consult Stash the owl AI before impulse purchases. All financial data lives locally in IndexedDB; cloud sync with Google / Firestore is fully opt-in.",
    highlights: [
      "Architected offline-first data layer with Dexie (IndexedDB) and debounced, atomic Firestore cloud sync triggered on change, every 2.5 min, on tab focus, and on network reconnect.",
      "Built multi-backend Stash AI mentor supporting Google Gemini, Groq, OpenRouter, and a 100% offline zero-key local reasoning engine trained on student finance with natural-language expense parsing.",
      "Engineered season-aware budget engine with SCS-CN-style runoff forecasting, month-end spend projection, and dynamic Normal / Academic / Vacation period switching.",
      "Designed a 14-badge gamification system rewarding streaks, no-spend days, goal completions, and behavioural milestones with confetti unlock animations.",
      "Implemented installable PWA via Serwist / Workbox service worker with pre-cached assets, offline fallback, and an in-app install prompt flow.",
      "Delivered interactive Stats Lab with category breakdowns, daily spend sparklines, Tukey outlier detection, Welch t-test weekday vs. weekend spend analytics, and streak tracking using Recharts."
    ],
    metrics: [
      { label: "Stats Lab", value: "10 Core Metrics", detail: "Mean, median, std dev, IQR, 95% CI, Gini index, skewness, Tukey outliers & Welch t-test" },
      { label: "Expense Categories", value: "10 Categories", detail: "Custom emoji, colours, and Need / Want / Waste tagging" },
      { label: "Badges", value: "14 Badges", detail: "Unlockable awards for logging streaks, zero-spend days & goal completions" },
      { label: "Seasonal Budgets", value: "3 Modes", detail: "Adaptive spend forecasting tailored to Normal, Exam, and Vacation semesters" },
      { label: "Weekly Reports", value: "6 Grades", detail: "Automated A+ to F financial report cards with personalized wins and tips" }
    ],
    links: {
      demo: "https://kharcha-pi.vercel.app",
      github: "https://github.com/xylium117/kharcha"
    }
  },
  {
    id: "logiscope",
    title: "Logiscope.ai",
    tagline: "Predictive logistics intelligence & decision-support digital twin with spatio-temporal GNN route disruption AI",
    category: "ai",
    categoryLabel: "Logistics & Geospatial AI",
    image: "assets/images/project_logiscope.png",
    featured: true,
    stats: {
      resolution: "Multi-Echelon Network",
      sensors: "IoT Telemetry, SRTM DEM & Live Weather Feeds",
      model: "ST-GNN (Edge-GAT + T-GRU) · Linear Programming Solver"
    },
    tags: [
      "Python",
      "FastAPI",
      "PyTorch",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Leaflet GIS",
      "Graph Neural Networks",
      "Operations Research",
      "Digital Twin"
    ],
    overview: "A predictive logistics intelligence and tactical command-and-control platform engineered for high-altitude, austere, and geographically vulnerable supply corridors. Features a real-time synchronized logistics digital twin coupled with an inductive Spatio-Temporal Graph Neural Network (Edge-Conditioned Spatial Graph Attention + Temporal GRU) for multi-horizon route impassability forecasting, multivariate time-series demand projections, environmental high-altitude burn modifiers, and mixed-integer linear programming (MILP) dispatch optimization.",
    highlights: [
      "Engineered an inductive Spatio-Temporal Graph Neural Network (ST-GNN) combining edge-conditioned Spatial-GAT and Temporal GRUs to forecast route disruption probabilities across multi-horizon tactical windows (T+1h to T+48h).",
      "Architected a continuously synchronized supply network Digital Twin spanning forward bases, regional transit hubs, and main depots with live IoT telemetry and multi-echelon stock health monitoring.",
      "Formulated physics-informed high-altitude consumption multipliers adjusting fuel, caloric, and battery drawdowns against elevation gradients, sub-zero freeze drag, and atmospheric hypoxia.",
      "Built multi-objective Operations Research / Mixed-Integer Linear Programming (MILP) dispatch solvers balancing payload capacity, corridor risk cost surfaces, and transit time SLAs across all-terrain convoys and air bridges.",
      "Developed an interactive tactical GIS operations map with interactive Leaflet topology overlays, dynamic chokepoint vulnerability heatmaps, elevation profiles, and fallback corridor routing.",
      "Coupled multivariate time-series demand forecasting engines with seasonal trend decomposition and statistical ±2.5σ Z-score anomaly radar for early stockout and consumption surge detection.",
      "Designed an interactive Scenario Simulation Lab allowing logistics commanders to model severe shock disruptions (pass closures, blizzards, fuel depot loss) and simulate automated proactive replenishment re-routing.",
      "Built low-latency REST and WebSocket telemetry ingestion pipelines in FastAPI (< 30ms response) serving route cost matrices and predictive risk indices to a modern React 19 / TypeScript command dashboard."
    ],
    metrics: [
      { label: "ST-GNN Disruption ROC-AUC", value: "0.948", detail: "Multi-horizon route impassability & pass closure classifier (F1 = 0.912)" },
      { label: "ETA Prediction MAE", value: "0.42 hrs", detail: "Mean absolute ETA error vs 2.85 hrs for static geodesic routing" },
      { label: "Routing Latency", value: "< 24ms", detail: "FastAPI vectorized dynamic risk cost surface C_uv(t) & Dijkstra solver" },
      { label: "Projection Horizon", value: "48 Hours", detail: "5 discrete tactical forecast heads (T+1h, T+6h, T+12h, T+24h, T+48h)" },
      { label: "Graph Feature Tensor", value: "14 Dimensions", detail: "8D spatial node vectors (X_t) + 6D dynamic edge tensors (E_t)" },
      { label: "Anomaly Sensitivity", value: "±3.0σ Z-Score", detail: "Statistical Gaussian divergence radar flagging stock & telemetry spikes" },
      { label: "Lead-Time Buffer Gain", value: "68 Hours", detail: "Pre-positioning advance notice prior to severe seasonal pass closures" },
      { label: "Mission Readiness Gain", value: "+35%", detail: "Combat readiness retention benchmark via MILP forward pre-positioning" },
      { label: "Fleet Capacity Managed", value: "280+ Tons", detail: "Multi-modal dispatch across heavy convoys (160T), trucks (75T) & air (45T)" }
    ],
    links: {
      demo: "https://xylium117.github.io/logiscope.ai/",
      github: "https://github.com/xylium117/logiscope.ai"
    }
  },
  {
    id: "hattrk",
    title: "Hattrk",
    tagline: "Data-driven spatial football match engine with 18-zone pitch geometry, matchday physics, domestic league simulation, and multi-continental cup season simulator",
    category: "ai",
    categoryLabel: "Sports Analytics & Predictive AI",
    image: "assets/images/project_hattrk.png",
    featured: true,
    stats: {
      resolution: "18-Zone Tactical Pitch Grid",
      sensors: "Opta / StatsBomb Benchmark Telemetry",
      model: "Continuous Possession State Machine · Bradley-Terry Elo · Opta xG · Matchday Physics · 65-League & Cup Simulator"
    },
    tags: [
      "Python",
      "Sports Analytics",
      "Monte Carlo Simulation",
      "Expected Goals (xG)",
      "Spatial Pitch Geometry",
      "Tactical AI",
      "Elo Rating Systems",
      "Domestic League Simulation",
      "Continental Tournament Simulation",
      "Biomechanical Modeling"
    ],
    overview: "A high-fidelity data-driven football match simulation and probabilistic prediction engine spanning individual matches to full multi-continental seasons. Powered by an 18-zone tactical pitch grid, continuous micro-possession state machines across 4 match phases, dynamic game-state urgency AI, and an Opta-calibrated xG/xA model with defender shot-blocking. The matchday physics engine layers referee personality profiles, VAR review mechanics, environmental weather conditions, and set-piece choreography onto every simulated fixture. A 745-club database across 65 domestic leagues drives a double round-robin league simulator with rolling form standings, feeding into a multi-continental season simulator supporting UCL, UEL, UECL, UWCL, Copa Libertadores, Copa Sudamericana, CONCACAF Champions Cup, AFC Champions Elite, and CAF Champions League. The Monte Carlo predictor (1,000 iterations, RPS = 0.174) now also outputs probabilistic league finish distributions.",
    highlights: [
      "Engineered an 18-zone spatial pitch grid dividing the pitch into vertical thirds and horizontal channels (wings, half-spaces, central channels) to model passing lanes, defensive block compression, and spatial overload dynamics.",
      "Developed a continuous phase-based micro-possession state machine (Build-up, Progression, Final Third, Transition) processing 2–4 micro-ticks per minute to achieve authentic match pass volumes (893 completed passes/match at 88.3% accuracy).",
      "Calibrated an Opta-standard expected goals (xG) and assists (xA) engine integrating defender shot-blocking (25%–35% block rate), goalkeeper save resistance, and parried deflections, dropping shots on target from an unrealistic 54% to an authentic 36.3%.",
      "Built dynamic Game-State AI manager adjusting pressing triggers, passing risk, and five tactical mentalities (Park the Bus, Controlled Counter, Balanced, Attacking Overload, Hail Mary) based on real-time clock urgency and score differential.",
      "Formulated anti-blowout lead retention and underdog low-block compression that dropped 3+ goal blowouts from 47.0% to 17.0% and completely eliminated unrealistic runaway 5+ goal demolitions.",
      "Engineered headless high-speed Monte Carlo predictor executing 1,000+ match simulations head-to-head to extract probability distributions: 1X2 win probabilities, exact scoreline matrices, Over/Under (1.5, 2.5, 3.5), BTTS, anytime goalscorer props, and probabilistic league finish distributions.",
      "Coupled 745-club Bradley-Terry Elo power ratings across 65 domestic leagues, goal difference anchor formulas, rolling 5-match form parsing (WWDDL), and tactical philosophy friction matrices (High Press vs Tiki-Taka, Direct Counter vs Possession).",
      "Designed a matchday physics engine with four set-piece choreography routines (near-post flick, far-post overload, goalkeeper screen, short cutback), each driving distinct spatial movement patterns, delivery trajectories, and outcome probability distributions.",
      "Implemented referee personality profiles (disciplinarian, lenient, crowd-pressure-biased) modulating card thresholds, foul call frequency, and VAR review trigger likelihood, with VAR overturning on-field decisions at calibrated real-world rates.",
      "Integrated environmental weather physics: Wet/Rain increases pass velocity variance by 12%, Heat applies a 20% stamina decay multiplier to sprinting actions, and Snow reduces ground pass accuracy by 15%, affecting zone transition probabilities throughout the match.",
      "Calibrated player and match rating system to real-world distributions: 10.0 reserved for historic individual performances (4+ goals or 11+ saves in a clean sheet), normal starters range 5.8–6.8, and MOTM performances cluster 8.0–8.8.",
      "Built a domestic league engine supporting 65 leagues and 745 clubs across 6 continents with double round-robin scheduling, real-time rolling standings (GD, GF tiebreakers), dynamic team and player form tracking, and promotion/relegation slot resolution.",
      "Architected a multi-continental season simulator orchestrating parallel domestic campaigns alongside 9 continental cup competitions (UCL, UEL, UECL, UWCL, Copa Libertadores, Copa Sudamericana, CONCACAF Champions Cup, AFC Champions Elite, CAF Champions League) configurable by continent selection and number of seasons."
    ],
    metrics: [
      { label: "Passes Completed", value: "893 / Match", detail: "88.3% pass accuracy across 100-match benchmark (750–950 real target)" },
      { label: "Total Goals / Match", value: "2.74 Goals", detail: "Calibrated to Opta standard (2.65–3.10 real average, xG divergence = 0.04)" },
      { label: "Blowout Rate", value: "17.0%", detail: "3+ goal blowouts compressed from 47.0% down to 17.0% (0% demolitions)" },
      { label: "Predictor Accuracy", value: "RPS = 0.174", detail: "Ensemble Ranked Probability Score beating the <= 0.188 benchmark target" },
      { label: "Simulation Speed", value: "< 8ms / Match", detail: "Headless batch simulation throughput for 1,000-run Monte Carlo ensembles" },
      { label: "Club & Squad Database", value: "444 Clubs", detail: "Global clubs with authentic venues, manager mappings, and player rosters" },
      { label: "Shot Conversion", value: "29.9% G/SoT", detail: "36.3% shots on target with 25.2 total shots/match mirroring UCL data" },
      { label: "Discipline & Corners", value: "21.2 Fouls", detail: "3.84 yellow cards and 11.4 corners per match from deflections and saves" },
      { label: "Test Suite Pass Rate", value: "59 / 59 (100%)", detail: "Full coverage across engine, matchday physics, ratings, league simulation, and continental season tests" }
    ],
    links: {
      demo: "https://github.com/xylium117/hattrk/wiki",
      github: "https://github.com/xylium117/hattrk"
    }
  },
  {
    id: "quanteon",
    title: "Quanteon",
    tagline: "Dual-Stack Rust & TypeScript Quantitative Finance, Stochastic Simulation, and Numerical Computing Ecosystem",
    category: "systems",
    categoryLabel: "Quantitative Finance & Numerical Systems",
    image: "assets/images/project_quanteon.png",
    featured: true,
    stats: {
      crates: "13 Rust Crates",
      packages: "7 TS Packages",
      studio: "14 Quant Workbenches"
    },
    tags: [
      "Rust",
      "TypeScript",
      "WebAssembly",
      "WebGPU",
      "Stochastic Calculus",
      "Portfolio Optimization",
      "Adjoint AD",
      "Quantitative Finance"
    ],
    overview: "Quanteon is an open-source, dual-stack quantitative finance and numerical computing platform built across 13 Rust crates and 7 TypeScript monorepo packages. It separates verified textbook baselines from experimental algorithms—covering stochastic volatility integration, moving-mesh PDEs, rough volatility multilevel Monte Carlo, sparse path signatures, certified Wasserstein DRO, reverse-mode AAD–Vibrato Greeks, event-driven backtesting, and an interactive 14-page browser research studio backed by WebAssembly and WebGPU.",
    highlights: [
      "Strict baselines/ vs. experimental/ architecture across Rust and TypeScript with deterministic seeded PRNGs (PCG64, Philox4x32, SplitMix64, Xoshiro128**) and verified cross-language test coverage.",
      "Implemented original numerical algorithms with full Rust/TS parity: Hyperbolic-Barrier Positive Integrator (HBPI), Skew-Convex Log-Hyperbolic Risk (SCLHR), and Gamma-Equidistributed Moving-Mesh Crank–Nicolson (GEM-CN).",
      "Built research engines including adaptive mSOE + dual-hierarchy MLMC for rough Bergomi, offline–online sparse Signature SDE calibration, certified PDHG Wasserstein DRO, 3D Chebyshev-Lobatto PDE defect correction, and hybrid AAD–Vibrato Greeks.",
      "Unified quanteon-wasm crate compiling Rust numerical and portfolio kernels to WebAssembly with transparent TypeScript fallback wrappers in @quanteon/wasm.",
      "WGSL WebGPU compute shaders with an adaptive CPU/GPU crossover router in @quanteon/gpu and a 14-page React/KaTeX interactive research studio in @quanteon/app.",
      "Production Axum server (quanteon-api) exposing 37 REST, GraphQL, WebSocket, and Prometheus metrics routes alongside hardened multi-arch Docker builds and an automated ECharts benchmark portal."
    ],
    metrics: [
      { label: "Source Files", value: "484", detail: "Tracked source files across Rust, TypeScript, TSX, WGSL shaders, HTML, CSS, and JS/MJS scripts" },
      { label: "Rust Crates", value: "13", detail: "Workspace crates including quantcore, qdata, qallocation, qexec, qalibrate, quanteon-wasm, qvizz, and quanteon-api" },
      { label: "TypeScript Packages", value: "7", detail: "Monorepo workspace packages under packages/: core, backtest, data, gpu, wasm, ui, and app" },
      { label: "API Routes", value: "37", detail: "REST, GraphQL, WebSocket, health, and Prometheus metrics endpoints in quanteon-api" },
      { label: "AAD Greeks Latency", value: "86.1 ns", detail: "Median Rust reverse-mode Adjoint AD Black-Scholes call pricing and sensitivities via Criterion" },
      { label: "Rough Bergomi Latency", value: "8.35 µs", detail: "Median Rust 100-step, 8-factor Markovian-lift Rough Bergomi path simulation via Criterion" },
      { label: "Heston Path Latency", value: "23.2 µs", detail: "Median Rust 252-step Broadie–Kaya Heston stochastic volatility path simulation via Criterion" },
      { label: "Welford Accumulator", value: "0.95 ms", detail: "Median TypeScript online Welford moment accumulation latency for 10,000 samples on Node v24.19.0" },
      { label: "Studio Workbenches", value: "14", detail: "Interactive quantitative research, simulation, optimization, and compute pages in @quanteon/app" }
    ],
    links: {
      demo: "https://quanteonlabs.vercel.app/",
      github: "https://github.com/xylium117/quanteon",
    }
  },
  {
    id: "eidolon",
    title: "Eidolon",
    tagline: "High-performance artificial life and evolutionary ecosystem simulator in C17, OpenGL 4.5, and SQL",
    category: "systems",
    categoryLabel: "Computational Biology",
    image: "assets/images/project_eidolon.png",
    featured: true,
    stats: {
      genome: "33 Diploid Genes",
      engine: "Pure C17 Core",
      shaders: "11 GLSL Shaders"
    },
    tags: [
      "C17",
      "OpenGL 4.5",
      "GLSL",
      "Compute Shaders",
      "Dear ImGui",
      "SQLite3",
      "PostgreSQL",
      "CMake",
      "AVX2",
      "Artificial Life"
    ],
    overview: "Eidolon is an open-source computational biology and evolutionary ecosystem simulation platform built around a portable, zero-per-tick-allocation C17 simulation kernel, real-time OpenGL 4.5 procedural SDF and compute-shader rendering, a Dear ImGui research workstation, and SQLite3/PostgreSQL lineage analytics. Rather than scripting evolutionary milestones or imposing centralized fitness functions, Eidolon lets natural selection, Lotka-Volterra predator-prey limit cycles, mutualistic/parasitic coevolution, and speciation emerge from diploid genetics, finite resource thermodynamics, and local sensory interactions.",
    highlights: [
      "Data-oriented C17 Structure-of-Arrays (SoA) engine with generational entity handles, deterministic 6-stream PCG32 PRNG, and AVX2-optimized worker-pool parallelism verified bit-identical across single- and multi-threaded runs.",
      "33-gene diploid genome with meiosis, crossover, phenotypic plasticity (thermal acclimatization and inducible armor), 4-stage ontogeny, circadian sleep/torpor, spatial cultural memory, and NEAT-style 108-synapse recurrent neural topology evolution.",
      "Multi-field 2D planetary biosphere featuring CFL-stabilized explicit 5-point reaction-diffusion, multi-species flora with seed dispersal and pollination, aquatic plankton, soil microbes, downhill river currents, moving weather fronts, and glacial sea-level/volcanic epochs.",
      "Self-sustaining multi-guild food web combining Holling Type III sigmoid predation, Beddington-DeAngelis predator interference, thermodynamically conserved symbiosis and macro-parasitism, and Red Queen genotype-specific pathogens.",
      "Zero-stall OpenGL 4.5 + GLSL 450 rendering pipeline with triple-buffered persistent coherent mapped VBOs, procedural multi-segment SDF organism anatomy, HDR bloom, and an optional GPU compute shader backend for 500k+ organism density and field updates.",
      "Interactive Dear ImGui research workstation with a live Organism Inspector, Deep Family Tree pedigree viewer, DFS Recursive Cladogram, 2D Trait-Space Radiation plot, Lotka-Volterra Phase Portrait, and live SQLite3 / versioned EID11 checkpoint persistence.",
      "Automated cross-platform CMake + GitHub Actions CI/CD pipeline with 9 passing CTest suites, Clang ASan/UBSan sanitizer verification, CodeQL static analysis, and standalone single-binary releases."
    ],
    metrics: [
      { label: "Lines of Code", value: "13,782", detail: "Total lines across simulation, shader, SQL, and UI sources" },
      { label: "Binary Footprint", value: "852.5 KB", detail: "Standalone Release eidolon.exe with OpenGL 4.5, ImGui, SQLite3, and icons" },
      { label: "Avg Tick Latency", value: "4.74 ms", detail: "Mean full-ecology tick time at 200 to 636 organisms (MSVC Release AVX2)" },
      { label: "Peak Throughput", value: "211.0 ticks/s", detail: "Single-thread Release simulation throughput with spatial grid and AI" },
      { label: "GPU Compute Scale", value: "524,288", detail: "Organisms and field cells dispatched per OpenGL 4.5 compute pass" },
      { label: "Evolvable Genes", value: "33", detail: "Diploid heritable traits spanning kinematics, morphology, and circadian phase" },
      { label: "Synapse Capacity", value: "108", detail: "Candidate recurrent neural connections with NEAT-style structural mutation" },
      { label: "GLSL Shaders", value: "11", detail: "Vertex, fragment, bloom, and OpenGL 4.5 compute shaders" },
      { label: "Lineage Ring Capacity", value: "262,144", detail: "Pre-allocated zero-heap O(children) ancestry entries per run" }
    ],
    links: {
      demo: "https://github.com/xylium117/eidolon/releases",
      github: "https://github.com/xylium117/eidolon"
    }
  },
  {
    id: 'veyll',
    title: 'Veyll',
    tagline: 'Temporal constraint-based programming language, deterministic solver, and O(1) reversible time-travel debugger (veyl, veylc, veyl-trace).',
    category: 'systems',
    categoryLabel: 'Programming Languages & Debugging',
    image: 'assets/images/project_veyll.png',
    featured: true,
    stats: {
      resolution: '17 Crates',
      sensors: '356 tl/s',
      model: '35,490 LOC',
    },
    tags: [
      'Rust',
      'Programming Language',
      'Temporal Constraints',
      'SMT-LIB2',
      'BLAKE3',
      'DAP',
      'LSP',
      'Deterministic Replay',
    ],
    overview: 'Veyll (v1.0.1) is a temporal constraint-based programming language where state is indexed explicitly by discrete logical time t, standing invariants prune invalid trajectories at the exact violating tick before commit, and reversible ~> transitions enable O(1) backward stepping. Paired with Veyll Trace (veyl-trace), the dual-workspace Rust architecture delivers a lexer/parser/HIR/MIR compiler, parallel SMT-LIB2/CEGAR solver, bytecode/WASM/C99/AOT backends, BLAKE3 Merkle-verified .vyltrace bundles, a composable query and watch engine, Ratatui TUI, DAP reverse-stepping server, and zero-CDN offline Web Inspector.',
    highlights: [
      'Temporal constraint paradigm indexing immutable coordinates via state X(t), standing constraint/invariant blocks, parallel branch forking, and invertible ~> transitions.',
      'Hand-written lexer, recursive-descent parser, lossless formatter, and HIR/MIR lowering (veyl-syntax, veyl-hir, veyl-mir) supporting 31 keywords, 4 scalar types, and 28 operators/delimiters.',
      'Deterministic parallel solver (veyl-solver) with strict BTreeMap/BTreeSet ordering, SMT-LIB2 (LIA/BV64/NRA/ADT) translation, CEGAR refinement, and exact-tick branch pruning.',
      'Reversible runtime and multi-target compiler (veyl-runtime, veyl-codegen, veylc, veyl) emitting .vylc bytecode, wasm32, C99, native x86_64/AArch64 AOT, and BLAKE3 Merkle-hashed .vyltrace bundles.',
      'Veyll Trace composable query engine (where, AND/OR/NOT, =~, between t=a..b, changed(Path), | select), temporal watch expressions (X(t - 1), delta(Path)), backward causality slicing, and multi-timeline diffing.',
      'CI and debugger surfaces spanning SARIF v2.1.0, JUnit XML, 7 trace export formats (DOT, Mermaid, NDJSON, CSV, Markdown, JSON diff, offline HTML), trace-dap reverse stepping (stepBack, reverseContinue), Ratatui trace-tui, and offline trace-web.',
      'Mechanized soundness proofs for reversibility, constraint pruning, and deterministic replay in Lean 4 (VeyllCore.lean) and Coq (VeyllCore.v), plus 4 libFuzzer targets in trace.',
      'Interactive documentation portal at veyll-lang.github.io/docs featuring scroll-choreographed execution graphs, live veyl-sh lesson playground, and 100-page reference manual.',
    ],
    metrics: [
      {
        label: 'Rust LOC',
        value: '35,490',
        detail: '75 .rs files: 21,794 LOC (40 files) in veyll + 13,696 LOC (35 files) in trace',
      },
      {
        label: 'Workspace Crates',
        value: '17',
        detail: '11 veyll compiler/runtime crates + 6 trace debugger crates across 299 tracked files',
      },
      {
        label: 'Solve Throughput',
        value: '356 tl/s',
        detail: '22.5 ms avg/run (22,497 µs) over 50 iterations on examples/ledger.vyl (release, i5-1235U)',
      },
      {
        label: 'CLI Check Latency',
        value: '90.9 ms',
        detail: '10-run median cold veyl check --timeline=all on ledger.vyl (81.0 ms min; veyl run 53.0 ms median)',
      },
      {
        label: 'Trace Query Latency',
        value: '60.9 ms',
        detail: '10-run median veyl-trace query on treasury_settlement.vyltrace (inspect 55.2 ms, diff 52.8 ms, verify 81.7 ms)',
      },
      {
        label: 'Release Binaries',
        value: '14.49 MB',
        detail: 'Combined x86_64 release binaries: veyl.exe (4.96 MB), veylc.exe (3.34 MB), veyl-trace.exe (6.19 MB)',
      },
      {
        label: 'CLI Subcommands',
        value: '47',
        detail: '20 veyl developer subcommands, 10 veylc compiler subcommands, and 17 veyl-trace subcommands',
      },
      {
        label: 'Language Keywords',
        value: '31',
        detail: 'Reserved keywords paired with 4 scalar types (Int, Float, Bool, String) and 28 operators/delimiters',
      },
      {
        label: 'Stdlib Modules',
        value: '26',
        detail: 'Deterministic std/ .vyl modules alongside 13 examples/ programs and 77 .vyl/.vyltest files (7,781 LOC)',
      },
    ],
    links: {
      demo: 'https://veyll-lang.github.io/docs/',
      github: 'https://github.com/veyll-lang/veyll',
    },
  },
  {
    id: 'veyll-loom',
    title: 'Veyll Loom',
    tagline: 'Temporal constraint-aware package registry, deterministic dependency resolver, and zero-trust cryptographic supply-chain manager.',
    category: 'systems',
    categoryLabel: 'Package Registry & Supply-Chain Security',
    image: 'assets/images/project_veyll_loom.png',
    featured: true,
    stats: {
      resolution: '6 Crates',
      sensors: '45.6 ms',
      model: '24,453 LOC',
    },
    tags: [
      'Rust',
      'Package Registry',
      'Constraint Solver',
      'Ed25519',
      'BLAKE3',
      'Transparency Log',
      'SBOM',
      'Supply-Chain Security',
    ],
    overview: 'Veyll Loom (v1.0.1) resolves SemVer version ranges jointly with temporal contract invariants (required_constraints ⊆ exported_constraints) across diamond dependency graphs. Built across 6 Rust crates with #![forbid(unsafe_code)] enforced on 35 source files, Loom packs canonical tar.zst .vylpkg archives, writes bit-identical veyl.lock files shared with veyl, anchors publishes in an append-only BLAKE3 Merkle transparency log (loom-tlog), and ships a self-hostable sparse-index server alongside an offline-first, zero-CDN web portal.',
    highlights: [
      'Three-class package taxonomy separating pure constraint packs (Knot), temporal data structures (Strand), and proof-carrying domain modules (Weave) with purity and layering enforcement.',
      'Backtracking SemVer + temporal contract resolver (loom-resolver) enforcing required_constraints ⊆ exported_constraints with minimal conflict derivations and Levenshtein remediation hints.',
      'Canonical .vylpkg archive format (sorted POSIX tar, LF normalization, mtime=0, zstd compression, decompression-bomb guards) addressed by BLAKE3-256 and locked deterministically in veyl.lock.',
      'Memory-safe Rust implementation with #![forbid(unsafe_code)] across 35 crate source files and 5 dedicated libFuzzer targets covering manifests, lockfiles, .vylpkg, sparse index, and HTTP routing.',
      'Self-hostable registry server (loom-server) and 16-module storage layer (loom-storage) supporting SQLite, S3 blob stores, RBAC/OIDC trusted publishing, rate tiers, and ETag/304 mirrors.',
      'Cryptographic supply-chain verification combining Ed25519 attestations, M-of-N multi-sig policies, signed security advisories, loom-tlog Merkle inclusion/consistency proofs, and CycloneDX/SPDX SBOMs.',
      '35 loom CLI subcommands covering init, add, lock, verify, compat, pack, publish, audit, sbom, key, tlog, vendor, mirror, air-gapped .vylbundle archives, and self-hosted serve.',
      'Offline-first, zero-CDN loom-web registry portal deployed publicly at veyll-lang.github.io/loom/ with interactive dependency graph, contract diff, and constraint explorer views.',
    ],
    metrics: [
      {
        label: 'Rust LOC',
        value: '24,453',
        detail: '53 .rs files + 2,044 LOC zero-CDN web portal JS across 173 tracked files (35 files forbid unsafe_code)',
      },
      {
        label: 'Workspace Crates',
        value: '6',
        detail: 'loom-core, loom-resolver, loom-storage, loom-web, loom-server, and loom CLI binary',
      },
      {
        label: 'Pack Latency',
        value: '45.6 ms',
        detail: '10-run release median loom pack (34.1 ms min, i5-1235U Win11), producing a 348-byte canonical .vylpkg',
      },
      {
        label: 'Lock Latency',
        value: '48.4 ms',
        detail: '10-run release median loom lock (30.4 ms min; loom check 58.7 ms median)',
      },
      {
        label: 'Registry API Latency',
        value: '61.7 ms',
        detail: '15 local HTTP requests to GET /api/v1/tlog/checkpoint on loom-server.exe (46.4 ms min)',
      },
      {
        label: 'Release Binaries',
        value: '18.50 MB',
        detail: 'Standalone x86_64 release binaries: loom.exe (10.84 MB) + loom-server.exe (7.66 MB)',
      },
      {
        label: 'CLI Subcommands',
        value: '35',
        detail: 'init, add, lock, check, verify, compat, pack, publish, audit, sbom, key, tlog, vendor, mirror, bundle, oidc, serve',
      },
      {
        label: 'HTTP & Index Routes',
        value: '45',
        detail: 'Sparse /index/*, /api/v1/tlog/*, /keys/*, /tokens/*, /oidc/*, /policies/multisig/*, /health, /metrics',
      },
      {
        label: 'Storage Modules',
        value: '16',
        detail: 'Bundled SQLite migrations, S3 blob store, ~/.loom cache with file locks, mirrors, .vylbundle, and 5 fuzzers',
      },
    ],
    links: {
      demo: 'https://veyll-lang.github.io/loom/',
      github: 'https://github.com/veyll-lang/loom',
    },
  },
  {
    id: 'veyll-vscode',
    title: 'Veyll for VS Code',
    tagline: 'Official VS Code, Cursor, Windsurf, and Open VSX extension integrating Veyll LSP, reversible DAP debugging, 1:2-slope Timeline DAGs, and Loom proofs.',
    category: 'systems',
    categoryLabel: 'Developer Tooling & Editor Integration',
    image: 'assets/images/project_veyll_vscode.png',
    featured: true,
    stats: {
      resolution: '46 Commands',
      sensors: '528.4 KB',
      model: '8,315 LOC',
    },
    tags: [
      'TypeScript',
      'VS Code Extension',
      'LSP',
      'DAP',
      'Webview',
      'TextMate Grammar',
      'Open VSX',
      'WCAG 2.1 AA',
    ],
    overview: 'Veyll for VS Code (veyll-lang.veyll v1.0.5) integrates the Veyll language server, veyl-trace reversible DAP debugger, and Loom package/proof explorer into Visual Studio Code (>=1.91.0) and Open VSX editors. Engineered with strict default-src \'none\' nonce CSP, zero external CDNs, lazy activation, and WCAG 2.1 AA geometric markers, it provides an offline 1:2-slope (63.43 deg) Timeline DAG custom editor for .vyltrace bundles, a META/proofs.json Proof Inspector, native workspace runner integration, and a 12-icon ecosystem file theme.',
    highlights: [
      'Two TextMate grammars (source.veyll, source.veyl-toml), pure TypeScript language analyzer (semantic tokens, document symbols, temporal inlay hints), and Draft-07 JSON Schemas for veyl.toml and veyl.lock.',
      'LSP diagnostics and toolchain bridge connecting veyl lsp --stdio, veyl check --verify (SMT/CEGAR), veyl fmt, veyl bench, veyl audit, and native VS Code diagnostic problem matchers.',
      'Reversible DAP integration (veyl-trace dap --stdio) supporting stepBack, reverseContinue, tick jumps, branch switching, causality slicing, --what-if counterfactuals, and .vyltrace.idx indexing.',
      'Two zero-CDN, nonce-CSP Webview panels (TimelineDagPanel with 1:2-slope 63.43 deg bifurcation geometry and ProofInspectorPanel for META/proofs.json receipts) plus custom editor veyll.traceEditor.',
      'Three branded Activity Bar view containers (veyll-explorer, veyll-trace, veyll-loom), 3 TreeViews with diamond-dependency detection, and 46 contributed workspace commands.',
      'Official Veyll Icons theme (veyll-file-icons) defining 12 custom SVG file icons mapped across 13 file extensions and 5 exact manifest/config filenames.',
    ],
    metrics: [
      {
        label: 'TS/JS LOC',
        value: '8,315',
        detail: '36 TypeScript + 2 .mjs files, 11 JSON schemas/grammars/manifests, and 23 SVGs across 131 tracked files',
      },
      {
        label: 'Extension Bundle',
        value: '528.4 KB',
        detail: 'esbuild production dist/extension.js (541,054 bytes, budgeted under 600 KB)',
      },
      {
        label: 'Webview Assets',
        value: '34.2 KB',
        detail: 'Zero-CDN local assets: timelineDag.js (22.12 KB), proofInspector.js (2.68 KB), webview.css (9.36 KB)',
      },
      {
        label: 'Build Latency',
        value: '2.49 s',
        detail: '3-run median node esbuild.config.mjs --production (2,480.3 ms min, i5-1235U Win11)',
      },
      {
        label: 'File Icons',
        value: '12',
        detail: 'Custom SVG icon definitions mapped across 13 file extensions and 5 exact manifest/config filenames',
      },
      {
        label: 'Contributed Commands',
        value: '46',
        detail: 'Paired with 15 settings, 3 Activity Bar containers, 3 TreeViews, 2 Webviews, 1 Custom Editor, and 2 grammars',
      },
    ],
    links: {
      demo: 'https://open-vsx.org/extension/veyll-lang/veyll',
      github: 'https://github.com/veyll-lang/vscode',
    },
  },
];
