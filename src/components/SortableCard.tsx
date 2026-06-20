import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, X } from 'lucide-react';
import type { DocumentCard } from '@/data/types';
import { categoryColors } from '@/components/DraggableCard';

interface SortableCardProps {
  card: DocumentCard;
  index: number;
  volumeId: string;
  onMoveBack: (cardId: string, volumeId: string) => void;
  submitted: boolean;
}

export function SortableCard({ card, index, volumeId, onMoveBack, submitted }: SortableCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: `card-${card.id}`,
    data: { card, volumeId },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const colors = categoryColors[card.category] || { bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-gray-500/20' };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        flex items-center gap-2 bg-[#111827] border border-white/[0.04] rounded-md px-2 py-1.5
        ${isDragging ? 'opacity-40 shadow-lg z-10' : 'opacity-100'}
        ${!submitted ? 'hover:border-white/10' : ''}
        transition-all duration-150
      `}
    >
      <span className="shrink-0 w-5 h-5 rounded bg-white/5 text-white/30 text-[10px] flex items-center justify-center font-medium">
        {index + 1}
      </span>
      {!submitted && (
        <div
          {...attributes}
          {...listeners}
          className="shrink-0 cursor-grab text-white/15 hover:text-white/40 transition-colors"
        >
          <GripVertical size={12} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-[11px] text-white/75 truncate">{card.name}</div>
      </div>
      <span className={`shrink-0 text-[9px] px-1 py-0.5 rounded ${colors.bg} ${colors.text}`}>
        {card.category}
      </span>
      {!submitted && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onMoveBack(card.id, volumeId);
          }}
          className="shrink-0 p-0.5 rounded hover:bg-white/5 text-white/15 hover:text-white/40 transition-colors"
        >
          <X size={11} />
        </button>
      )}
    </div>
  );
}
