import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RotateCcw, Star, AlertTriangle, CheckCircle2, XCircle, ArrowUpDown, BookOpen, Lightbulb } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { cases, volumes, getCardsByCase } from '@/data/cases';
import type { ScoreError } from '@/data/types';

export default function Review() {
  const { caseId } = useParams<{ caseId: string }>();
  const navigate = useNavigate();
  const scoreResult = useStore(s => s.scoreResult);
  const reset = useStore(s => s.reset);
  const selectCase = useStore(s => s.selectCase);

  const caseData = cases.find(c => c.id === caseId);
  const allCards = caseId ? getCardsByCase(caseId) : [];

  if (!caseData || !scoreResult) {
    return (
      <div className="min-h-screen bg-[#0F1729] flex items-center justify-center">
        <p className="text-white/50">暂无评分结果</p>
      </div>
    );
  }

  const handleRetry = () => {
    if (caseId) {
      selectCase(caseId);
      navigate(`/practice/${caseId}`);
    }
  };

  const getVolumeName = (id: string) => volumes.find(v => v.id === id)?.name || id;
  const getVolumeColor = (id: string) => volumes.find(v => v.id === id)?.color || '#fff';

  const missingErrors = scoreResult.errors.filter(e => e.type === 'missing');
  const wrongVolumeErrors = scoreResult.errors.filter(e => e.type === 'wrong_volume');
  const wrongOrderErrors = scoreResult.errors.filter(e => e.type === 'wrong_order');

  return (
    <div className="min-h-screen bg-[#0F1729]">
      <header className="border-b border-white/5 bg-[#0F1729]/90 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white/70 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <h1 className="text-sm font-semibold text-white/90" style={{ fontFamily: '"Noto Serif SC", serif' }}>
                评分讲评 — {caseData.name}
              </h1>
              <p className="text-[10px] text-white/30">查看评分报告与组卷解析</p>
            </div>
          </div>
          <button
            onClick={handleRetry}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-white/5 text-white/60 text-xs font-medium hover:bg-white/10 transition-colors"
          >
            <RotateCcw size={13} />
            重新练习
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1 flex flex-col items-center justify-center bg-white/[0.02] border border-white/[0.06] rounded-2xl p-8">
            <div className="text-5xl font-black text-white/90 mb-2" style={{ fontFamily: '"Noto Serif SC", serif' }}>
              {scoreResult.totalScore}
            </div>
            <div className="text-xs text-white/30 mb-4">总分（满分100）</div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <Star
                  key={i}
                  size={18}
                  className={i <= scoreResult.starRating ? 'text-[#E8733A] fill-[#E8733A]' : 'text-white/10'}
                />
              ))}
            </div>
            <div className="text-xs text-white/30 mt-2">
              {scoreResult.starRating >= 5 ? '完美组卷' :
               scoreResult.starRating >= 4 ? '优秀' :
               scoreResult.starRating >= 3 ? '良好' :
               scoreResult.starRating >= 2 ? '需改进' : '需重新学习'}
            </div>
          </div>

          <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white/70 mb-4">得分构成</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-white/50">分类正确性（满分60）</span>
                  <span className="text-white/80 font-medium">{scoreResult.categoryScore}</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#E8733A] rounded-full transition-all duration-500"
                    style={{ width: `${(scoreResult.categoryScore / 60) * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-white/50">顺序合理性（满分40）</span>
                  <span className="text-white/80 font-medium">{scoreResult.orderScore}</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#2563EB] rounded-full transition-all duration-500"
                    style={{ width: `${(scoreResult.orderScore / 40) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/5 grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-lg font-bold text-white/80">{allCards.length}</div>
                <div className="text-[10px] text-white/25">资料总数</div>
              </div>
              <div>
                <div className="text-lg font-bold text-[#E8733A]">{scoreResult.errors.length}</div>
                <div className="text-[10px] text-white/25">问题数</div>
              </div>
              <div>
                <div className="text-lg font-bold text-green-400">{allCards.length - scoreResult.errors.length}</div>
                <div className="text-[10px] text-white/25">正确数</div>
              </div>
            </div>
          </div>
        </div>

        {scoreResult.errors.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle size={16} className="text-[#E8733A]" />
              <h2 className="text-base font-semibold text-white/80" style={{ fontFamily: '"Noto Serif SC", serif' }}>
                错误明细
              </h2>
            </div>

            {missingErrors.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <XCircle size={14} className="text-red-400" />
                  <span className="text-xs font-medium text-red-400">漏放资料（{missingErrors.length}项）</span>
                </div>
                <div className="space-y-2">
                  {missingErrors.map(err => (
                    <ErrorCard key={err.cardId} error={err} getVolumeName={getVolumeName} getVolumeColor={getVolumeColor} />
                  ))}
                </div>
              </div>
            )}

            {wrongVolumeErrors.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle size={14} className="text-yellow-400" />
                  <span className="text-xs font-medium text-yellow-400">错放案卷（{wrongVolumeErrors.length}项）</span>
                </div>
                <div className="space-y-2">
                  {wrongVolumeErrors.map(err => (
                    <ErrorCard key={err.cardId} error={err} getVolumeName={getVolumeName} getVolumeColor={getVolumeColor} />
                  ))}
                </div>
              </div>
            )}

            {wrongOrderErrors.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <ArrowUpDown size={14} className="text-blue-400" />
                  <span className="text-xs font-medium text-blue-400">顺序不合理（{wrongOrderErrors.length}项）</span>
                </div>
                <div className="space-y-2">
                  {wrongOrderErrors.map(err => (
                    <ErrorCard key={err.cardId} error={err} getVolumeName={getVolumeName} getVolumeColor={getVolumeColor} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {scoreResult.errors.length === 0 && (
          <div className="mb-8 p-6 bg-green-500/[0.04] border border-green-500/10 rounded-2xl text-center">
            <CheckCircle2 size={40} className="mx-auto mb-3 text-green-400" />
            <h3 className="text-lg font-semibold text-green-400 mb-2" style={{ fontFamily: '"Noto Serif SC", serif' }}>
              完美组卷！
            </h3>
            <p className="text-sm text-white/40">所有资料分类正确、顺序合理，继续保持！</p>
          </div>
        )}

        <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen size={16} className="text-[#E8733A]" />
            <h2 className="text-base font-semibold text-white/80" style={{ fontFamily: '"Noto Serif SC", serif' }}>
              知识总结
            </h2>
          </div>
          <div className="space-y-3">
            {scoreResult.knowledgePoints.map((point, idx) => (
              <div key={idx} className="flex items-start gap-2.5 bg-[#111827] rounded-lg p-3">
                <div className="shrink-0 mt-0.5">
                  <Lightbulb size={14} className="text-[#E8733A]" />
                </div>
                <p className="text-xs text-white/50 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={handleRetry}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#E8733A] text-white text-sm font-medium hover:bg-[#d4622e] transition-colors"
          >
            <RotateCcw size={15} />
            再练一次
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-white/10 text-white/50 text-sm hover:bg-white/5 transition-colors"
          >
            换个案例
          </button>
        </div>
      </main>
    </div>
  );
}

function ErrorCard({
  error,
  getVolumeName,
  getVolumeColor,
}: {
  error: ScoreError;
  getVolumeName: (id: string) => string;
  getVolumeColor: (id: string) => string;
}) {
  const typeLabel = error.type === 'missing' ? '漏放' : error.type === 'wrong_volume' ? '错放' : '顺序';
  const typeColor = error.type === 'missing' ? 'text-red-400 bg-red-400/10' : error.type === 'wrong_volume' ? 'text-yellow-400 bg-yellow-400/10' : 'text-blue-400 bg-blue-400/10';

  return (
    <div className="bg-[#111827] border border-white/[0.04] rounded-lg px-4 py-3">
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${typeColor}`}>
          {typeLabel}
        </span>
        <span className="text-xs font-medium text-white/80">{error.cardName}</span>
      </div>
      <div className="text-[11px] text-white/30 leading-relaxed space-y-1">
        {error.type === 'missing' && (
          <p>该资料未归入任何案卷。应归入 <span style={{ color: getVolumeColor(error.correctVolume) }}>{getVolumeName(error.correctVolume)}</span>，排在第 {error.correctOrder} 位。</p>
        )}
        {error.type === 'wrong_volume' && (
          <p>错放入 <span className="text-white/50">{getVolumeName(error.placedVolume)}</span>，应归入 <span style={{ color: getVolumeColor(error.correctVolume) }}>{getVolumeName(error.correctVolume)}</span>。</p>
        )}
        {error.type === 'wrong_order' && (
          <p>在 <span style={{ color: getVolumeColor(error.correctVolume) }}>{getVolumeName(error.correctVolume)}</span> 中排在第 {error.placedOrder} 位，正确顺序应为第 {error.correctOrder} 位。</p>
        )}
        <p className="text-[10px] text-white/15 italic">{error.regulation}</p>
      </div>
    </div>
  );
}
