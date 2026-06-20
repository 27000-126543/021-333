import { useDroppable } from '@dnd-kit/core';
import { ChevronDown, ChevronRight, FolderOpen, Folder } from 'lucide-react';
import type { Volume, DocumentCard } from '@/data/types';
import type { ReactNode } from 'react';

interface VolumeSlotProps {
  volume: Volume;
  cards: (DocumentCard | undefined)[];
  isExpanded: boolean;
  onToggleExpand: () => void;
  onMoveBack: (cardId: string, volumeId: string) => void;
  submitted: boolean;
  children: ReactNode;
}

export function VolumeSlot({
  volume,
  cards,
  isExpanded,
  onToggleExpand,
  submitted,
  children,
}: VolumeSlotProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: volume.id,
    data: { volumeId: volume.id },
  });

  const validCards = cards.filter(Boolean) as DocumentCard[];

  return (
    <div
      ref={setNodeRef}
      className={`
        rounded-xl border transition-all duration-200 overflow-hidden
        ${isOver
          ? 'border-[#E8733A]/50 bg-[#E8733A]/[0.03] shadow-[0_0_20px_rgba(232,115,58,0.08)]'
          : 'border-white/[0.06] bg-white/[0.01]'
        }
      `}
    >
      <button
        onClick={onToggleExpand}
        className="w-full flex items-center gap-2 px-3 py-2.5 hover:bg-white/[0.02] transition-colors text-left"
      >
        <div
          className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${volume.color}15`, color: volume.color }}
        >
          {isExpanded ? <FolderOpen size={14} /> : <Folder size={14} />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-semibold text-white/80 truncate">{volume.name}</div>
          <div className="text-[10px] text-white/25 truncate">{volume.description}</div>
        </div>
        <span
          className="shrink-0 text-[10px] px-1.5 py-0.5 rounded-full font-medium"
          style={{
            backgroundColor: validCards.length > 0 ? `${volume.color}15` : 'rgba(255,255,255,0.03)',
            color: validCards.length > 0 ? volume.color : 'rgba(255,255,255,0.2)',
          }}
        >
          {validCards.length} 份
        </span>
        <div className="shrink-0 text-white/20">
          {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </div>
      </button>

      {isExpanded && (
        <div className="px-3 pb-3 space-y-1.5">
          {validCards.length === 0 ? (
            <div
              className={`
                py-6 rounded-lg border border-dashed text-center text-[10px]
                ${isOver
                  ? 'border-[#E8733A]/40 text-[#E8733A]/60 bg-[#E8733A]/[0.03]'
                  : 'border-white/[0.06] text-white/15'
                }
              `}
            >
              将资料卡片拖放到此处
            </div>
          ) : (
            <div className="space-y-1">
              {children}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
