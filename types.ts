
export type Language = 'fr' | 'en';

export interface Prediction {
  homeTeam: string;
  awayTeam: string;
  league: string;
  date: string;
  prediction1X2: string;
  overUnder: string;
  btts: 'Oui' | 'Non' | 'Yes' | 'No';
  confidence: number; // 0-100
  isElite: boolean;
  stats: {
    corners: string;
    cards: string;
    shots: string;
    fouls: string;
  };
  scorers: {
    name: string;
    team: string;
    probability: number;
    confidenceLevel: 'Low' | 'Medium' | 'High' | 'Faible' | 'Moyen' | 'Élevé';
  }[];
}

export interface ContentStrings {
  heroTitle: string;
  heroSub: string;
  ctaGetStarted: string;
  engineTitle: string;
  engineDesc: string;
  eliteTitle: string;
  eliteDesc: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
}
