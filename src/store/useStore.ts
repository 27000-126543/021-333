import { create } from 'zustand';
import type { ScoreError, ScoreResult, DocumentCard } from '@/data/types';
import { getCardsByCase, shuffleCards, volumes } from '@/data/cases';

interface VolumeCards {
  [volumeId: string]: string[];
}

interface HintToast {
  id: string;
  message: string;
  volumeName: string;
}

interface AppState {
  selectedCaseId: string | null;
  unplacedCards: string[];
  volumeCards: VolumeCards;
  hints: HintToast[];
  scoreResult: ScoreResult | null;
  submitted: boolean;

  selectCase: (caseId: string) => void;
  moveCardToVolume: (cardId: string, volumeId: string) => void;
  removeCardFromVolume: (cardId: string, volumeId: string) => void;
  moveCardBackToPool: (cardId: string, volumeId: string) => void;
  reorderInVolume: (volumeId: string, oldIndex: number, newIndex: number) => void;
  addHint: (cardId: string, message: string, volumeName: string) => void;
  removeHint: (id: string) => void;
  submit: () => void;
  reset: () => void;
}

let hintCounter = 0;

export const useStore = create<AppState>((set, get) => ({
  selectedCaseId: null,
  unplacedCards: [],
  volumeCards: {},
  hints: [],
  scoreResult: null,
  submitted: false,

  selectCase: (caseId: string) => {
    const cards = getCardsByCase(caseId);
    const shuffled = shuffleCards(cards);
    const vc: VolumeCards = {};
    volumes.forEach(v => { vc[v.id] = []; });
    set({
      selectedCaseId: caseId,
      unplacedCards: shuffled.map(c => c.id),
      volumeCards: vc,
      scoreResult: null,
      submitted: false,
    });
  },

  moveCardToVolume: (cardId: string, volumeId: string) => {
    const state = get();
    if (state.submitted) return;

    const cards = getCardsByCase(state.selectedCaseId!);
    const card = cards.find(c => c.id === cardId);
    if (!card) return;

    const volume = volumes.find(v => v.id === volumeId);
    if (!volume) return;

    set(s => {
      const newUnplaced = s.unplacedCards.filter(id => id !== cardId);
      let newVolumeCards = { ...s.volumeCards };

      let targetVolume = volumeId;
      Object.entries(s.volumeCards).forEach(([vid, cardIds]) => {
        if (cardIds.includes(cardId)) {
          newVolumeCards[vid] = cardIds.filter(id => id !== cardId);
        }
      });

      if (!newVolumeCards[targetVolume]) {
        newVolumeCards[targetVolume] = [];
      }
      newVolumeCards[targetVolume] = [...newVolumeCards[targetVolume], cardId];

      return { unplacedCards: newUnplaced, volumeCards: newVolumeCards };
    });

    get().addHint(cardId, card.hint, volume.name);
  },

  removeCardFromVolume: (cardId: string, volumeId: string) => {
    set(s => {
      const newVolumeCards = { ...s.volumeCards };
      newVolumeCards[volumeId] = (newVolumeCards[volumeId] || []).filter(id => id !== cardId);
      return { volumeCards: newVolumeCards };
    });
  },

  moveCardBackToPool: (cardId: string, volumeId: string) => {
    const state = get();
    if (state.submitted) return;
    set(s => {
      const newVolumeCards = { ...s.volumeCards };
      newVolumeCards[volumeId] = (newVolumeCards[volumeId] || []).filter(id => id !== cardId);
      const newUnplaced = [...s.unplacedCards, cardId];
      return { volumeCards: newVolumeCards, unplacedCards: newUnplaced };
    });
  },

  reorderInVolume: (volumeId: string, oldIndex: number, newIndex: number) => {
    set(s => {
      const cards = [...(s.volumeCards[volumeId] || [])];
      const [moved] = cards.splice(oldIndex, 1);
      cards.splice(newIndex, 0, moved);
      const newVolumeCards = { ...s.volumeCards, [volumeId]: cards };
      return { volumeCards: newVolumeCards };
    });
  },

  addHint: (cardId: string, message: string, volumeName: string) => {
    const id = `hint-${++hintCounter}`;
    set(s => ({
      hints: [...s.hints, { id, message, volumeName }],
    }));
    setTimeout(() => {
      get().removeHint(id);
    }, 4000);
  },

  removeHint: (id: string) => {
    set(s => ({
      hints: s.hints.filter(h => h.id !== id),
    }));
  },

  submit: () => {
    const state = get();
    if (!state.selectedCaseId) return;

    const cards = getCardsByCase(state.selectedCaseId);
    const errors: ScoreError[] = [];
    let categoryCorrect = 0;
    let orderCorrect = 0;
    const totalCards = cards.length;

    const placedCardIds = new Set<string>();
    Object.values(state.volumeCards).forEach(ids => {
      ids.forEach(id => placedCardIds.add(id));
    });

    cards.forEach(card => {
      if (!placedCardIds.has(card.id)) {
        errors.push({
          cardId: card.id,
          cardName: card.name,
          type: 'missing',
          placedVolume: '',
          correctVolume: card.correctVolume,
          placedOrder: 0,
          correctOrder: card.correctOrder,
          regulation: card.regulation,
        });
        return;
      }

      let placedVolumeId = '';
      let placedOrder = 0;
      for (const [volumeId, ids] of Object.entries(state.volumeCards)) {
        const idx = ids.indexOf(card.id);
        if (idx !== -1) {
          placedVolumeId = volumeId;
          placedOrder = idx + 1;
          break;
        }
      }

      if (placedVolumeId !== card.correctVolume) {
        errors.push({
          cardId: card.id,
          cardName: card.name,
          type: 'wrong_volume',
          placedVolume: placedVolumeId,
          correctVolume: card.correctVolume,
          placedOrder,
          correctOrder: card.correctOrder,
          regulation: card.regulation,
        });
      } else {
        categoryCorrect++;
        const correctCards = cards.filter(c => c.correctVolume === card.correctVolume);
        const sortedCorrect = [...correctCards].sort((a, b) => a.correctOrder - b.correctOrder);
        const expectedPosition = sortedCorrect.findIndex(c => c.id === card.id) + 1;
        if (placedOrder === expectedPosition) {
          orderCorrect++;
        } else {
          errors.push({
            cardId: card.id,
            cardName: card.name,
            type: 'wrong_order',
            placedVolume: placedVolumeId,
            correctVolume: card.correctVolume,
            placedOrder,
            correctOrder: card.correctOrder,
            regulation: card.regulation,
          });
        }
      }
    });

    const categoryScore = Math.round((categoryCorrect / totalCards) * 60);
    const orderScore = Math.round((orderCorrect / totalCards) * 40);
    const totalScore = categoryScore + orderScore;
    const starRating = totalScore >= 90 ? 5 : totalScore >= 75 ? 4 : totalScore >= 60 ? 3 : totalScore >= 40 ? 2 : 1;

    const knowledgePoints = extractKnowledgePoints(errors, cards);

    set({
      scoreResult: {
        totalScore,
        categoryScore,
        orderScore,
        starRating,
        errors,
        knowledgePoints,
      },
      submitted: true,
    });
  },

  reset: () => {
    const state = get();
    if (state.selectedCaseId) {
      state.selectCase(state.selectedCaseId);
    }
  },
}));

