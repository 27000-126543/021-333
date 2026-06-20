export interface CaseProject {
  id: string;
  name: string;
  type: 'residential' | 'road' | 'school';
  description: string;
  icon: string;
  projectInfo: {
    area: string;
    scale: string;
    structure: string;
    units: string[];
  };
}

export interface Volume {
  id: string;
  name: string;
  shortName: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export interface DocumentCard {
  id: string;
  caseId: string;
  name: string;
  category: string;
  description: string;
  correctVolume: string;
  correctOrder: number;
  hint: string;
  regulation: string;
}

export interface PlacedCard {
  cardId: string;
  volumeId: string;
  order: number;
}

export interface ScoreError {
  cardId: string;
  cardName: string;
  type: 'missing' | 'wrong_volume' | 'wrong_order';
  placedVolume: string;
  correctVolume: string;
  placedOrder: number;
  correctOrder: number;
  regulation: string;
}

export interface ScoreResult {
  totalScore: number;
  categoryScore: number;
  orderScore: number;
  starRating: number;
  errors: ScoreError[];
  knowledgePoints: string[];
}
