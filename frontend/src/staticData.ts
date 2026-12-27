export const STATIC_DATA = {
  "profile": {
    "name": "Bondu Chandu",
    "headline": "M.Tech | GenAI, Agentic AI & Forward Deployed Engineering",
    "location": "NIT Jalandhar, Punjab, India",
    "education": [
      {
        "institution": "Dr. B. R. Ambedkar National Institute of Technology, Jalandhar",
        "degree": "M.Tech",
        "field": "",
        "period": "2025–2027",
        "cgpa": "7.96/10"
      },
      {
        "institution": "Jawaharlal Nehru Technological University, Ananthapur",
        "degree": "B.Tech",
        "field": "Computer Science and Engineering",
        "period": "",
        "cgpa": "7.66/10"
      }
    ],
    "experience": [
      {
        "role": "Machine Learning Intern",
        "organisation": "ISRO – SDSC SHAR",
        "repository": "https://github.com/chanduchowdary8978/LSTM-Weather-Prediction",
        "technologies": [
          "Python",
          "TensorFlow/Keras",
          "LSTM",
          "NumPy",
          "Pandas"
        ],
        "highlights": [
          "Developed an LSTM-based time-series forecasting model using 420K+ observations across 7 atmospheric variables.",
          "Implemented leakage-free preprocessing and circular encoding of wind-direction features for temporal representation.",
          "Achieved up to R² = 0.96 using a 24-hour lookback window and early stopping."
        ]
      }
    ],
    "achievements": [
      "GATE 2026 – AIR 8074 among 2,11,000+ candidates."
    ],
    "links": {
      "github": "https://github.com/chanduchowdary8978",
      "linkedin": "https://in.linkedin.com/in/bondu-chandu",
      "legacy_portfolio": "https://chanduchowdary8978.github.io/BonduChandu/",
      "email": "chanduchowdary8978@gmail.com"
    },
    "summary": "M.Tech student at NIT Jalandhar with a strong foundation in C/C++, Python, Data Structures and Algorithms, and core Computer Science fundamentals. Experienced in building GPU-accelerated applications, distributed computing systems, and performance-oriented software. Hands-on experience with Machine Learning, Generative AI, LLM-based applications, and backend development. Interested in designing scalable, efficient, and reliable software systems."
  },
  "skills": {
    "Generative AI & LLM Engineering": [
      "LLMs", "RAG", "Agentic AI", "LangChain", "LangGraph", "Prompt Engineering",
      "Embeddings", "Vector Search", "ChromaDB", "Qdrant", "Sentence Transformers",
      "Ollama", "Pydantic", "Structured Outputs", "Guardrails", "LLM Evaluation",
      "OpenAI API", "NVIDIA API"
    ],
    "Programming Languages": ["C", "C++", "Python", "SQL", "R"],
    "Machine Learning & Data Science": [
      "PyTorch", "TensorFlow/Keras", "Scikit-learn", "XGBoost", "NumPy", "Pandas",
      "Deep Learning", "Time-Series Analysis"
    ],
    "Computer Science Fundamentals": [
      "Data Structures and Algorithms", "Object-Oriented Programming", "Operating Systems",
      "Computer Architecture", "Computer Networks", "System Design", "DBMS"
    ],
    "Systems, GPU & Performance": [
      "Multithreading", "Distributed Systems", "Parallel Computing", "Linux", "Bash",
      "GPU Computing", "CUDA", "HPC", "Windows Subsystem for Linux", "PowerShell",
      "CUDA Optimization", "Performance Profiling", "Benchmarking",
      "Numerical and Matrix Computations"
    ],
    "Backend & Data Engineering": [
      "FastAPI", "REST APIs", "Docker", "MySQL", "SQLite", "PostgreSQL",
      "Git", "GitHub", "CMake", "VS Code", "pypdf", "PyMuPDF", "python-docx"
    ],
    "Cloud Infrastructure": ["AWS S3", "Qdrant Cloud"]
  },
  "projects": [
  {
    "slug": "chandu-rag-searcher",
    "repository": "https://github.com/chanduchowdary8978/ChanduRAGSearcher",
    "title": "ChanduRAGSearcher",
    "category": "Generative AI & Cloud-Native RAG",
    "stack": [
      "Python",
      "FastAPI",
      "LangGraph",
      "AWS S3",
      "OpenAI Embeddings",
      "Qdrant",
      "PostgreSQL",
      "NVIDIA Nemotron"
    ],
    "summary": "A cloud-native document search and chat system with direct-to-S3 uploads, asynchronous ingestion, permission-aware vector retrieval and grounded answers.",
    "details": [
      "Implemented a document lifecycle with PostgreSQL-backed state and browser-to-S3 presigned uploads.",
      "Built format-aware PDF, DOCX, TXT and Markdown extraction, overlapping chunking and OpenAI text-embedding-3-small vectors.",
      "Indexed chunks in Qdrant with tenant and document-level access filters so similarity search is not treated as authorization.",
      "Orchestrated retrieval and answer generation with LangGraph, NVIDIA Nemotron as the primary model and a configured OpenAI fallback.",
      "Added source metadata, guardrails and optional tracing; ingestion currently uses FastAPI in-process BackgroundTasks rather than a durable external queue."
    ],
    "metrics": [],
    "case_study": {
      "problem": "A useful document assistant must ingest files reliably, preserve document state, enforce access boundaries and produce answers traceable to source passages.",
      "architecture": [
        "The browser uploads the original document directly to S3 using a presigned URL.",
        "FastAPI coordinates document records and an in-process background ingestion task; PostgreSQL stores document lifecycle state.",
        "Extracted text is chunked with page metadata, embedded through OpenAI and indexed in Qdrant.",
        "LangGraph coordinates authenticated retrieval, evidence construction and answer generation; Qdrant filters enforce tenant and owner/group access."
      ],
      "engineering_decisions": [
        "Kept original files in object storage and searchable vectors in a dedicated vector database.",
        "Used stable chunk identifiers to make same-version ingestion retries idempotent.",
        "Applied authorization filters during vector retrieval rather than relying on prompt instructions.",
        "Separated retrieved evidence from conversation history and retained source metadata for attribution."
      ],
      "trade_offs": [
        "Keeping originals in S3 and vectors in Qdrant separates durable file storage from retrieval, but creates a cross-service lifecycle to coordinate.",
        "In-process BackgroundTasks keeps the prototype simple, but work is not durable across process restarts; a persistent queue would improve recovery at the cost of operating another service.",
        "Applying tenant and document ACL filters during retrieval strengthens access isolation, but makes every query and filter path more complex to test.",
        "Hosted embedding and inference APIs reduce local infrastructure, while introducing network latency, provider dependency and usage cost."
      ],
      "evidence": [
        "The documented implementation uses PostgreSQL, S3, OpenAI 1,536-dimensional embeddings, Qdrant and LangGraph.",
        "The project test suite reports 9/9 passing."
      ],
      "limitations": [
        "Ingestion uses in-process FastAPI BackgroundTasks rather than a durable external queue; process restarts can interrupt work.",
        "Scanned PDFs without OCR may not yield extractable text."
      ]
    }
  },
  {
    "slug": "chandu-mediguide-agent",
    "repository": "https://github.com/chanduchowdary8978/Chandu-MediGuide-Agent",
    "title": "Chandu MediGuide Agent",
    "category": "Multimodal GenAI & Medical Education",
    "stack": [
      "Python",
      "FastAPI",
      "LangGraph",
      "NVIDIA Nemotron",
      "OpenAI Embeddings",
      "Pinecone",
      "Tavily",
      "SQLite",
      "Whisper",
      "Text-to-Speech"
    ],
    "summary": "A multimodal medical education and triage assistant combining PDF-grounded retrieval, conditional web search, image observations and voice interaction with explicit medical-safety boundaries.",
    "details": [
      "Built a FastAPI application with LangGraph orchestration for retrieval, routing and response generation.",
      "Uses Pinecone for medical-document retrieval and Tavily for conditional external web search.",
      "Supports text, voice and image inputs, with NVIDIA Nemotron for chat and vision workflows.",
      "Integrates OpenAI embeddings and audio services, with SQLite conversation memory.",
      "Presents medical information with explicit safety boundaries rather than positioning the system as a replacement for professional diagnosis."
    ],
    "metrics": [],
    "case_study": {
      "problem": "Medical-information assistants need to combine document-grounded answers with current external context and multimodal inputs, while making their safety boundaries clear.",
      "architecture": [
        "A browser interface accepts text, voice and image input and sends requests to FastAPI.",
        "LangGraph coordinates retrieval and deterministic routing, with Pinecone providing medical-document context.",
        "Tavily search is conditionally invoked when external information is needed.",
        "NVIDIA Nemotron handles chat and vision tasks; OpenAI services provide embeddings and audio capabilities.",
        "SQLite stores conversation memory for the application."
      ],
      "engineering_decisions": [
        "Separate document retrieval from conditional web search so external browsing is not the default for every question.",
        "Route multimodal observations into the retrieval query and answer context.",
        "Keep explicit medical-safety boundaries in the response workflow."
      ],
      "trade_offs": [
        "Combining document retrieval with conditional web search broadens coverage, but requires clear source boundaries and careful handling of conflicting or stale evidence.",
        "Supporting text, voice and image inputs improves interaction flexibility, while increasing orchestration, testing and failure-surface complexity.",
        "Hosted model, embedding and audio services reduce self-hosting requirements, but add external latency, availability and usage-cost dependencies.",
        "Explicit medical-safety boundaries reduce the risk of overclaiming, but the assistant must remain educational and cannot replace clinician judgement."
      ],
      "evidence": [
        "The existing architecture walkthrough documents FastAPI, LangGraph, Pinecone, Tavily, NVIDIA Nemotron, OpenAI embeddings/audio and SQLite."
      ],
      "limitations": [
        "Retrieval and search quality depend on the supplied medical documents, external sources and routing thresholds.",
        "The prototype does not establish clinical validation or replace professional medical evaluation."
      ]
    }
  },
  {
    "slug": "cppml",
    "repository": "https://github.com/chanduchowdary8978/CppML",
    "title": "CppML — A C++20 Numerical Computing Library",
    "category": "GPU Computing & Numerical Software",
    "stack": [
      "C++20",
      "CUDA",
      "CMake",
      "Google Benchmark",
      "pybind11",
      "Python"
    ],
    "summary": "A from-scratch numerical computing and ML library with explicit CPU, CUDA and AUTO execution paths, least-squares solvers, Python bindings and correctness tests.",
    "details": [
      "Built contiguous float32 Matrix and Vector primitives and a public C++20 API for core numerical operations.",
      "Implemented batch-gradient-descent linear regression, Householder QR least squares, one-sided Jacobi SVD pseudoinverse, and regression metrics.",
      "Added CPU/CUDA/AUTO backend dispatch and Python access through pybind11.",
      "Validated randomized recovery, non-finite inputs, rank-deficient cases, extreme feature scales and CPU/GPU prediction consistency."
    ],
    "metrics": [
      {
        "label": "CUDA vs CPU",
        "value": "3.62×",
        "qualifier": "Separate profiled run: 13.795 ms CPU vs 3.806 ms CUDA; RTX 3050 Laptop"
      },
      {
        "label": "CUDA kernel-path optimization",
        "value": "~5×",
        "qualifier": "19.7 ms → 3.8 ms on the profiled workload"
      },
      {
        "label": "CUDA-enabled tests",
        "value": "191/191",
        "qualifier": "recorded project validation"
      }
    ],
    "case_study": {
      "problem": "A numerical library should expose algorithms and execution backends without hiding when acceleration helps, when it hurts, or how numerical failures are handled.",
      "architecture": [
        "C++20 public API over contiguous Matrix/Vector storage.",
        "Numerical operations and model implementations split into CPU and CUDA paths.",
        "AUTO dispatch estimates workload size; Python users reach the same core through pybind11."
      ],
      "engineering_decisions": [
        "Kept training tensors and intermediate gradients resident on the GPU during CUDA training to avoid repeated host/device transfers inside each epoch.",
        "Profiled the original gradient path: two separate gradient kernels dominated runtime. Replaced them with tiled partial-gradient computation, shared-memory reduction and a fused update path.",
        "Used Householder QR with column equilibration for full-rank least squares; retained Jacobi SVD for pseudoinverse/minimum-norm behavior on rank-deficient or underdetermined systems.",
        "Added finite-value checks, dimension validation, overflow checks and randomized CPU/GPU consistency tests."
      ],
      "trade_offs": [
        "CUDA accelerates sufficiently large workloads, but launch, allocation and transfer overhead make it slower on the smallest documented cases.",
        "Keeping training tensors resident on the GPU avoids repeated transfers, but increases device-memory residency during training.",
        "Householder QR is efficient for full-rank least squares; Jacobi SVD is retained for rank-deficient or underdetermined minimum-norm cases, with additional computational cost.",
        "AUTO dispatch avoids forcing one backend, but its operation threshold is hardware- and workload-dependent rather than universal."
      ],
      "evidence": [
        "On the documented i5-13450HX + RTX 3050 Laptop setup, the 8192 × 32, 20-epoch workload measured 13.795 ms on CPU and 3.806 ms on CUDA (3.624×).",
        "The profiled CUDA optimization reduced one 8192 × 32 training workload from approximately 19.7 ms to 3.8 ms (~5×).",
        "Recorded validation: 141/141 CPU-only tests and 191/191 CUDA-enabled tests passed."
      ],
      "limitations": [
        "CUDA loses on the two smallest documented workloads because launch, allocation and transfer overhead dominate.",
        "The provisional AUTO threshold is hardware- and workload-dependent, not universal.",
        "QR performance on larger matrices still needs optimization; sanitizer validation is documented as incomplete.",
        "Benchmarks are single-machine results, not universal comparisons against optimized numerical libraries."
      ]
    }
  },
  {
    "slug": "apnn",
    "title": "Adaptive Plastic Neural Networks — Large-Scale Experimental Study",
    "category": "Large-Scale Neural Network Research",
    "stack": [
      "Python",
      "PyTorch",
      "NVIDIA H100",
      "HPC",
      "Experiment Analysis"
    ],
    "summary": "A large experimental study of adaptive plasticity configurations, focused on the cost and throughput of evaluating many method–dataset–seed combinations.",
    "details": [
      "Evaluated 119,680 configurations across 17 methods, 4 datasets, 40 seeds, 11 plasticity levels and 4 α values.",
      "Analysed runtime distributions and experiment throughput on NVIDIA H100 GPUs.",
      "Reported average runtime of 7.71 seconds, median runtime of 6.14 seconds and throughput of 466.72 cells/hour."
    ],
    "metrics": [
      {
        "label": "Configurations",
        "value": "119,680"
      },
      {
        "label": "Methods × datasets",
        "value": "17 × 4"
      },
      {
        "label": "Throughput",
        "value": "466.72",
        "qualifier": "cells/hour"
      }
    ],
    "case_study": {
      "problem": "Large experimental grids can become an execution and analysis problem of their own: runtime variance, reproducibility and throughput matter as much as the model definition.",
      "architecture": [
        "A structured configuration grid spanning methods, datasets, random seeds and plasticity parameters.",
        "GPU-backed execution on NVIDIA H100 hardware.",
        "Runtime and throughput analysis across the resulting experiment cells."
      ],
      "engineering_decisions": [
        "Treat each configuration as an experiment cell so results can be compared across controlled dimensions.",
        "Use both mean and median runtime: the gap helps reveal skew and long-running configurations rather than hiding them behind a single average."
      ],
      "trade_offs": [
        "A broad configuration grid improves comparative coverage, but multiplies compute cost and makes experiment tracking and reproducibility essential.",
        "Reporting both mean and median runtime exposes skew in execution time, but neither alone describes tail latency or per-configuration variance.",
        "Throughput on NVIDIA H100 reflects the documented hardware and experiment setup; it should not be generalized to other accelerators or workloads."
      ],
      "evidence": [
        "119,680 configurations; 17 methods; 4 datasets; 40 seeds; 11 plasticity levels; 4 α values.",
        "Reported average runtime 7.71 s, median runtime 6.14 s and throughput 466.72 cells/hour."
      ],
      "limitations": [
        "Reported runtime and throughput describe the recorded H100 experiment setup and should not be treated as hardware-independent performance."
      ]
    }
  },
  {
    "slug": "local-sgd",
    "repository": "https://github.com/chanduchowdary8978/AdaLocalSGD-Communication-Efficient-Distributed-Training",
    "title": "Communication-Efficient Training with Local SGD",
    "category": "Distributed Model Training",
    "stack": [
      "Python",
      "PyTorch",
      "Local SGD",
      "ResNet-18",
      "CIFAR-10"
    ],
    "summary": "An experimental study of local-update intervals and synchronization frequency across four logical workers, simulated in one process, under IID and non-IID data partitions.",
    "details": [
      "Compared Local SGD and AdaLocalSGD across synchronization intervals K ∈ {5, 10, 20, 50, 100}.",
      "Studied the communication-versus-optimization trade-off under IID and non-IID worker data.",
      "In the recorded IID CIFAR-10 / ResNet-18 / four-worker comparison, Local SGD used 1,960 mean communication rounds at K = 5 and 98 at K = 100 (20× fewer rounds). This is a synchronization-count comparison, not a wall-clock speedup."
    ],
    "metrics": [
      {
        "label": "Workers",
        "value": "4"
      },
      {
        "label": "Communication interval",
        "value": "K = 5–100"
      },
      {
        "label": "Round reduction",
        "value": "20×",
        "qualifier": "Local SGD K=5 vs K=100; 1,960 vs 98 mean rounds"
      }
    ],
    "case_study": {
      "problem": "In distributed optimization, synchronizing after every local update can make communication a bottleneck. Increasing local work reduces synchronization frequency but can increase divergence between worker models.",
      "architecture": [
        "Four logical workers, each with a local model and data shard; the repository simulates worker scalability in one Python process rather than launching physical worker processes.",
        "Local updates for K epochs, followed by parameter synchronization and a shared global evaluation.",
        "Experiments vary K and compare IID with non-IID data distributions."
      ],
      "engineering_decisions": [
        "Treat K as an experimental control, not a magic constant: it changes communication frequency and optimization behavior together.",
        "Compare communication rounds separately from elapsed time; fewer rounds do not automatically imply proportionally lower wall-clock time.",
        "Include non-IID partitions because equal local progress does not guarantee equally aligned worker updates."
      ],
      "trade_offs": [
        "Larger local-update intervals reduce synchronization rounds, but can increase divergence between worker models, especially with non-IID data.",
        "Smaller intervals synchronize more often and constrain drift, but increase communication overhead.",
        "Four logical workers make controlled comparisons reproducible, but the single-process simulation does not measure real network latency, contention or cluster scaling.",
        "Communication-round counts are an algorithmic proxy; fewer rounds do not guarantee proportional wall-clock speedup."
      ],
      "evidence": [
        "The repository's archived IID CIFAR-10 / ResNet-18 / four-worker, five-seed comparison reports Local SGD K=5 at 84.594% mean test accuracy and 1,960 mean communication rounds; K=100 at 84.206% and 98 rounds; AdaLocalSGD at 84.374% and 435.4 rounds.",
        "The 1,960-to-98 comparison is 20× fewer algorithmic synchronization rounds. These are simulated-worker experiment results, not measured network packets or cluster bandwidth."
      ],
      "limitations": [
        "Workers are simulated in one process; communication rounds are algorithmic synchronization counts, not physical network traffic.",
        "The 20× figure compares synchronization rounds, not measured end-to-end speedup."
      ]
    }
  },
  {
    "slug": "distributed-fraud-detection",
    "repository": "https://github.com/chanduchowdary8978/Distributed-Fraud-Detection-using-LocalSGD-PyTorch",
    "title": "Distributed Fraud Detection with LocalSGD",
    "category": "Distributed ML Systems & Fraud Detection",
    "stack": [
      "Python",
      "PyTorch",
      "FastAPI",
      "Docker",
      "YAML",
      "Network Simulation"
    ],
    "summary": "A configurable fraud-detection experimentation platform that combines centralized and LocalSGD training with five data-center shards, simulated network topologies, monitoring and model-serving APIs.",
    "details": [
      "Implemented centralized and LocalSGD training with configurable K ∈ {1, 5, 10, 20, 50, 100}.",
      "Added ring, star, tree, fully-connected and custom network-topology simulation with latency, bandwidth and communication-cost metrics.",
      "Exposed prediction, batch prediction, model information and health endpoints through FastAPI; packaged the service with Docker.",
      "The LocalSGD implementation documents a logical single-process simulation: it does not use real RPC, multiprocessing or physical inter-node networking."
    ],
    "metrics": [
      {
        "label": "Workers / shards",
        "value": "5"
      },
      {
        "label": "ROC-AUC",
        "value": "0.9902",
        "qualifier": "centralized baseline"
      },
      {
        "label": "Recall",
        "value": "51.35%",
        "qualifier": "centralized baseline"
      },
      {
        "label": "F1",
        "value": "0.6747",
        "qualifier": "centralized baseline"
      }
    ],
    "case_study": {
      "problem": "Fraud datasets are highly imbalanced: headline accuracy can look excellent while a large share of fraudulent transactions are missed. The engineering question is how to study model quality alongside communication and serving behavior.",
      "architecture": [
        "Data preparation and five regional shards feed worker-local training.",
        "Centralized and LocalSGD strategies share the training components; LocalSGD averages trainable parameters after K local epochs.",
        "A network simulator models ring, star, tree, fully-connected and custom topologies, collecting latency, bytes transferred, synchronization time and bandwidth utilization.",
        "FastAPI exposes health, metrics, model information, single prediction, batch prediction and model reload; Docker packages the service."
      ],
      "engineering_decisions": [
        "Reused a common Trainer for epoch-level training and evaluation rather than duplicating optimizer/loss logic in the LocalSGD orchestrator.",
        "Gave each worker its own artifact directory to prevent checkpoint and metrics collisions.",
        "Used a fixed shard order and equal arithmetic parameter averaging for deterministic synchronization.",
        "Kept network simulation explicit: simulated latency and topology metrics are not presented as measurements from a real distributed cluster."
      ],
      "trade_offs": [
        "Centralized training provides a reference baseline, while LocalSGD explores communication-aware updates; the latter's quality must be judged against the same operating point and dataset split.",
        "Configurable topology simulation enables controlled latency and bandwidth experiments, but simulated network costs are not measurements from a physical cluster.",
        "High ROC-AUC and accuracy coexist with 51.35% recall at the reported centralized operating point, so reducing false negatives may require accepting more false positives through threshold tuning.",
        "Five logical shards support partitioned experiments, but the single-process implementation does not demonstrate real multi-node execution or network fault handling."
      ],
      "evidence": [
        "The README reports centralized-baseline accuracy 99.936%, precision 98.38%, recall 51.35%, F1 0.6747, ROC-AUC 0.9902 and PR-AUC 0.7655.",
        "The implementation supports configurable local epochs, synchronization rounds, optimizers, schedulers, gradient clipping, early stopping and optional AMP."
      ],
      "limitations": [
        "LocalSGD and network behaviour are logical single-process simulations, not physical multi-node execution.",
        "Centralized baseline metrics must not be attributed to LocalSGD without matching experiment results.",
        "At the reported operating point, 51.35% recall means many positive fraud cases are missed; accuracy alone is misleading."
      ]
    }
  },
  {
    "slug": "thermal-throttling",
    "repository": "https://github.com/chanduchowdary8978/Performance-Aware-Thermal-Throttling-Prediction-using-System-Telemetry",
    "title": "Performance-Aware Thermal Throttling Prediction",
    "category": "System Telemetry & Predictive ML",
    "stack": [
      "Python",
      "XGBoost",
      "HWiNFO",
      "Time-Series Features",
      "Pandas"
    ],
    "summary": "A telemetry-driven study that predicts CPU thermal behavior using lagged, rolling and trend features instead of treating each sensor sample as an isolated snapshot.",
    "details": [
      "Cleaned and aligned HWiNFO logs collected across idle, light and heavy workloads; removed throttling outcome flags from model inputs.",
      "Built lag features (1, 2, 3, 5, 10, 20), rolling averages (3, 5, 10, 20, 50) and first-order trends.",
      "Trained an XGBoost classifier for throttling and a regressor for CPU package temperature.",
      "Temperature regression reached MAE ≈ 0.73 °C, RMSE ≈ 1.53 °C and R² ≈ 0.355 on the documented test split."
    ],
    "metrics": [
      {
        "label": "MAE",
        "value": "0.73 °C"
      },
      {
        "label": "RMSE",
        "value": "1.53 °C"
      },
      {
        "label": "R²",
        "value": "0.355"
      }
    ],
    "case_study": {
      "problem": "Thermal throttling is a dynamic physical process. A single sensor snapshot cannot fully describe heat accumulation, delayed response, fan policy or workload history.",
      "architecture": [
        "HWiNFO CSV logs from idle, light and heavy workloads are cleaned and schema-aligned.",
        "Leakage-prone outcome flags are removed from input features.",
        "Temporal feature generation adds lags, rolling averages and first differences across relevant telemetry signals.",
        "Separate XGBoost models handle throttling classification and CPU package temperature regression."
      ],
      "engineering_decisions": [
        "Represent system state with recent history, not only current temperature/power values.",
        "Use multiple lag horizons to capture both short-term changes and slower thermal response.",
        "Treat classification threshold selection as a precision–recall trade-off because throttling events are rare.",
        "Report regression metrics together: MAE describes typical absolute error, RMSE penalizes larger misses, and R² describes explained variance."
      ],
      "trade_offs": [
        "Temporal lag and rolling features capture thermal history better than isolated snapshots, but require a reliable recent telemetry window and add feature-generation work.",
        "Longer history windows can capture slower thermal dynamics, but may increase sensitivity to missing samples and workload changes.",
        "Classification thresholds trade precision against recall for rare throttling events; the operating threshold should reflect the cost of missed events versus false alarms.",
        "Temperature regression remains constrained by unobserved fan policy, ambient temperature, cooling condition and background activity."
      ],
      "evidence": [
        "The documented regression test results are MAE ≈ 0.73 °C, RMSE ≈ 1.53 °C and R² ≈ 0.355.",
        "The README records snapshot-only R² below zero, short temporal features around 0.20, and extended temporal features plus tuning around 0.355."
      ],
      "limitations": [
        "Unobserved fan and firmware policies, ambient temperature, cooling condition and background activity limit predictability.",
        "The system is partially observable and noisy; moderate R² can coexist with a sub-1 °C MAE.",
        "The README does not publish a numeric classification score, so none is claimed."
      ]
    }
  }
,
[
    {
      "slug": "cardiovascular-risk-decision",
      "repository": "https://github.com/chanduchowdary8978/Uncertainty-Aware-Cardiovascular-Risk-Decision-System",
      "title": "Uncertainty-Aware Cardiovascular Risk Decision System",
      "category": "Reliable ML & Decision Systems",
      "stack": [
        "Python",
        "scikit-learn",
        "LightGBM",
        "SHAP",
        "Calibration",
        "Bootstrap"
      ],
      "summary": "An end-to-end decision-support experiment combining probability calibration, bootstrap prediction variability and cost-sensitive thresholds instead of treating every classifier score as a certain decision.",
      "details": [
        "Compared Logistic Regression, KNN, Random Forest, Gradient Boosting and LightGBM using stratified cross-validation; the best documented ROC-AUC is approximately 0.80.",
        "Used reliability curves and Brier score to examine probability calibration.",
        "Estimated prediction variability with bootstrap resampling; the resulting intervals are model/sampling variability, not automatically calibrated clinical confidence intervals.",
        "Optimized decision thresholds under an explicit false-negative cost and tested missingness, measurement noise and age-based distribution shifts.",
        "Used SHAP for global and local feature interpretation."
      ],
      "metrics": [
        {
          "label": "Best model ROC-AUC",
          "value": "~0.80",
          "qualifier": "documented dataset/split result"
        }
      ],
      "case_study": {
        "problem": "A binary risk score is not a complete decision: probabilities need calibration, prediction uncertainty needs to be visible, and error costs are asymmetric.",
        "architecture": [
          "Preprocess the cardiovascular dataset and derive BMI, pulse pressure and mean arterial pressure features.",
          "Train and compare candidate classifiers using stratified cross-validation.",
          "Calibrate predicted probabilities and estimate bootstrap prediction variability.",
          "Choose a threshold using an explicit error-cost objective, then map risk and uncertainty to a defer-aware decision policy."
        ],
        "engineering_decisions": [
          "Separate ranking quality, probability calibration, bootstrap variability and decision thresholds because they answer different questions.",
          "Use a defer/review outcome when predicted risk is high but uncertainty is also high.",
          "Use SHAP for model interpretation without treating feature attribution as causal evidence."
        ],
        "trade_offs": [
          "Cost-sensitive thresholds can improve sensitivity to high-risk cases, but the result depends on assumed error costs and the selected dataset.",
          "Bootstrap variability makes instability visible, but adds computational cost and is not automatically a calibrated patient-level confidence interval.",
          "Adding a defer state avoids forced decisions in uncertain cases, but requires a defined downstream review process."
        ],
        "evidence": [
          "The README reports a best-model ROC-AUC of approximately 0.80.",
          "The documented pipeline includes calibration, Brier score, bootstrap prediction variability, cost-sensitive threshold analysis and robustness checks."
        ],
        "limitations": [
          "The dataset is partly synthetic and does not establish clinical validity.",
          "No longitudinal or time-to-event modelling is included; external validation and clinician-led evaluation would be required before any real-world use.",
          "SHAP associations are not causal effects, and bootstrap variability is not automatically a calibrated clinical confidence interval."
        ]
      }
    },
    {
      "slug": "diabetes-risk-prediction",
      "repository": "https://github.com/chanduchowdary8978/Diabetes-Risk-Prediction",
      "title": "Diabetes Risk Prediction & Decision Pipeline",
      "category": "Applied ML & Imbalanced Classification",
      "stack": [
        "Python",
        "Pandas",
        "scikit-learn",
        "XGBoost",
        "Optuna",
        "SHAP"
      ],
      "summary": "A tabular ML pipeline for imbalanced survey data, emphasizing PR-AUC, probability calibration, validation-based threshold selection, subgroup checks and robustness rather than accuracy alone.",
      "details": [
        "Worked with approximately 250K BRFSS-style survey samples and a roughly 6:1 class imbalance.",
        "Compared Logistic Regression, Random Forest and XGBoost, tuning XGBoost with Optuna and three-fold cross-validation for PR-AUC.",
        "Applied Platt or isotonic calibration and selected a decision threshold on validation data to maximize recall subject to precision ≥ 0.30.",
        "Evaluated subgroup metrics, bootstrap stability, SHAP consistency, binary-feature noise and missing-BMI inference.",
        "Documented held-out results of ROC-AUC ≈ 0.81 and PR-AUC ≈ 0.44."
      ],
      "metrics": [
        {
          "label": "ROC-AUC",
          "value": "~0.81",
          "qualifier": "documented held-out split"
        },
        {
          "label": "PR-AUC",
          "value": "~0.44",
          "qualifier": "documented held-out split"
        },
        {
          "label": "Class imbalance",
          "value": "~6:1",
          "qualifier": "survey dataset"
        }
      ],
      "case_study": {
        "problem": "In an imbalanced health-survey classification problem, a model can appear strong on accuracy while missing positive cases. Probability quality and decision thresholds matter alongside ranking metrics.",
        "architecture": [
          "Clean and explore approximately 250K BRFSS-style survey rows, then use stratified train, validation and test splits.",
          "Engineer BMI categories, age-by-BMI interaction and health-burden features.",
          "Compare baseline and candidate models; tune XGBoost with Optuna and cross-validation using PR-AUC.",
          "Calibrate probabilities, select a threshold on validation data and evaluate the held-out test set.",
          "Inspect subgroup performance, bootstrap stability, SHAP explanations and robustness to noise or missing BMI."
        ],
        "engineering_decisions": [
          "Use PR-AUC as a primary ranking metric because the positive class is relatively rare.",
          "Keep threshold selection on validation data rather than tuning against the final test set.",
          "Evaluate calibration separately from ranking quality and use an explicit precision constraint when selecting a recall-oriented threshold.",
          "Inspect subgroup and robustness results as diagnostics rather than treating them as proof of fairness or safety."
        ],
        "trade_offs": [
          "Recall-oriented thresholds can identify more positive cases, but may increase false positives; the precision constraint encodes an experiment-specific policy.",
          "Calibration can improve probability reliability, but does not guarantee transportability to another population.",
          "Feature engineering and model tuning improve the documented benchmark, but missing-value handling is not fully integrated into the inference pipeline."
        ],
        "evidence": [
          "The README documents approximately 250K survey samples with roughly 6:1 class imbalance.",
          "The held-out results are ROC-AUC ≈ 0.81 and PR-AUC ≈ 0.44.",
          "The workflow includes threshold selection on validation data, calibration, subgroup analysis and robustness checks."
        ],
        "limitations": [
          "This is retrospective modelling on cross-sectional survey data, not a diagnostic tool.",
          "Self-reported survey variables do not establish diagnosis or causation.",
          "Results are specific to the documented split and pipeline; external validation is not established.",
          "Missing-value handling is not fully integrated."
        ]
      }
    }
  ]
]
} as const;