function extractKnowledgePoints(errors: ScoreError[], cards: DocumentCard[]): string[] {
  const points: string[] = [];
  const hasMissing = errors.some(e => e.type === 'missing');
  const hasWrongVolume = errors.some(e => e.type === 'wrong_volume');
  const hasWrongOrder = errors.some(e => e.type === 'wrong_order');

  if (hasMissing) {
    points.push('所有资料卡片都应归入对应案卷，不可遗漏。未放置的卡片视为漏放，将影响竣工资料的完整性。');
  }
  if (hasWrongVolume) {
    points.push('竣工资料按内容性质分为五大类：基建文件、质量控制资料、安全与功能检验资料、竣工图、竣工验收文件，分类归档是组卷的基本要求。');
  }
  if (errors.some(e => e.type === 'wrong_volume' && e.correctVolume === 'volume-jgt')) {
    points.push('竣工图应单独成卷，不得与质量控制资料或其他文件混放。这是《建设工程文件归档规范》GB/T 50328 的明确规定。');
  }
  if (errors.some(e => e.type === 'wrong_volume' && cards.find(c => c.id === e.cardId)?.category === '基建文件')) {
    points.push('施工许可证、规划许可证、中标通知书等前期审批文件属于基建文件卷，不应归入质量控制资料卷。');
  }
  if (errors.some(e => e.type === 'wrong_volume' && cards.find(c => c.id === e.cardId)?.category === '安全功能')) {
    points.push('功能检测报告、试运行记录等安全与功能检验资料应单独成卷，与质量控制资料（材料证明、检验批验收）区分开。');
  }
  if (hasWrongOrder) {
    points.push('案卷内目录应按形成时间或逻辑顺序排列：基建文件按审批先后、质量资料按施工工序、竣工图按专业分类编排。');
  }
  if (errors.some(e => e.type === 'wrong_volume' && e.correctVolume === 'volume-ys')) {
    points.push('竣工验收报告、备案表等验收文件属于竣工验收文件卷，是工程交付使用的法定文件，应与过程质量控制资料区分。');
  }

  if (points.length === 0) {
    points.push('完美！你已掌握竣工资料组卷的核心规则，分类准确、顺序合理。保持这个水平，在实际工作中也能高效完成组卷工作。');
  }

  return points;
}
