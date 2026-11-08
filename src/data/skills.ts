export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    label: 'Programming',
    items: ['Python', 'Java', 'SQL', 'JavaScript'],
  },
  {
    id: 'machine-learning',
    label: 'Machine Learning',
    items: ['Scikit-learn', 'TensorFlow / Keras', 'PyTorch', 'CNNs', 'Logistic Regression', 'Random Forest'],
  },
  {
    id: 'computer-vision',
    label: 'Computer Vision',
    items: ['OpenCV', 'Image Processing', 'Face Detection', 'Object Detection'],
  },
  {
    id: 'data-processing',
    label: 'Data Processing',
    items: ['NumPy', 'Pandas', 'Matplotlib'],
  },
  {
    id: 'web-development',
    label: 'Web Development',
    items: ['ReactJS', 'Flask', 'HTML / CSS'],
  },
  {
    id: 'tools',
    label: 'Tools',
    items: ['Git', 'Jupyter Notebook', 'VS Code', 'MATLAB'],
  },
];
