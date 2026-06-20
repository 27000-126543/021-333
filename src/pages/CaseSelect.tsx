import { useNavigate } from 'react-router-dom';
import { Building2, Route, School, ChevronRight, MapPin, Ruler, Layers, Users } from 'lucide-react';
import { cases } from '@/data/cases';
import { useStore } from '@/store/useStore';

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 size={32} />,
  Route: <Route size={32} />,
  School: <School size={32} />,
};

const typeLabels: Record<string, string> = {
  residential: '住宅建筑',
  road: '市政道路',
  school: '公共建筑',
};

export default function CaseSelect() {
  const navigate = useNavigate();
  const selectCase = useStore(s => s.selectCase);

  const handleSelect = (caseId: string) => {
    selectCase(caseId);
    navigate(`/practice/${caseId}`);
  };

  return (
    <div className="min-h-screen bg-[#0F1729]">
      <header className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1B2A4A] via-[#0F1729] to-[#1a1a2e]" />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 py-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1.5 h-10 bg-[#E8733A] rounded-full" />
            <h1 className="text-3xl font-bold text-white tracking-tight" style={{ fontFamily: '"Noto Serif SC", serif' }}>
              竣工资料组卷训练
            </h1>
          </div>
          <p className="text-white/50 text-sm ml-[18px] max-w-lg leading-relaxed">
            选择一个虚拟工程项目，将打乱的资料卡片拖入正确案卷并排列顺序，建立真实的组卷思路
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-5 h-5 rounded bg-[#E8733A] flex items-center justify-center">
            <span className="text-white text-xs font-bold">1</span>
          </div>
          <h2 className="text-lg font-semibold text-white/90">选择模拟项目</h2>
          <span className="text-white/30 text-sm ml-2">共 {cases.length} 个案例可选</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((c, index) => (
            <button
              key={c.id}
              onClick={() => handleSelect(c.id)}
              className="group relative text-left bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 transition-all duration-300 hover:bg-white/[0.06] hover:border-[#E8733A]/30 hover:shadow-[0_8px_30px_rgba(232,115,58,0.08)] hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#E8733A]/40"
            >
              <div className="absolute top-4 right-4 text-white/10 text-6xl font-black leading-none" style={{ fontFamily: '"Noto Serif SC", serif' }}>
                0{index + 1}
              </div>

              <div className="mb-4 w-14 h-14 rounded-xl bg-[#E8733A]/10 flex items-center justify-center text-[#E8733A]">
                {iconMap[c.icon]}
              </div>

              <div className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-[#E8733A]/10 text-[#E8733A] mb-3">
                {typeLabels[c.type]}
              </div>

              <h3 className="text-white/90 font-semibold text-base mb-2" style={{ fontFamily: '"Noto Serif SC", serif' }}>
                {c.name}
              </h3>
              <p className="text-white/40 text-xs leading-relaxed mb-5 line-clamp-3">
                {c.description}
              </p>

              <div className="space-y-2 mb-5 border-t border-white/5 pt-4">
                <div className="flex items-center gap-2 text-xs text-white/35">
                  <Ruler size={12} />
                  <span>{c.projectInfo.area}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/35">
                  <Layers size={12} />
                  <span>{c.projectInfo.structure}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/35">
                  <MapPin size={12} />
                  <span>{c.projectInfo.scale}</span>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[#E8733A] text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>开始练习</span>
                <ChevronRight size={14} />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 p-5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
          <div className="flex items-center gap-2 mb-3">
            <Users size={16} className="text-[#E8733A]" />
            <h3 className="text-sm font-semibold text-white/70">练习说明</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-white/35 leading-relaxed">
            <div className="flex gap-2">
              <span className="shrink-0 w-5 h-5 rounded bg-[#E8733A]/15 text-[#E8733A] flex items-center justify-center font-bold text-[10px]">1</span>
              <span>选择一个虚拟案例，系统将给出该工程的所有竣工资料卡片（已打乱顺序）</span>
            </div>
            <div className="flex gap-2">
              <span className="shrink-0 w-5 h-5 rounded bg-[#E8733A]/15 text-[#E8733A] flex items-center justify-center font-bold text-[10px]">2</span>
              <span>将资料卡片拖入对应的案卷（基建文件、质量控制、安全功能、竣工图、竣工验收），并排列目录顺序</span>
            </div>
            <div className="flex gap-2">
              <span className="shrink-0 w-5 h-5 rounded bg-[#E8733A]/15 text-[#E8733A] flex items-center justify-center font-bold text-[10px]">3</span>
              <span>提交后系统自动评分，指出漏放、错放和顺序问题，并给出规范依据解释</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
