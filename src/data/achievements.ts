export interface Certification {
  title: string;
  issuer: string;
  date: string;
}

export const certifications: Certification[] = [
  { title: 'Deep Learning with PyTorch for Medical Image Analysis', issuer: 'Udemy', date: 'Aug 2026' },
  { title: 'Oracle Certified Foundations Associate — Java', issuer: 'Oracle University', date: '2026' },
  { title: 'Prompt Engineering for Everyone Bootcamp', issuer: 'Udemy', date: 'Aug 2026' },
  { title: 'Data Visualisation: Empowering Business with Effective Insights', issuer: 'Tata / Forage', date: 'Mar 2026' },
  { title: 'RTL, IP Integration, and SoC Signoff', issuer: 'NIELIT / Ministry of Electronics and IT', date: 'Feb 2026' },
];

export interface Achievement {
  title: string;
  context: string;
}

export const achievements: Achievement[] = [
  { title: 'Second Place', context: 'Short Film Creation Event' },
  { title: 'Member', context: 'Mathematics Club' },
  { title: 'Senior Member', context: 'Rajasthan Club' },
];
