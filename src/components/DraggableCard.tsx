import { useDraggable } from '@dnd-kit/core';
import type { DocumentCard } from '@/data/types';

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  '基建文件': { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20' },
  '质量控制': { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20' },
  '安全功能': { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/20' },
  '竣工图': { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20' },
  '竣工验收': { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/20' },
};

interface DraggableCardProps {
  card: DocumentCard;
  id: string;
}

export function DraggableCard({ card, id }: DraggableCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    data: { card },
  });

  const colors = categoryColors[card.category] || { bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-gray-500/20' };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`
        group relative bg-[#141e33] border border-white/[0.06] rounded-lg px-3 py-2.5 cursor-grab
        hover:border-[#E8733A]/30 hover:bg-[#1a2640]
        transition-all duration-200
        ${isDragging ? 'opacity-30 scale-95' : 'opacity-100'}
      `}
    >
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          <div className="text-xs font-medium text-white/85 leading-snug truncate">{card.name}</div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`text-[10px] px-1.5 py-0.5 rounded ${colors.bg} ${colors.text} ${colors.border} border`}>
              {card.category}
            </span>
          </div>
        </div>
        <div className="shrink-0 w-4 h-4 rounded border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-50 transition-opacity">
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" className="text-white/40">
            <circle cx="2" cy="2" r="1" fill="currentColor" />
            <circle cx="6" cy="2" r="1" fill="currentColor" />
            <circle cx="2" cy="6" r="1" fill="currentColor" />
            <circle cx="6" cy="6" r="1" fill="currentColor" />
          </svg>
        </div>
      </div>
      <div className="text-[10px] text-white/25 mt-1.5 leading-relaxed line-clamp-2">{card.description}</div>
    </div>
  );
}

export { categoryColors };
