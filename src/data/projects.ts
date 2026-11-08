export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: 'COMPLETED' | 'IN PROGRESS';
  tech: string[];
  overview: string;
  problem: string;
  approach: string;
  architecture: string[];
  implementation: string[];
  results?: string[];
  github?: string;
  liveDemo?: string;
  visualTheme: 'vision' | 'industrial' | 'scientific' | 'product';
  accentColor: string;
}

export const projects: Project[] = [
  {
    id: 'emotion-detection',
    index: '01',
    title: 'Human Emotion Detection System',
    subtitle: 'CNN-based facial emotion classification with live webcam inference',
    category: 'Computer Vision · Deep Learning',
    year: '2025',
    status: 'COMPLETED',
    tech: ['Python', 'OpenCV', 'TensorFlow/Keras', 'CNN'],
    overview:
      'A real-time human emotion detection pipeline that combines face detection with convolutional neural network inference to recognize seven facial emotion categories from live webcam video.',
    problem:
      'Recognizing human emotional states from facial expressions in real time requires a system that can accurately locate faces in a video stream, preprocess each face region, and classify it into one of seven emotion categories — fast enough to feel instantaneous.',
    approach:
      'Built a CNN-based image classification model in Keras trained to recognize seven facial emotion categories. Used OpenCV face detection on live webcam video to locate faces and run trained model inference. Combined face detection, image preprocessing and CNN inference into an end-to-end pipeline.',
    architecture: [
      'CNN classifier trained in Keras on labeled emotion image data',
      'OpenCV Haar / cascade face detection on live webcam frames',
      'Image preprocessing pipeline — grayscale conversion, resizing, normalization',
      'Per-frame inference mapping each detected face to one of seven emotion labels',
    ],
    implementation: [
      'Training script with data augmentation and categorical cross-entropy loss',
      'Live inference loop capturing webcam frames via OpenCV',
      'Bounding-box overlay and emotion label rendering on detected faces',
      'Modular structure separating training, detection and inference',
    ],
    results: [
      'Functional end-to-end pipeline running on live webcam input',
      'Seven-class emotion classification across the standard FER categories',
    ],
    github: 'https://github.com/pd2004/emotion_detection',
    visualTheme: 'vision',
    accentColor: '#A6B6A0',
  },
  {
    id: 'surface-defect-detection',
    index: '02',
    title: 'Industrial Surface Defect Detection',
    subtitle: 'YOLOv8 object-detection pipeline for steel surface defects on NEU-DET',
    category: 'Computer Vision · Object Detection',
    year: '2025',
    status: 'IN PROGRESS',
    tech: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV'],
    overview:
      'An object-detection pipeline built around YOLOv8 to detect and classify steel surface defects — including scratches, inclusions and crazing — using the NEU-DET dataset.',
    problem:
      'Manual visual inspection of steel surfaces is slow, inconsistent and error-prone. An automated detection system must localize and classify multiple defect types in industrial imagery with bounding-box precision.',
    approach:
      'Building a YOLOv8 object-detection pipeline on the NEU-DET dataset. Planned work includes image preprocessing, bounding-box visualization, evaluation and failure-case analysis across defect categories.',
    architecture: [
      'YOLOv8 fine-tuning on NEU-DET steel surface defect imagery',
      'Defect categories: scratches, inclusions, crazing and more',
      'Bounding-box annotation and visualization pipeline',
      'Evaluation pipeline with per-class metrics and failure-case analysis',
    ],
    implementation: [
      'Dataset preparation and augmentation for NEU-DET',
      'YOLOv8 training configuration and experiment tracking',
      'Inference script with bounding-box overlay rendering',
      'Evaluation harness for per-class performance and error analysis (planned)',
    ],
    github: undefined,
    visualTheme: 'industrial',
    accentColor: '#8295A8',
  },
  {
    id: 'cardiovascular-risk',
    index: '03',
    title: 'Cardiovascular Risk Prediction',
    subtitle: 'Logistic Regression vs Random Forest for patient risk classification',
    category: 'Machine Learning · Tabular Data',
    year: '2025',
    status: 'COMPLETED',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    overview:
      'A supervised learning project comparing an interpretable linear baseline with an ensemble model to predict cardiovascular risk from patient health data.',
    problem:
      'Predicting cardiovascular risk from patient health records requires balancing interpretability — so clinicians can understand the model — with the higher capacity of ensemble methods. The project compares both approaches using standard classification metrics.',
    approach:
      'Preprocessed patient health data and trained Logistic Regression and Random Forest classifiers to predict cardiovascular risk. Compared an interpretable linear baseline with an ensemble model using standard classification metrics.',
    architecture: [
      'Data preprocessing — handling, encoding, scaling of patient features',
      'Logistic Regression baseline for interpretability',
      'Random Forest ensemble for comparison',
      'Evaluation with standard classification metrics — accuracy, precision, recall, F1',
    ],
    implementation: [
      'Feature engineering and missing-value handling in Pandas',
      'Model training and cross-validation with Scikit-learn',
      'Metric comparison across both classifiers',
      'Visualization of feature relationships and model comparison',
    ],
    results: [
      'Baseline-vs-ensemble comparison across multiple classification metrics',
      'Interpretable linear model with ensemble performance benchmark',
    ],
    github: undefined,
    visualTheme: 'scientific',
    accentColor: '#A6B6A0',
  },
  {
    id: 'vehicle-booking',
    index: '04',
    title: 'Online Vehicle Booking System',
    subtitle: 'Full-stack booking application with availability management',
    category: 'Full-Stack · Software Engineering',
    year: '2024',
    status: 'COMPLETED',
    tech: ['ReactJS', 'Flask', 'Python', 'SQL'],
    overview:
      'A full-stack vehicle booking application with a React frontend, Flask backend and SQL database, including booking management with seat and slot availability checks.',
    problem:
      'Vehicle booking requires a system that can manage inventory, check seat or slot availability in real time, handle bookings transactionally, and present an intuitive interface to end users.',
    approach:
      'Developed a full-stack vehicle booking application using React, Flask and SQL. Designed database tables and implemented booking management with seat/slot availability checks.',
    architecture: [
      'React frontend for booking interface and user interaction',
      'Flask REST API for booking, availability and vehicle management',
      'SQL database with normalized tables for vehicles, slots and bookings',
      'Availability-check logic to prevent double bookings',
    ],
    implementation: [
      'Database schema design for vehicles, time slots and bookings',
      'Flask API endpoints for listing, booking and availability queries',
      'React components for search, booking flow and confirmation',
      'Seat/slot availability validation before booking confirmation',
    ],
    github: undefined,
    visualTheme: 'product',
    accentColor: '#8295A8',
  },
];