export const FAQ_ANSWERS: Record<string, string> = {
  "Explain my CppML project and its performance results.": "CppML is a C++20 numerical-computing and machine-learning library with CPU, CUDA and AUTO execution paths. It includes Matrix/Vector primitives, batch-gradient-descent linear regression, Householder QR least squares, a Jacobi SVD pseudoinverse, regression metrics and Python bindings through pybind11. On the documented 8192 × 32, 20-epoch workload, CUDA ran in 3.806 ms versus 13.795 ms on CPU (about 3.62× faster). CUDA is not always faster: launch, allocation and transfer overhead dominate the smallest workloads.",
  "What did I work on during my ISRO internship?": "I worked as a Machine Learning Intern at ISRO – SDSC SHAR. I developed an LSTM time-series forecasting model using more than 420,000 observations across seven atmospheric variables. The work included leakage-free preprocessing and circular encoding for wind-direction features. The documented best result reached R² = 0.96 with a 24-hour lookback window and early stopping.",
  "How did I use LSTM for atmospheric forecasting?": "I used an LSTM model for multivariate atmospheric time-series forecasting during my ISRO – SDSC SHAR internship. The dataset contained 420K+ observations across seven atmospheric variables. The preprocessing was designed to avoid leakage, and wind direction was represented with circular encoding rather than treated as an ordinary linear variable. With a 24-hour lookback window and early stopping, the recorded result reached R² = 0.96.",
  "Explain my Adaptive Plastic Neural Networks research.": "The Adaptive Plastic Neural Networks work is a large-scale experimental study of plasticity configurations. The documented grid covered 119,680 configurations across 17 methods, four datasets, 40 seeds, 11 plasticity levels and four α values. The study analysed runtime distributions and experiment throughput on NVIDIA H100 GPUs. The recorded average runtime was 7.71 seconds, the median was 6.14 seconds and throughput was 466.72 experiment cells per hour. ",
  "What is my experience with CUDA and GPU computing?": "My CUDA work is demonstrated by CppML, a C++20 numerical-computing library with CPU, CUDA and AUTO execution paths. I profiled its gradient-training path and replaced two separate gradient kernels with tiled partial-gradient computation, shared-memory reduction and a fused update path. On the documented 8192 × 32 workload, the measured CUDA runtime was 3.806 ms versus 13.795 ms on CPU. The project also records that CUDA loses on the smallest workloads because launch and data-transfer overhead can dominate.",
  "Describe my Local SGD distributed training work.": "The AdaLocalSGD repository studies ResNet-18 on CIFAR-10 and compares synchronization strategies and local-update intervals under IID and non-IID partitions, using four logical workers simulated in one process. In the archived IID, four-logical-worker, five-seed comparison, Local SGD K=5 recorded 1,960 mean communication rounds and 84.594% mean test accuracy; K=100 recorded 98 rounds and 84.206%. AdaLocalSGD recorded 435.4 rounds and 84.374%. Workers are simulated in one process. The 20× reduction from K=5 to K=100 is a synchronization-count result, not a wall-clock speedup.",
  "How did I reduce communication rounds in Local SGD?": "I varied the Local SGD synchronization interval K, allowing logical workers to perform local updates before parameter averaging. In the archived IID CIFAR-10 / ResNet-18 comparison, four simulated workers used 1,960 mean rounds at K=5 and 98 at K=100 (20× fewer rounds); mean test accuracy was 84.594% and 84.206%, respectively. This is an algorithmic synchronization-count comparison, not a physical network or wall-clock speedup.",
  "Explain my distributed fraud detection project.": "The distributed fraud-detection project is a configurable experimentation and serving platform. It supports centralized and LocalSGD training across five data-center shards, simulated ring/star/tree/fully-connected/custom network topologies, and network-cost metrics. FastAPI provides prediction, batch prediction, model-information and health endpoints, and Docker packages the service. An important limitation is explicit in the project record: LocalSGD is a logical single-process simulation, not physical multi-node execution using RPC or multiprocessing.",
  "What metrics did my fraud detection model achieve?": "The documented centralized baseline reports 99.936% accuracy, 98.38% precision, 51.35% recall, 0.6747 F1, 0.9902 ROC-AUC and 0.7655 PR-AUC. The dataset is imbalanced, so accuracy alone is misleading: 51.35% recall means many positive fraud cases are still missed at the reported operating point. These metrics belong to the centralized baseline and should not be attributed to LocalSGD without a matching experiment result.",
  "Tell me about my thermal throttling prediction project.": "This project predicts CPU thermal behavior from HWiNFO telemetry. I aligned logs from idle, light and heavy workloads, removed outcome flags from model inputs, and generated lag features, rolling averages and first-order trends. XGBoost was used for throttling classification and CPU package-temperature regression. The documented temperature-regression results are MAE ≈ 0.73 °C, RMSE ≈ 1.53 °C and R² ≈ 0.355. Unobserved factors such as fan policy, ambient temperature and cooling condition limit predictability.",
  "Which programming languages do I use?": "My resume lists C, C++, Python, SQL and R. My project work specifically uses C++20 and CUDA for numerical computing, and Python for machine learning, data processing, experimentation and API development.",
  "What are my systems and architecture skills?": "My listed systems skills include Linux, multithreading, concurrency, distributed systems, parallel computing, CUDA, GPU computing and high-performance computing. The portfolio also documents work with computer architecture, computer networks, operating systems and database-management concepts.",
  "What machine learning frameworks have I used?": "The portfolio lists PyTorch, TensorFlow, Keras, scikit-learn and XGBoost. They appear across work involving LSTM time-series forecasting, neural-network experiments, distributed-training studies, fraud detection and thermal-behavior prediction.",
  "What is my experience with generative AI and RAG?": "My portfolio lists large language models, natural-language processing, retrieval-augmented generation, Hugging Face, prompt engineering and agent workflows among my generative-AI and NLP skills. ",
  "What HPC and performance engineering work have I done?": "My high-performance-computing work includes C++20 numerical computing, CUDA acceleration, CPU/GPU benchmarking, profiling and distributed-training experiments. In CppML, I measured CPU and CUDA execution, optimized a gradient path using tiled partial gradients and shared-memory reduction, and retained caveats about small-workload overhead and hardware-dependent dispatch thresholds. My APNN study also analysed large experiment-grid throughput on NVIDIA H100 GPUs.",
  "Which projects demonstrate C++ expertise?": "CppML is the clearest C++ project. It is a C++20 numerical-computing library with contiguous Matrix and Vector primitives, linear regression, Householder QR least squares, a Jacobi SVD pseudoinverse, CPU/CUDA/AUTO dispatch and Python bindings through pybind11. Its record includes numerical validation for rank-deficient cases, non-finite values, extreme feature scales and CPU/GPU prediction consistency.",
  "Which projects demonstrate distributed systems knowledge?": "The distributed fraud-detection platform demonstrates service and network-architecture work: five data-center shards, configurable training strategies, simulated network topologies, communication-cost metrics, FastAPI model-serving endpoints and Docker packaging. The Local SGD study explores synchronization frequency across four workers. The fraud-detection implementation explicitly describes its network and LocalSGD behavior as simulation rather than real multi-node execution.",
  "What is my current degree and academic background?": "I am pursuing an M.Tech at Dr. B. R. Ambedkar National Institute of Technology, Jalandhar, for the 2025–2027 period. My undergraduate degree is a B.Tech in Computer Science and Engineering from Jawaharlal Nehru Technological University, Ananthapur.",
  "What are my CGPAs?": "My current M.Tech CGPA is 7.96/10 at NIT Jalandhar. My B.Tech CGPA is 7.66/10 from Jawaharlal Nehru Technological University, Ananthapur, and my Class XII CGPA is 9.71/10 from Sri Chaitanya Junior College.",
  "What was my GATE 2026 rank?": "My portfolio records GATE 2026 – All India Rank 8074 among more than 211,000 candidates.",
  "Summarize my strongest technical achievements.": "The documented highlights include an LSTM atmospheric-forecasting result of R² = 0.96 during my ISRO internship; CppML CUDA execution measured at about 3.62× the CPU runtime on one specified workload; a C++20 numerical library with QR and SVD solvers and Python bindings; a large APNN experiment study covering 119,680 configurations; and a telemetry-based thermal regression result with MAE ≈ 0.73 °C. Each metric is tied to its stated workload or experiment rather than presented as a universal result.",
  "What tools and frameworks do I work with?": "My resume lists C, C++, Python, SQL, R, CUDA, Linux, Bash, FastAPI, REST APIs, Docker, MySQL, SQLite, Git, GitHub, CMake, PyTorch, TensorFlow/Keras, scikit-learn, XGBoost, NumPy and Pandas, along with the listed LLM/RAG tools. The specific combination varies by project.",
  "What kind of engineering problems do I focus on?": "My work focuses on the intersection of machine learning and systems engineering: numerical computing, GPU acceleration, distributed training, model evaluation, time-series forecasting, performance profiling and scalable software. I am interested in understanding trade-offs such as computation versus communication, CPU versus GPU overhead, and model quality versus operational constraints.",
  "How does my research connect to practical engineering?": "The projects connect experimental methods to engineering constraints. CppML examines numerical correctness and when GPU acceleration is worthwhile. Local SGD studies the communication-versus-optimization trade-off. Fraud detection distinguishes model metrics from class-imbalance effects and simulation from real distributed execution. Thermal prediction uses temporal telemetry features to model a physical system with hidden drivers. ",
  "Give me a concise professional introduction.": "I am Bondu Chandu, an M.Tech student at NIT Jalandhar focused on machine learning systems, high-performance computing and software engineering. My work spans C++20 numerical computing, CUDA acceleration, distributed-training experiments, time-series forecasting and ML-based systems analysis. I enjoy building systems and evaluating them with careful attention to correctness, performance and practical limitations.",

  "Explain CppML and its CPU/GPU performance results.": "CppML is a C++20 numerical-computing library with contiguous Matrix/Vector primitives, linear regression, Householder QR least squares, a Jacobi SVD pseudoinverse, CPU/CUDA/AUTO dispatch and pybind11 bindings. On the documented 8192 × 32, 20-epoch workload, CUDA measured 3.806 ms versus 13.795 ms on CPU (3.62×). CUDA was slower on the smallest cases because launch, allocation and transfer overhead dominated. The result is workload-specific, not a universal GPU speedup.",
  "What did I build during my ISRO internship?": "During my Machine Learning Internship at ISRO – SDSC SHAR, I developed an LSTM time-series forecasting model using 420K+ observations across seven atmospheric variables. The work included leakage-aware preprocessing and circular encoding for wind direction. The best documented result reached R² = 0.96 with a 24-hour lookback and early stopping.",
  "What does my Adaptive Plastic Neural Networks study measure?": "The APNN work is a large-scale experimental study of adaptive-plasticity configurations. Its grid covered 119,680 configurations across 17 methods, four datasets, 40 seeds, 11 plasticity levels and four α values. The recorded NVIDIA H100 experiment throughput was 466.72 cells/hour, with mean runtime 7.71 seconds and median runtime 6.14 seconds. These are execution measurements, not claims of model-accuracy improvement.",
  "What did my Local SGD experiments establish?": "The Local SGD study compares synchronization intervals for four logical workers on CIFAR-10 / ResNet-18 under IID and non-IID partitions. In the archived IID comparison, Local SGD used 1,960 mean communication rounds at K=5 and 98 at K=100, a 20× reduction in synchronization count. Test accuracy also changed, so fewer rounds must not be presented as a wall-clock speedup or a free optimization improvement. Workers were simulated in one process.",
  "Explain my distributed fraud-detection system and its metric limitations.": "The project combines centralized and LocalSGD training experiments, five logical data-center shards, configurable network-topology simulation, monitoring metrics and FastAPI model-serving endpoints. Its documented centralized baseline reports 99.936% accuracy, 98.38% precision, 51.35% recall, 0.6747 F1, 0.9902 ROC-AUC and 0.7655 PR-AUC. The low recall matters: many positive fraud cases are missed at that operating point. The shard/network and LocalSGD behaviour is simulated in one process, not physical multi-node execution.",
  "How does my thermal-throttling prediction project work?": "The project models CPU thermal behaviour from HWiNFO telemetry. It aligns idle/light/heavy workload logs, removes outcome flags from model inputs and builds lag, rolling-average and trend features. XGBoost is used for throttling classification and CPU package-temperature regression. Documented regression results are MAE ≈ 0.73 °C, RMSE ≈ 1.53 °C and R² ≈ 0.355. Fan policy, ambient temperature, cooling condition and background activity remain partially unobserved drivers.",
  "How is ChanduRAGSearcher architected?": "ChanduRAGSearcher is a cloud-native document search and chat system. The browser uploads originals directly to S3 with presigned URLs; FastAPI and PostgreSQL manage document state; format-aware extraction creates page-aware overlapping chunks; OpenAI text-embedding-3-small vectors are indexed in Qdrant; and LangGraph coordinates authenticated retrieval and grounded answer generation with NVIDIA Nemotron as primary model. Tenant and owner/group filters are applied during retrieval. Ingestion currently uses in-process BackgroundTasks, not a durable queue, and scanned PDFs without OCR may not yield text.",
  "What makes MediGuide Agent multimodal, and what are its safety limits?": "Chandu MediGuide Agent combines text, voice and image input with PDF-grounded retrieval and conditional web search. FastAPI and LangGraph coordinate workflows, Pinecone stores document vectors, Tavily supports external search, NVIDIA Nemotron handles chat/vision, OpenAI services provide embeddings/audio, and SQLite stores conversation memory. It is an educational assistant, not a diagnostic or prescribing system. The prototype is not clinically validated; retrieval quality, OCR and production patient-data controls remain limitations.",
  "What does NemoShell automate on Windows?": "NemoShell is a Windows desktop assistant that turns English or Tenglish requests into controlled local actions. Its workflow combines a natural-language command bar and optional voice input, ranked file/folder discovery, application and development-service discovery, typed action plans, policy validation and execution with observed results. The documented stack includes Python, PySide6, hosted NVIDIA Nemotron, SQLite and PowerShell. The key design boundary is that model-proposed actions are validated and resolved against local capabilities before execution.",
  "How does ChanduLAN secure local file sharing?": "ChanduLAN connects a Windows host and Android client for local-network file sharing. It supports mDNS/Android NSD discovery or manual host entry, password-based pairing followed by bearer-token authentication, explicit share IDs, canonical path-containment checks, and streaming of files, ZIPs and media with progress/history. Windows remains the source of truth: Android can request only content resolved within configured share roots.",
  "How does ChanduLocker protect and recover files?": "ChanduLocker is a Rust-based Windows folder-protection application built around an authenticated encrypted vault. Its design uses AES-256-GCM, Argon2id-derived wrapping keys, a random data key, chunked encryption, an independent recovery-key path, temporary unlock, inactivity relock and Quick Lock. Before destructive filesystem changes it performs read-back verification; restore follows an integrity-first path and retains the vault if validation fails.",
  "How is ChanduNet designed across Windows and browser telemetry?": "ChanduNet is a local-first Windows network-intelligence system. A Rust/Tokio Core collects supported adapter, connection, WLAN and ICMP telemetry; browser extensions send tab/request metadata through extension messaging; typed current-user named-pipe IPC connects the Core to a Tauri 2 / React / TypeScript dashboard; and SQLite stores deduplicated records. The design preserves provenance by distinguishing measured, estimated, unknown and unavailable values instead of presenting every signal as equally certain.",
  "Which programming languages and CS foundations do I use?": "The portfolio lists C, C++, Python, SQL and R. The documented work demonstrates C++20 and CUDA for numerical software, Python for ML/research/data processing and APIs, plus Rust for Windows systems tools. Core CS topics represented in the skills section include data structures and algorithms, object-oriented programming, operating systems, computer architecture, computer networks, system design and DBMS.",
  "What systems, GPU and performance engineering work have I done?": "The portfolio documents C++20 numerical computing, CUDA kernel profiling, CPU/GPU dispatch, memory-transfer trade-offs, concurrency, distributed-training experiments, network-topology simulation, telemetry modelling and benchmark analysis. CppML is the clearest implementation example; Local SGD and fraud detection explore communication trade-offs with explicit simulation boundaries; APNN reports large experiment-grid throughput on H100 hardware.",
  "Which ML, GenAI and backend tools appear in my projects?": "The project records include PyTorch, TensorFlow/Keras, scikit-learn, XGBoost, NumPy, Pandas, FastAPI, LangGraph, LangChain, Qdrant, Pinecone, ChromaDB, OpenAI embeddings, NVIDIA Nemotron, AWS S3, PostgreSQL, SQLite, Docker and hosted search/audio services. Tool choice is project-specific; this list should not be read as every tool being used in every system.",
  "What is my academic background?": "The portfolio records an M.Tech at Dr. B. R. Ambedkar National Institute of Technology, Jalandhar (2025–2027), with a listed CGPA of 7.96/10, and a B.Tech in Computer Science and Engineering from Jawaharlal Nehru Technological University, Ananthapur, with a listed CGPA of 7.66/10.",
  "What engineering principles guide my work?": "I frame work around correctness, measurable outcomes and operational limits: define constraints and success criteria; make data and execution paths explicit; profile before optimizing; validate edge cases; separate measured evidence from simulation or estimates; and document trade-offs and failure modes rather than hiding them behind headline metrics.",
  "Summarize my strongest documented outcomes.": "Documented outcomes include an ISRO atmospheric-forecasting result of R² = 0.96 on a 420K+ observation dataset; CppML CUDA execution measured at 3.62× CPU on one specified workload; an APNN study spanning 119,680 experiment configurations; Local SGD using 20× fewer synchronization rounds between K=5 and K=100 in one IID simulation; and thermal regression with MAE ≈ 0.73 °C. Each result is tied to its own workload and limitations."
,

  "How does my cardiovascular risk decision system handle uncertainty?": "The cardiovascular-risk project combines candidate classifiers with probability calibration, bootstrap prediction variability and cost-sensitive thresholding. The documented best ROC-AUC is approximately 0.80. Its defer/review policy is intended to avoid forcing a decision when predicted risk and uncertainty are both high. The dataset is partly synthetic; the project is not clinically validated, bootstrap variability is not automatically a calibrated clinical confidence interval, and SHAP explanations are not causal evidence.",
  "How does my diabetes-risk pipeline evaluate imbalanced data?": "The diabetes-risk project uses approximately 250K BRFSS-style survey samples with roughly 6:1 class imbalance. It compares Logistic Regression, Random Forest and XGBoost, tunes with Optuna for PR-AUC, calibrates probabilities and selects a recall-oriented threshold on validation data subject to precision ≥ 0.30. The documented held-out results are ROC-AUC ≈ 0.81 and PR-AUC ≈ 0.44. This is retrospective survey modelling, not a diagnostic tool; results are split-specific and missing-value handling is not fully integrated."

};
