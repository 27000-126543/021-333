import { useParams, useNavigate } from 'react-router-dom';
import { useCallback, useState, useEffect } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { ArrowLeft, Send, RotateCcw, Lightbulb, FileText, X } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { cases, volumes, getCardsByCase } from '@/data/cases';
import { DraggableCard } from '@/components/DraggableCard';
import { SortableCard } from '@/components/SortableCard';
import { VolumeSlot } from '@/components/VolumeSlot';

function stripCardPrefix(id: string): string {
  return id.startsWith('card-') ? id.slice(5) : id;
}

export default function Practice() {
  const { caseId } = useParams<{ caseId: string }>();
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [expandedVolume, setExpandedVolume] = useState<string | null>(null);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  const selectedCaseId = useStore(s => s.selectedCaseId);
  const unplacedCards = useStore(s => s.unplacedCards);
  const volumeCards = useStore(s => s.volumeCards);
  const hints = useStore(s => s.hints);
  const submitted = useStore(s => s.submitted);
  const moveCardToVolume = useStore(s => s.moveCardToVolume);
  const moveCardBackToPool = useStore(s => s.moveCardBackToPool);
  const reorderInVolume = useStore(s => s.reorderInVolume);
  const submit = useStore(s => s.submit);
  const reset = useStore(s => s.reset);
  const selectCase = useStore(s => s.selectCase);

  const caseData = cases.find(c => c.id === caseId);
  const allCards = caseId ? getCardsByCase(caseId) : [];

  useEffect(() => {
    if (caseId && selectedCaseId !== caseId) {
      selectCase(caseId);
    }
  }, [caseId, selectedCaseId, selectCase]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const getCardById = useCallback(
    (id: string) => allCards.find(c => c.id === id),
    [allCards]
  );

  const findCardVolume = useCallback(
    (cardId: string): string | null => {
      const bare = stripCardPrefix(cardId);
      for (const [vid, ids] of Object.entries(volumeCards)) {
        if (ids.includes(bare)) return vid;
      }
      return null;
    },
    [volumeCards]
  );

  const handleDragStart = (event: DragStartEvent) => {
    const rawId = String(event.active.id);
    setActiveId(stripCardPrefix(rawId));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const rawActiveId = String(active.id);
    const activeCardId = stripCardPrefix(rawActiveId);
    const rawOverId = String(over.id);
    const overCardId = stripCardPrefix(rawOverId);

    if (rawOverId.startsWith('volume-')) {
      moveCardToVolume(activeCardId, rawOverId);
      setExpandedVolume(rawOverId);
      return;
    }

    if (rawOverId === 'card-pool') {
      const currentVolume = findCardVolume(activeCardId);
      if (currentVolume) {
        moveCardBackToPool(activeCardId, currentVolume);
      }
      return;
    }

    const activeVolume = findCardVolume(activeCardId);
    const overVolume = findCardVolume(overCardId);

    if (activeVolume && overVolume && activeVolume === overVolume) {
      const ids = volumeCards[activeVolume] || [];
      const oldIndex = ids.indexOf(activeCardId);
      const newIndex = ids.indexOf(overCardId);
      if (oldIndex !== -1 && newIndex !== -1) {
        reorderInVolume(activeVolume, oldIndex, newIndex);
      }
    } else if (overVolume) {
      moveCardToVolume(activeCardId, overVolume);
      setExpandedVolume(overVolume);
    } else if (rawOverId.startsWith('volume-')) {
      moveCardToVolume(activeCardId, rawOverId);
      setExpandedVolume(rawOverId);
    }
  };

  if (!caseData) {
    return (
      <div className="min-h-screen bg-[#0F1729] flex items-center justify-center">
        <p className="text-white/50">案例未找到</p>
      </div>
    );
  }

  const activeCard = activeId ? getCardById(activeId) : null;
  const totalPlaced = Object.values(volumeCards).reduce((sum, ids) => sum + ids.length, 0);
  const totalCards = allCards.length;
  const allPlaced = totalPlaced === totalCards;

  return (
    <div className="min-h-screen bg-[#0F1729] flex flex-col">
      <header className="shrink-0 border-b border-white/5 bg-[#0F1729]/90 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-[1440px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white/70 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="w-px h-5 bg-white/10" />
            <div>
              <h1 className="text-sm font-semibold text-white/90" style={{ fontFamily: '"Noto Serif SC", serif' }}>
                {caseData.name}
              </h1>
              <p className="text-[10px] text-white/30">组卷练习</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-xs text-white/40">
              已放置 <span className="text-white/80 font-medium">{totalPlaced}</span> / {totalCards}
            </div>
            <div className="w-20 h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#E8733A] rounded-full transition-all duration-300"
                style={{ width: `${(totalPlaced / totalCards) * 100}%` }}
              />
            </div>
            <button
              onClick={reset}
              className="p-1.5 rounded-lg hover:bg-white/5 text-white/30 hover:text-white/60 transition-colors"
              title="重置练习"
            >
              <RotateCcw size={16} />
            </button>
            {!submitted && (
              <button
                onClick={() => {
                  if (allPlaced) {
                    setConfirmSubmit(true);
                  } else {
                    submit();
                    navigate(`/review/${caseId}`);
                  }
                }}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#E8733A] text-white text-xs font-medium hover:bg-[#d4622e] transition-colors"
              >
                <Send size={13} />
                提交评分
              </button>
            )}
          </div>
        </div>
      </header>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 flex overflow-hidden" style={{ height: 'calc(100vh - 52px)' }}>
          <aside className="w-[280px] shrink-0 border-r border-white/5 flex flex-col">
            <div className="p-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <FileText size={14} className="text-[#E8733A]" />
                <span className="text-xs font-medium text-white/60">待归类资料</span>
              </div>
              <span className="text-[10px] text-white/25 bg-white/5 px-1.5 py-0.5 rounded">
                {unplacedCards.length} 份
              </span>
            </div>
            <div
              className="flex-1 overflow-y-auto p-3 space-y-2"
            >
              {unplacedCards.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-white/20 text-xs">
                  <FileText size={24} className="mb-2 opacity-30" />
                  所有资料已归类
                </div>
              ) : (
                unplacedCards.map(cardId => {
                  const card = getCardById(cardId);
                  if (!card) return null;
                  return (
                    <DraggableCard
                      key={card.id}
                      card={card}
                      id={card.id}
                    />
                  );
                })
              )}
            </div>
          </aside>

          <main className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
              {volumes.map(vol => {
                const cards = (volumeCards[vol.id] || []).map(id => getCardById(id)).filter(Boolean);
                const isExpanded = expandedVolume === vol.id;

                return (
                  <VolumeSlot
                    key={vol.id}
                    volume={vol}
                    cards={cards}
                    isExpanded={isExpanded}
                    onToggleExpand={() => setExpandedVolume(isExpanded ? null : vol.id)}
                    onMoveBack={moveCardBackToPool}
                    submitted={submitted}
                  >
                    <SortableContext
                      items={(volumeCards[vol.id] || []).map(id => `card-${id}`)}
                      strategy={verticalListSortingStrategy}
                    >
                      {(volumeCards[vol.id] || []).map((cardId, idx) => {
                        const card = getCardById(cardId);
                        if (!card) return null;
                        return (
                          <SortableCard
                            key={cardId}
                            card={card}
                            index={idx}
                            volumeId={vol.id}
                            onMoveBack={moveCardBackToPool}
                            submitted={submitted}
                          />
                        );
                      })}
                    </SortableContext>
                  </VolumeSlot>
                );
              })}
            </div>
          </main>
        </div>

        <DragOverlay>
          {activeCard ? (
            <div className="bg-[#1a2640] border border-[#E8733A]/40 rounded-lg px-3 py-2 shadow-xl shadow-[#E8733A]/10 max-w-[260px]">
              <div className="text-xs font-medium text-white/90">{activeCard.name}</div>
              <div className="text-[10px] text-white/40 mt-0.5">{activeCard.category}</div>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm">
        {hints.map(hint => (
          <div
            key={hint.id}
            className="flex items-start gap-2 bg-[#1a2640] border border-[#E8733A]/20 rounded-lg px-3 py-2.5 shadow-lg animate-slide-in"
          >
            <Lightbulb size={14} className="shrink-0 text-[#E8733A] mt-0.5" />
            <div>
              <div className="text-[10px] text-[#E8733A] font-medium mb-0.5">{hint.volumeName}</div>
              <div className="text-xs text-white/60 leading-relaxed">{hint.message}</div>
            </div>
            <button
              onClick={() => useStore.getState().removeHint(hint.id)}
              className="shrink-0 text-white/20 hover:text-white/50"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>

      {confirmSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-[#1a2640] border border-white/10 rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl">
            <h3 className="text-base font-semibold text-white/90 mb-2" style={{ fontFamily: '"Noto Serif SC", serif' }}>
              确认提交
            </h3>
            <p className="text-sm text-white/40 mb-5 leading-relaxed">
              已将全部 {totalCards} 份资料归类完毕。提交后将生成评分报告，无法再修改归类。
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmSubmit(false)}
                className="flex-1 px-4 py-2 rounded-lg border border-white/10 text-white/50 text-sm hover:bg-white/5 transition-colors"
              >
                返回修改
              </button>
              <button
                onClick={() => {
                  setConfirmSubmit(false);
                  submit();
                  navigate(`/review/${caseId}`);
                }}
                className="flex-1 px-4 py-2 rounded-lg bg-[#E8733A] text-white text-sm font-medium hover:bg-[#d4622e] transition-colors"
              >
                确认提交
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
