import type { Project } from '../data';

export const diabetesMl: Project = {
  id: 4,
  title: 'Machine Learning Analysis of Diabetes-Related Health Outcomes (University of London Coursework)',
  description: 'A machine learning coursework project for ST3189 (Machine Learning) at the University of London, applying unsupervised learning, classification, and regression to the 2024 CDC Behavioral Risk Factor Surveillance System (BRFSS) - a telephone survey of 457,670 US adults. PCA and K-means clustering reveal interpretable health dimensions and identify a high-risk subgroup with 55% diabetic prevalence. Seven classifiers, trained under a 5.9:1 class imbalance, achieve AUC up to 0.815 for predicting diabetes status without clinical tests; an eighth, QDA on compressed inputs, finds 78.7% of cases, against 38-52% in a published benchmark, and gradient boosting predicts physical health burden among confirmed diabetics with R-squared = 0.45.',
  technologies: ['R', 'PCA', 'K-Means Clustering', 'Logistic Regression', 'Random Forest', 'Gradient Boosting', 'SVM', 'LDA and QDA', 'Lasso, Ridge, Elastic Net', 'Neural Network', 'ROSE', 'ggplot2', 'Statistical Analysis'],
  category: 'Machine Learning',
  topics: ['Machine learning', 'Statistics & algorithms'],
  image: '/images/projects/project4/ML_coursework.jpg',
  imageFit: 'contain',
  timeframe: 'September 2025 - April 2026',
  interactive: true,
  externalLink: 'https://www.cdc.gov/brfss/annual_data/annual_data.htm',
  details: `Coursework for ST3189 (Machine Learning) at the University of London, worth 30% of the final grade. To respect academic integrity I do not share the submitted work or code, only the methods and results.

Why diabetes
- My family has a history of diabetes, and this survey is the largest continuously run telephone health survey in the world.

Data
- The 2024 BRFSS survey: 457,670 respondents and 345 variables, of which I kept 60.
- People without diabetes outnumber those with it 5.9 to 1. I balanced the classes with ROSE oversampling, only inside the training data so nothing leaked into the test.

Finding groups
- PCA showed no single dominant factor: the first two components explain 4.8% and 3.9% of the variance.
- K-means found six groups. In the highest-risk one 55.34% have diabetes, against 19.99% in the lowest.

Predicting diabetes, on 50,000 respondents with an 80/20 split
- Logistic regression: AUC 0.815, finds 77.3% of cases. LDA is nearly identical at 0.814.
- SVM: 0.809. Random forest: 0.807, and 77.8% of cases. Naive Bayes: 0.786. Decision tree: 0.781. Neural network: 0.746.
- Compressing the inputs with PCA cost most models 3 to 8 points of sensitivity, but it made QDA possible, which found the most cases of any model: 78.7%.
- A published 2014 study found 38 to 52% at a similar AUC. The gain comes mostly from oversampling, which shifts the threshold toward catching cases, not from better models.

Predicting bad health days among 63,454 diabetics
- Gradient boosting (R-squared 0.445) barely beat plain linear regression (0.439), so the simple, readable model is nearly as good.
- The strongest predictors were poor self-rated health and difficulty walking or climbing stairs.
- 47% report no bad days at all, so a two-stage model would be the next thing to try.`,
};
