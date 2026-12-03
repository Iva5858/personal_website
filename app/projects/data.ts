export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  image?: string;
  timeframe: string;
  current?: boolean; // true for the project currently being actively worked on
  interactive: boolean; // true for projects with interactive demos within the website
  demoUrl?: string; // internal path for interactive demos (e.g., '/projects/1/demo')
  externalLink?: string; // external URL (GitHub, external website, etc.) - doesn't mark as interactive
  githubUrl?: string; // GitHub repository URL
  details?: string; // Detailed information displayed in the Project Details section
  video?: string; // path under /public to a short clip (mp4/webm) or GIF shown at the top of the detail page
  gallery?: { src: string; caption: string }[]; // extra clips (mp4/webm/GIF) shown in a grid below the details
  galleryTitle?: string; // heading for the gallery / playlist section; defaults to "More Videos"
  youtubePlaylist?: string; // YouTube playlist ID, embedded below the details; videos play one after the other
}

export const projects: Project[] = [
  {
    id: 9,
    title: 'Juan: Sim-to-Real RL Walking for a Bipedal Robot',
    description:
      'A 43 cm, 8-servo bipedal robot that I designed in Onshape and built from scratch as a solo project in Columbia\'s Robotics Studio. Its walking policy is trained with PPO in MuJoCo and runs on the robot\'s Raspberry Pi 4: the real robot walks at about 0.2 m/s, turns and recovers from shoves. Camera perception and person following are tested in simulation and on a laptop.',
    technologies: ['Python', 'PyTorch', 'Stable-Baselines3', 'PPO', 'MuJoCo', 'Reinforcement Learning', 'NumPy', 'Raspberry Pi', 'Onshape', 'OpenCV', 'Computer Vision'],
    category: 'Robotics & Reinforcement Learning',
    timeframe: 'August 2026 - Present',
    current: true,
    interactive: false,
    githubUrl: 'https://github.com/Iva5858/juan_learns_to_walk',
    image: '/images/projects/project9/juan_cover.jpg',
    video: '/images/projects/project9/juan_walking.mp4',
    galleryTitle: 'In Simulation',
    youtubePlaylist: 'PLZOkFlBHlh6M', // "Juan Learns to Walk": sine gait, shoves, ice, slats, ramp, getup, dance, turn in place, speed changes
    details: `Juan is a bipedal robot I designed, built and taught to walk on my own, as my project for Columbia's Robotics Studio.

The robot
- 43 cm tall, with 8 servos (4 joints per leg), designed in Onshape and built from scratch.
- A Raspberry Pi 4 runs the walking policy on board at 50 Hz, using NumPy only.

Training
- PPO (Stable-Baselines3, PyTorch) in the MuJoCo simulator: 3.3 billion simulated steps, about 2 years of simulated time, across 194 training runs on one laptop CPU.
- An asymmetric actor-critic that is mirror-symmetric, so the left and right legs learn the same gait.
- A 4-stage curriculum and domain randomization, so the policy copes with a robot that differs from the simulated one.
- Training was warm-started from a simpler biped when training from scratch stalled.

Closing the gap between simulator and robot
The simulated servos did not behave like the real ones, so I fitted the servo model to logs recorded on the real robot. Replaying those logs in the simulator, the joint error fell from 7.2° to 4.7° RMS.

Results
- On the real robot: walks at about 0.2 m/s, turns and recovers from shoves.
- In the simulator, across 72 randomized robots: falls in 1.4% of walking runs, and in 15% of runs with random shoves.

Camera perception and person following (tested in simulation and on a laptop, not yet on the robot)
- Perception with OpenCV: YuNet for faces, MobileFaceNet for facial expressions, NanoDet-Plus for people.
- Person following: the best of 13 policies kept the person in view 98% of the time, against 91%.

The code, the robot's parts list and the training notes are in the GitHub repository.`,
  },
  {
    id: 10,
    title: 'Privacy-Preserving Data Imputation (Confidential)',
    description:
      'A team project for Deep Learning for OR & FE at Columbia, advised by Prof. Ali Hirsa, with the European Investment Bank and the European Central Bank. The goal is deep-learning imputation whose synthetic data trains models with little accuracy loss while meeting EU and global data-protection rules. My part: re-implementing DP-TabSyn with three differentially private training variants.',
    technologies: ['Python', 'PyTorch', 'Diffusion Models', 'Transformer VAE', 'Differential Privacy', 'DP-SGD', 'Opacus', 'FastDP'],
    category: 'Deep Learning',
    image: '/images/projects/project10/columbia_logo.webp',
    timeframe: 'August 2026 - Present',
    current: true,
    interactive: false,
    details: `This project is confidential, so the results cannot be shared here.

Team goal
Deep-learning data imputation whose synthetic data can train models with little loss of accuracy, while meeting EU and global data-protection rules. Team of 4, advised by Prof. Ali Hirsa (Columbia, Deep Learning for OR & FE), with the European Investment Bank and the European Central Bank.

My part
- Re-implemented DP-TabSyn, a transformer VAE followed by latent diffusion.
- Built three differentially private training variants: FastDP, Opacus and manual DP-SGD.
- Compared the three on speed, memory and accuracy.

Data
The public UCI credit-default dataset (30,000 records).`,
  },
  {
    id: 11,
    title: 'Robotic Knolling (Creative Machines Lab)',
    description:
      'An independent project in Prof. Hod Lipson\'s Creative Machines Lab at Columbia, at an early stage: a robot that sorts a cluttered pile of LEGO bricks by color, shape and size, using fine-tuned open-source LLMs.',
    technologies: ['Robotics', 'LLM Fine-Tuning', 'Open-Source LLMs', 'Python'],
    category: 'Robotics Research',
    image: '/images/projects/project11/cml_logo.png',
    timeframe: 'November 2026 - Present',
    current: true,
    interactive: false,
  },
  {
    id: 12,
    title: 'Rocket Flight Computer (Columbia Space Initiative)',
    description:
      'Flight computer firmware for the Columbia Space Initiative\'s Rockets Mission, on the Electronics subteam: a C++ extended Kalman filter that fuses IMU and GPS data to track the rocket through supersonic flight.',
    technologies: ['C++', 'Extended Kalman Filter', 'Sensor Fusion', 'IMU', 'GPS', 'Embedded Systems'],
    category: 'Embedded & State Estimation',
    image: '/images/projects/project12/rocket.webp',
    timeframe: 'August 2026 - Present',
    current: true,
    interactive: false,
  },
  {
    id: 13,
    title: 'Personal RAG Knowledge Base',
    description:
      'A solo project: a Telegram bot, running on Fly.io in Docker, that turns the Instagram posts and Reels I save into a searchable archive. It transcribes Reels with Whisper, describes images with a vision LLM, extracts structured notes with gpt-4o-mini, stores them in ChromaDB for semantic search, and writes them to an Obsidian vault synced through Git.',
    technologies: ['Python', 'RAG', 'ChromaDB', 'OpenAI API', 'Whisper', 'Vision LLM', 'Telegram Bot', 'Docker', 'Fly.io', 'Obsidian', 'Git'],
    category: 'AI / LLM Applications',
    image: '/images/projects/project13/library.webp',
    timeframe: 'May 2026',
    interactive: false,
    githubUrl: 'https://github.com/Iva5858/rag-knowledge-base',
    details: `I save a lot of Instagram posts and Reels and then never find them again. This bot turns them into an archive I can search by meaning.

How it works
- I send an Instagram link to the Telegram bot, which runs around the clock on Fly.io in a Docker container.
- Reels are transcribed with Whisper; images and carousels are described by a vision LLM.
- gpt-4o-mini turns the caption and that description into a structured note: title, concept, key takeaway, content type and tags.
- The note is embedded and stored in ChromaDB for semantic search.
- The same note is written as Markdown to an Obsidian vault, committed and pushed with Git, so it appears in Obsidian on my laptop within minutes.

Design decisions
- The embedding uses the extracted summary (title, concept, key takeaway, tags) rather than the raw caption, because captions are full of hashtags and emojis.
- Reels go through Whisper rather than a vision model, because most of their information is in the audio.
- Each post is classified by content type (tutorial, project showcase, career advice and so on), so retrieval also works for posts that are not step-by-step tutorials.
- The bot warns when a link was already saved, and tags are normalised so Obsidian does not create duplicates.`,
  },
  {
    id: 8,
    title: 'Vera',
    description:
      'AI Engineer Intern at Vera, a free AI-powered fact-checking service built by the NGO LaReponse.Tech. I co-built Vera\'s Instagram product (tagging, posting and messaging): tagging @askvera_org in a comment triggers a RAG pipeline over 500+ fact-checking sources that returns a cited reply in under 40 seconds.',
    technologies: ['Python', 'RAG', 'LLMs', 'GCP Cloud Run', 'Instagram API', 'API Development'],
    category: 'AI / LLM Applications',
    image: '/images/projects/project8/vera_logo.png',
    timeframe: 'June 2026 - September 2026',
    interactive: false,
    externalLink: 'https://askvera.org',
    details: `Role: AI Engineer Intern, June 2026 - September 2026. The internship has ended.

About Vera
Vera is a free AI-powered fact-checking service built by the NGO LaReponse.Tech. It has 750,000+ user interactions in 15+ countries and is built by a 30-person team.

What I did
- Co-built Vera's Instagram product: tagging, posting and messaging.
- Tagging @askvera_org in a comment on Instagram triggers a RAG pipeline over 500+ fact-checking sources, which returns a cited reply in under 40 seconds.
- Meta API webhooks route Instagram events to Vera's Python services on GCP Cloud Run.
- Every change passed a senior engineer's review and its own per-branch test deployment before it was merged.

How I got there
The role came out of Project NoCap, my earlier Instagram fact-checking project: the head of Vera invited me to build Vera's Instagram product.`,
  },
  {
    id: 7,
    title: 'LLM-Assisted Creative Curation (research)',
    description:
      'Research assistant and co-author on a preregistered study testing whether LLM judges can recover human judgments of creative originality, and whether they can serve as a low-burden verifier for human curation of creative ideas. I built the pipeline that generated all of the study\'s hosted-API LLM judge ratings.',
    technologies: ['Python', 'LLM APIs', 'Open-Source LLMs', 'LLM-as-Judge Evaluation', 'Spearman Correlation', 'Statistical Analysis'],
    category: 'Research',
    image: '/images/projects/project7/Forward_College_logo.png',
    timeframe: 'June 2026 - Present',
    current: true,
    interactive: false,
    details: `My contribution
- Built the pipeline that generated all of the hosted-API LLM judge ratings used in the study.
- Analyzed Spearman correlations between LLM ratings and human ratings, for both hosted and open models.

Status
Co-author; the manuscript is in preparation.`,
  },
  {
    id: 6,
    title: 'Stock Market Prediction & Evaluation Framework',
    description: 'A Python framework for registering, running, and comparing stock return prediction models across 24 algorithms and 7 model families. Supports multi-horizon forecasting (1, 5, and 21 days), classification and regression targets, walk-forward cross-validation, SHAP feature importance, macroeconomic feature enrichment via the FRED API, automated strategy optimisation, portfolio construction with four allocators, and realistic backtesting with transaction costs.',
    technologies: ['Python', 'XGBoost', 'LightGBM', 'CatBoost', 'Optuna', 'SHAP', 'scikit-learn', 'statsmodels', 'yfinance', 'FRED API', 'Pandas', 'NumPy'],
    category: 'Machine Learning',
    image: '/images/projects/project6/stock_model.jpg',
    timeframe: 'May 2026',
    interactive: false,
    githubUrl: 'https://github.com/Iva5858/stock_model_tester',
    details: `Stock Model Tester is a personal research framework I built to systematically test and compare machine learning approaches to stock return prediction. The motivation came from wanting a rigorous, reproducible way to evaluate whether any given model actually adds predictive value over simple baselines — and to do so without the usual pitfalls of data leakage or look-ahead bias.

Architecture (v2)
The framework is built around a registry-everywhere pattern: every extensible category (data loaders, feature transforms, models, metrics, allocators, cost models) uses the same @register_* decorator, so adding a new component never requires changes to existing code. A strict dependency DAG enforces that no lower layer imports from a layer above it, keeping each module independently testable. Results are stored through a ResultsStore interface so the backend (currently file-based) can be swapped in a future version without touching strategy code.

Models (24 total)
The 24 registered models span seven families:
- Baselines: NaiveLastValue, RollingMean, HistoricalMean (Goyal-Welch prevailing-mean benchmark)
- Linear / Regularised: Ridge, Lasso, ElasticNet
- Tree-Based Regression: XGBoost, LightGBM, CatBoost, RandomForest, SVR
- Tree-Based Classification: XGBoostClassifier, LightGBMClassifier, RandomForestClassifier, LogisticRegressionClassifier
- Classical Time Series: ARIMA, SARIMA, ETS, GARCH, MonteCarlo (GBM), OrnsteinUhlenbeck
- Regime Models: HMM (3-state Gaussian), MarkovSwitching AR(1)
- Ensemble: equal-weight forecast combination across all models

PyTorch-based models (LSTM, Transformer, TCN) are written but disabled due to an OpenMP conflict on macOS ARM; they can be re-enabled on a CUDA Linux system.

Evaluation & Walk-Forward Validation
All evaluation is strictly out-of-sample. Walk-forward cross-validation (expanding or rolling window) refits the scaler on training data only before each fold, and predictions are aggregated across folds before any metric is computed. The step size automatically adjusts to avoid overlapping test windows at longer horizons. Metrics include RMSE, OOS R² (Campbell-Thompson 2008), directional accuracy, Sharpe, Calmar, Rank IC, and max drawdown for regression targets, and AUC-ROC, log loss, Brier score, and F1 for classification targets.

Strategy Layer
Beyond single-model evaluation, the framework includes a full strategy layer:
- Model selection: walk-forward OOS model selection per ticker, writing a strategy_recommendation.yaml that can be passed directly to the run command.
- Portfolio construction: four registered allocators (equal weight, signal-weighted, minimum variance with Ledoit-Wolf shrinkage, and maximum Sharpe tangency portfolio).
- Backtesting: realistic simulation where transaction costs (configurable in basis points) are applied only on trade days (when position sign changes), producing gross/net equity curves and associated metrics.

Hyperparameter Tuning
Optuna integration enables automated hyperparameter search with a walk-forward OOS R² objective. Studies are persisted to SQLite and can be resumed across sessions. Best parameters are written to ticker-specific config overrides that are deep-merged on top of base configs at runtime.

Macroeconomic Features (FRED API)
The macro_fred transform enriches the feature set with seven FRED series: 10-year Treasury yield, 3-month T-bill, term spread, BAA and AAA corporate yields, default spread, and CPI inflation. Responses are cached locally with a 24-hour TTL and publication lags are enforced per series. If the API key is absent or FRED is unavailable, the transform logs a warning and the pipeline continues without macro columns.

Testing
The project has 89 tests covering baseline models, all 15 metrics including classification, feature pipeline shapes and no-leakage guarantees, full pipeline smoke tests for 4 models, config validation, CLI commands, registry completeness, DAG enforcement, and the v1/v2 results store interface.

So far, under expanding-window walk-forward out-of-sample evaluation with realistic transaction costs, no model beats the historical-mean baseline across the 3 tickers tested — an earlier single-split evaluation had shown a misleadingly good 1.51 Sharpe that was masking a -99.99% drawdown, which is why model selection now defaults to OOS R² over raw Sharpe. Left unresolved for now.`,
  },
  {
    id: 5,
    title: 'Project NoCap: AI-Powered Fact-Checking for Instagram',
    description:
      'An AI-powered fact-checking assistant for Instagram, which I built as technical co-founder, that helped users quickly assess the credibility of posts and reels. By forwarding content to the @project_nocap account, users received an automated analysis that highlighted potential misinformation, bias, and links to more reliable sources. The project has ended; it led to my role at Vera, whose head invited me to build Vera\'s Instagram product.',
    technologies: ['Python', 'LLMs', 'Multi-Agent Systems', 'CrewAI', 'Prompt Engineering', 'API Development'],
    category: 'LLMs & Prompt Engineering',
    image: '/images/projects/project5/nocap_logo.png',
    timeframe: 'September 2024 - June 2025',
    interactive: false,
    externalLink: 'https://projectnocap.org', // public landing page
    details: `Role: technical co-founder, September 2024 - June 2025. The project has ended.

Project NoCap was an AI-powered fact-checking tool designed to help Instagram users verify the accuracy of posts and reels by leveraging large language models and carefully engineered prompts. The core idea is to make fact-checking as easy as sharing a post: users simply forward content to the @project_nocap account on Instagram, and in return they receive a structured, plain-language assessment of how trustworthy that content appears to be, along with additional context and sources.

Problem & Motivation
Misinformation spreads rapidly on social media, and studies show that false political content can be significantly more likely to be shared than true information. Many people struggle to judge whether what they see online is reliable. Project NoCap aims to lower the barrier to fact-checking by meeting users where they are, inside Instagram, and providing an on-demand credibility check that fits naturally into existing sharing workflows.

How It Works (High Level)
- Instagram users share a post or reel to the @project_nocap account.
- The backend service retrieves the content and associated caption/metadata.
- A fact-checking pipeline built around large language models analyzes the claim, checks for internal consistency, and searches for corroborating or contradicting information from more reputable sources.
- The system generates a response that:
  1. Flags potential red flags or misleading framing
  2. Highlights bias or emotional manipulation where applicable
  3. Suggests more trustworthy sources or neutral summaries
  4. Explains the reasoning in accessible, non-technical language

From a technical perspective, the project is a multi-agent LLM pipeline built with CrewAI, with prompt engineering patterns tailored for fact-checking: claim extraction, evidence gathering, reasoning, and explanation are separate stages, and enforcing transparency in the model's chain of thought in a user-friendly way (without exposing raw prompts to end users). The backend is implemented as a lightweight API service that can scale as usage grows.

Outcome
Project NoCap ended in June 2025. It later led to my AI Engineer Intern role at Vera: the head of Vera invited me to build Vera's Instagram product, where the fact-checking pipeline uses retrieval-augmented generation (RAG) over 500+ fact-checking sources.
`,
  },
  {
    id: 4,
    title: 'Machine Learning Analysis of Diabetes-Related Health Outcomes (University of London Coursework)',
    description: 'A machine learning coursework project for ST3189 (Machine Learning) at the University of London, applying unsupervised learning, classification, and regression to the 2024 CDC Behavioral Risk Factor Surveillance System (BRFSS) - a telephone survey of 457,670 US adults. PCA and K-means clustering reveal interpretable health dimensions and identify a high-risk subgroup with 55% diabetic prevalence. Seven classifiers, trained under a 5.9:1 class imbalance, achieve AUC up to 0.815 for predicting diabetes status without clinical tests, with 78.7% sensitivity vs 38-52% in a published benchmark, and gradient boosting predicts physical health burden among confirmed diabetics with R-squared = 0.45.',
    technologies: ['R', 'PCA', 'K-Means Clustering', 'Logistic Regression', 'Random Forest', 'Gradient Boosting', 'SVM', 'LDA and QDA', 'Lasso, Ridge, Elastic Net', 'Neural Network', 'ROSE', 'ggplot2', 'Statistical Analysis'],
    category: 'Machine Learning',
    image: '/images/projects/project4/ML_coursework.jpg',
    timeframe: 'September 2025 - April 2026',
    interactive: false,
    externalLink: 'https://www.cdc.gov/brfss/annual_data/annual_data.htm',
    details: `This project was completed as coursework for ST3189 (Machine Learning) at the University of London, contributing 30% to the final course grade. To maintain academic integrity, I am not sharing links to my submitted work or code. However, I can describe the full methodology and results.

Personal Motivation
This project holds particular personal significance for me, as my family has a history of diabetes. The BRFSS dataset - the world's largest continuously conducted telephone health survey - offered a rare opportunity to explore diabetes risk at population scale using the machine learning techniques I was learning in the course.

Dataset
The 2024 BRFSS contains 457,670 respondents across 345 variables. From the full extract, 60 variables were retained spanning demographics, health status, chronic conditions, healthcare access, health behaviours, and social determinants. The binary classification target (confirmed diabetic vs. non-diabetic) had a 5.9:1 imbalance, addressed using ROSE synthetic oversampling applied strictly within training folds to prevent data leakage.

Part 1 - Unsupervised Learning: Population Structure

Principal Component Analysis
After one-hot encoding categorical variables, the dataset expanded to 113 features. The variance explained by each component decays gradually - the first two account for 4.8% and 3.9% respectively, with no single dominant factor. PC1 separates college-educated, physically active respondents from those with poor mental health and low activity. PC2 captures a healthcare access and age gradient. This diffuse structure directly explains why compressing the data before classification does not improve performance.

K-Means Clustering
K-means applied to the first ten PCs (K=6, silhouette score = 0.20, confirmed by Ward's hierarchical clustering) identifies six interpretable population subgroups. The highest-risk cluster - characterised by lower education, physical inactivity, and high comorbidity burden - has a diabetic prevalence of 55.34%, nearly three times higher than the lowest-risk cluster (19.99%).

Part 2 - Classification: Predicting Diabetes Status

Seven classifiers were trained on 50,000 respondents with an 80/20 train-test split:

Logistic Regression: AUC = 0.815, Sensitivity = 0.773 (best overall AUC)
LDA: AUC = 0.814, Sensitivity = 0.773
SVM with RBF kernel: AUC = 0.809, Sensitivity = 0.767
Random Forest (500 trees): AUC = 0.807, Sensitivity = 0.778 (best sensitivity)
Naive Bayes: AUC = 0.786, Sensitivity = 0.708
Decision Tree (pruned): AUC = 0.781, Sensitivity = 0.758
Neural Network (12 hidden units): AUC = 0.746, Sensitivity = 0.663

Results are broadly consistent with Xie et al.'s 2014 BRFSS benchmarks (AUC 0.718-0.795), confirming the survey-diabetes relationship has remained stable over a decade. The sensitivity improvement over the prior study (0.66-0.78 vs. 0.38-0.52) is methodological: ROSE shifts the decision threshold toward detecting the minority class, while AUC scores remain comparable.

Training classifiers on PCA-compressed inputs (61 PCs, 80% variance threshold) consistently reduces sensitivity by 3-8 percentage points - a meaningful negative result. However, compression enables QDA (Quadratic Discriminant Analysis), which cannot be estimated stably in the full 113-feature space. QDA achieves the highest sensitivity of any model tested (0.787) and the lowest missed-diagnosis rate (0.213), making it the preferred approach for population screening where missing a diabetic case carries far higher cost than a false referral. Five-fold cross-validation on the Random Forest confirms stable out-of-sample performance: mean AUC = 0.804, mean sensitivity = 0.749.

Part 3 - Regression: Physical Health Burden Among Diabetics

Among 63,454 confirmed diabetics, the regression target is the number of days in the past 30 that physical health was not good. The distribution is strongly zero-inflated (47% report zero bad days; 16% report all 30 days), so a square-root transformation was applied before modelling.

Eight regression approaches were compared on an 80/20 split:

GBM Gradient Boosting (246 trees by CV): RMSE = 1.581, R-squared = 0.445, best overall
OLS Linear Regression: RMSE = 1.590, R-squared = 0.439, nearly identical to GBM
Random Forest (300 trees): RMSE = 1.598, R-squared = 0.433
Lasso (51 predictors retained): RMSE = 1.623, R-squared = 0.415
Elastic Net: RMSE = 1.623, R-squared = 0.415
Ridge: RMSE = 1.631, R-squared = 0.410
Principal Components Regression (63 PCs): RMSE = 1.666, R-squared = 0.384
Weighted Least Squares: RMSE = 1.936, R-squared = 0.169, poor out-of-sample fit

GBM and OLS perform nearly identically, suggesting the non-linear patterns are modest and that OLS coefficients tell an equally complete interpretive story. The two dominant predictors - consistent across OLS and Random Forest variable importance - are poor self-rated general health (coefficient = 2.74, p < 0.001) and difficulty walking or climbing stairs (coefficient = 0.735, p < 0.001). Loneliness and inability to work due to illness are also significant positive predictors. Older age groups above 65 show negative associations, plausibly because those surviving to older age with diabetes represent a healthier-than-average subset. Five-fold CV on the Random Forest gives mean RMSE = 1.62 and mean R-squared = 0.43.

Key Takeaways

Survey-based diabetes screening is feasible without clinical tests, achieving AUC above 0.80 across multiple models. PCA compression does not improve accuracy for existing classifiers but enables QDA, which achieves the highest sensitivity of any model tested. Physical health burden among diabetics is predictable at R-squared of approximately 0.44 from survey responses alone; the remaining variance likely requires clinical or longitudinal data to capture. The near-equivalence of GBM and OLS reinforces that interpretable models can match complex ones when non-linear patterns are modest. A two-stage hurdle model is recommended for future work to better handle the high proportion of zero responses in the physical health target.

The complete BRFSS dataset and documentation can be accessed through the CDC link provided.`,
  },
  {
    id: 1,
    title: 'Provably Optimal Wordle Solver',
    description: 'A Wordle solver in two versions, and a bot that plays the New York Times daily puzzle with it. Version 1 picked the guess with the highest expected information gain and solved about 98% of games, but was not provably optimal. Version 2 runs a branch-and-bound search over the whole decision tree: it solves the 2,315 original answers in 7,920 guesses (3.4212 on average), the proven minimum, and is tied for first of 942 entries on the Wordle bot leaderboard. I originally built it to compete playfully with my grandmother, a retired English professor and lifelong word-game enthusiast.',
    technologies: ['Python', 'NumPy', 'Branch and Bound', 'Dynamic Programming', 'Information Theory', 'Selenium', 'Optimization'],
    category: 'Algorithms & Optimization',
    image: '/images/projects/project1/wordle_image.jpg',
    timeframe: 'April 2025 - October 2026',
    interactive: false,
    githubUrl: 'https://github.com/Iva5858/wordle_optimizer',
    details: `I built this solver to compete playfully with my grandmother, a retired English professor and lifelong word-game enthusiast. It has had two versions.

Version 1: maximize information (2025)
- Scored each guess by its expected information gain (Shannon entropy), combined with letter-position frequencies and a worst-case score in a hand-tuned weighting.
- Tested on 1,355 historical answers: 98.3% of games solved, 3.57 guesses on average.
- It was greedy: it chose the best next guess without looking further ahead, so it was not provably optimal, and it lost on words such as "uvula", "kazoo" and "snafu".

Version 2: search the whole decision tree (October 2026)
- A strategy is a decision tree: a guess, then for every color pattern, the next guess. Version 2 searches for the tree with the fewest total guesses.
- The search is a depth-first branch-and-bound over an AND-OR tree, with results memoized per set of remaining answers, an admissible lower bound to prune guesses that cannot win, and the subtrees under the opening word solved in parallel.
- Result on the 2,315 original answers: 7,920 guesses in total, 3.4212 on average, never more than 5, opening with SALET.
- 7,920 is the proven minimum for these word lists (Bertsimas & Paskov, "An Exact Solution to Wordle", Operations Research 2025), so the tree is optimal.
- On the Wordle bot leaderboard, it is tied for first place: none of the 942 entries is lower.
- The tree is built in about 7 seconds on an 18-core laptop, and the tests compare the search against brute force on small word sets.

The daily bot
A Selenium bot plays the New York Times puzzle in Chrome every day and logs each game. Because the Times has added answers that are not in the original lists, the bot plays a second tree built on every word the Times accepts. In a benchmark over every past NYT answer through October 2026 (1,920 answers), the bot's tree averages 3.4526 guesses with no losses.`,
  },
  {
    id: 2,
    title: 'Handwritten Digit Recognition with Neural Networks',
    description: 'This project is a neural network implementation from scratch for handwritten digit recognition. Built entirely using fundamental machine learning principles, it demonstrates the core concepts of feedforward neural networks, backpropagation, and gradient descent without relying on high-level deep learning frameworks. The project includes an interactive graphical user interface that allows users to draw digits on a canvas and receive real-time predictions from the trained model, making it both an educational tool and a practical demonstration of neural network capabilities.',
    technologies: ['Python', 'Matplotlib', 'NumPy', 'TKinter', 'PIL (Pillow)', 'Poetry'],
    category: 'Machine Learning',
    image: '/images/projects/project2/mnist_digits.png',
    timeframe: 'December 2023 - January 2024',
    interactive: false,
    githubUrl: 'https://github.com/Iva5858/neural-network-from-scratch-mnist',
    details: `The neural network architecture consists of a multi-layer feedforward design with two hidden layers. The input layer processes 28x28 pixel images (784 neurons total) from the MNIST dataset, which contains 60,000 training images of handwritten digits. The network structure flows from input through two hidden layers (40 and 20 neurons respectively) to an output layer with 10 neurons, each representing one digit class (0-9).

The implementation uses the sigmoid activation function throughout all layers, which transforms the weighted inputs into values between 0 and 1. Training is performed using the backpropagation algorithm, which calculates gradients through the network layers in reverse order to update weights and biases. The mean squared error (MSE) cost function measures the difference between predicted and actual outputs during training.

The training process runs for multiple epochs, processing each image in the dataset and adjusting network parameters using a learning rate of 0.07 (Found through trial and error, point of improvement). The model tracks accuracy after each epoch, providing feedback on the learning progress. Once trained, the network can classify handwritten digits with a high degree of accuracy.

A key feature of this project is the interactive graphical interface built with Tkinter. Users can draw digits on a 280x280 pixel black canvas using their mouse, and the application automatically resizes the drawing to 28x28 pixels to match the MNIST input format. When the user clicks "Save Image", the neural network processes the drawing through forward propagation and displays both the input image and a bar chart showing the probability distribution across all 10 digit classes, highlighting the model's prediction.

This project was of great educational value for me, since by implementing neural network fundamentals from scratch I was able to understand how neural networks work at a low level. All matrix operations, gradient calculations, and weight updates are performed manually using NumPy, providing transparency into the mathematical operations that power modern machine learning systems.

Limitations:
While this project is effective as a learning tool, and a very fun project to build, it has several limitations. The network architecture and training routine are intentionally simple and not optimized for maximum performance or speed, which means training can be relatively slow and accuracy may not match modern deep learning models built with specialized libraries like TensorFlow or PyTorch. The model is trained and evaluated only on the MNIST dataset, so it does not generalize to more complex or noisy real-world digit data. Additionally, the use of the sigmoid activation function and mean squared error loss is pedagogical rather than state-of-the-art, and there is no use of techniques such as regularization, advanced optimizers, or batching.

Possible Next Steps:
Potential next steps for this project include dynamic learning rate tuning, experimenting with different activation functions (such as ReLU) and loss functions (like cross-entropy) to improve training dynamics and accuracy. The architecture could be extended with additional layers or converted into a convolutional neural network (CNN) to better capture spatial patterns in image data. From an engineering perspective, batching, learning rate schedules, and more advanced optimization algorithms (e.g., Adam, RMSprop) could be added. As discussed before, I'm currently learning about Machine Learning at university, this project was made when all I knew was the very basics of Machine Learning, so I'm looking forward to implementing these techniques in this project and see how much I can improve it.
`,
  },
  {
    id: 3,
    title: 'Programming for Data Science Coursework: MCMC Algorithms & Flight Data Analysis (University of London)',
    description: 'A comprehensive statistical computing project completed for ST2195 (Programming for Data Science) at the University of London, consisting of two parts: (1) implementation and analysis of the Metropolis-Hastings MCMC algorithm for simulating random numbers from a Laplace distribution, and (2) analysis of commercial flight data from the 2009 ASA Statistical Computing and Graphics Data Expo. The project demonstrates proficiency in both R and Python, covering topics from Bayesian statistics and convergence diagnostics to logistic regression modeling and large-scale data analysis.',
    technologies: ['Python', 'R', 'Pandas', 'NumPy', 'Matplotlib'],
    category: 'Statistical Computing & Data Analysis',
    image: '/images/projects/project3/coursework_image.jpg',
    timeframe: 'September 2024 - April 2025',
    interactive: false,
    externalLink: 'https://doi.org/10.7910/DVN/HG7NV7', // dataset source
    details: `This project was completed as coursework for ST2195 (Programming for Data Science) at the University of London. To maintain academic integrity, I am not sharing links to my submitted work or the full assignment instructions. However, I can provide the dataset link and describe the project's scope and methodology.

Part 1: Metropolis-Hastings MCMC Algorithm
The first part of the project focused on implementing and analyzing the Metropolis-Hastings algorithm, specifically the random walk Metropolis variant. The goal was to simulate random numbers from a distribution with probability density function f(x) = (1/2)exp(-|x|), which is a Laplace distribution.

Key tasks included:
- Implementing the random walk Metropolis algorithm with N = 10,000 iterations and step size s = 1
- Constructing histograms and kernel density plots to visualize the generated samples
- Overlaying the theoretical density function to assess the quality of the estimates
- Computing Monte Carlo estimates of the mean and standard deviation
- Implementing convergence diagnostics using the R̂ (R-hat) statistic
- Analyzing convergence behavior across different step sizes (s values from 0.001 to 1) with multiple chains

The implementation required careful attention to numerical stability, using log-space calculations (log u < log r) to avoid underflow errors when computing acceptance ratios.

Part 2: Flight Data Analysis
The second part involved analyzing the 2009 ASA Statistical Computing and Graphics Data Expo dataset, which contains flight arrival and departure details for all commercial flights on major carriers within the USA from October 1987 to April 2008. This is a massive dataset with nearly 120 million records (12 GB uncompressed).

I selected a subset of five consecutive years and addressed three main research questions:

(a) Best times and days to minimize delays: Analyzed patterns in flight delays across different times of day and days of the week to identify optimal travel windows for minimizing delay risk.

(b) Aircraft age and delays: Evaluated whether older aircraft experience more delays on a year-to-year basis, requiring careful data wrangling to match aircraft information with flight records.

(c) Logistic regression for flight diversions: Built logistic regression models to predict the probability of flight diversions using features including:
- Departure date attributes (day of week, month, season)
- Scheduled departure and arrival times
- Geographic coordinates and distance between departure and arrival airports
- Carrier information

The models were fitted separately for each year, and coefficient visualizations were created to show how relationships between predictors and diversion probability evolved over time.

Technical Approach
The project required proficiency in both R and Python, with code organized in RMarkdown and Jupyter notebooks respectively. The workflow involved extensive data cleaning, feature engineering, statistical modeling, and visualization. For the flight data analysis, I implemented efficient data processing techniques to handle the large dataset size, including strategic subsetting, aggregation, and database-like operations.

The complete dataset and supplementary information can be accessed through the Harvard Dataverse link provided.`,
  },
];

export function getProjectById(id: number): Project | undefined {
  return projects.find((project) => project.id === id);
}

