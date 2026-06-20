import type { Volume, CaseProject, DocumentCard } from './types';

export const volumes: Volume[] = [
  {
    id: 'volume-jj',
    name: '基建文件卷',
    shortName: '基建',
    description: '前期审批、许可、招投标等文件',
    color: '#DC2626',
    bgColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  {
    id: 'volume-zl',
    name: '质量控制资料卷',
    shortName: '质量',
    description: '材料证明、检验批验收、隐蔽工程记录等',
    color: '#2563EB',
    bgColor: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  {
    id: 'volume-aq',
    name: '安全与功能检验资料卷',
    shortName: '安全功能',
    description: '功能检测、安全鉴定、试验记录等',
    color: '#16A34A',
    bgColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  {
    id: 'volume-jgt',
    name: '竣工图卷',
    shortName: '竣工图',
    description: '各专业竣工图纸，应单独成卷',
    color: '#9333EA',
    bgColor: '#FAF5FF',
    borderColor: '#E9D5FF',
  },
  {
    id: 'volume-ys',
    name: '竣工验收文件卷',
    shortName: '验收',
    description: '竣工验收报告、备案表等',
    color: '#EA580C',
    bgColor: '#FFF7ED',
    borderColor: '#FED7AA',
  },
];

export const cases: CaseProject[] = [
  {
    id: 'case-residential',
    name: '阳光花园多层住宅楼',
    type: 'residential',
    description: '6层砖混结构住宅楼，建筑面积8200㎡，地下1层车库，地上6层共48户，含给排水、电气、暖通等配套工程。',
    icon: 'Building2',
    projectInfo: {
      area: '8200㎡',
      scale: '地下1层/地上6层，共48户',
      structure: '砖混结构',
      units: ['建设单位：阳光房地产开发有限公司', '施工单位：鑫城建设集团', '监理单位：方正工程监理公司', '设计单位：华远建筑设计院'],
    },
  },
  {
    id: 'case-road',
    name: '城东新区道路改造工程',
    type: 'road',
    description: '城市主干路改造，全长2.4km，含机动车道拓宽、非机动车道新建、雨污分流管道敷设及路灯照明工程。',
    icon: 'Route',
    projectInfo: {
      area: '全长2.4km',
      scale: '双向6车道，红线宽40m',
      structure: '沥青混凝土路面',
      units: ['建设单位：城东新区管委会', '施工单位：通途市政工程公司', '监理单位：正信工程监理公司', '设计单位：城市规划设计院'],
    },
  },
  {
    id: 'case-school',
    name: '育才实验小学装修改造工程',
    type: 'school',
    description: '教学楼室内装修改造，面积3600㎡，含教室、实验室、办公室翻新，电气线路改造，消防系统升级及空调安装。',
    icon: 'School',
    projectInfo: {
      area: '3600㎡',
      scale: '3层教学楼，12间教室+4间实验室',
      structure: '框架结构（装修改造）',
      units: ['建设单位：育才实验小学', '施工单位：精美装饰工程公司', '监理单位：慧眼工程监理公司', '设计单位：教育建筑设计院'],
    },
  },
];

export const documentCards: DocumentCard[] = [
  // === 多层住宅楼 ===
  // 基建文件卷
  { id: 'r-01', caseId: 'case-residential', name: '建设用地规划许可证', category: '基建文件', description: '规划部门核发的用地许可文件', correctVolume: 'volume-jj', correctOrder: 1, hint: '规划许可是前期基建文件，应归入基建文件卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第4.1节' },
  { id: 'r-02', caseId: 'case-residential', name: '建设工程规划许可证', category: '基建文件', description: '规划部门核发的工程规划许可', correctVolume: 'volume-jj', correctOrder: 2, hint: '规划许可证属于前期审批文件，归入基建文件卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第4.1节' },
  { id: 'r-03', caseId: 'case-residential', name: '施工许可证', category: '基建文件', description: '住建部门核发的施工许可', correctVolume: 'volume-jj', correctOrder: 3, hint: '施工许可证是开工前必备的基建文件', regulation: '《建筑工程施工许可管理办法》第4条' },
  { id: 'r-04', caseId: 'case-residential', name: '中标通知书', category: '基建文件', description: '招标投标活动的中标确认文件', correctVolume: 'volume-jj', correctOrder: 4, hint: '招投标文件属于基建文件范畴', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第4.2节' },
  { id: 'r-05', caseId: 'case-residential', name: '工程地质勘察报告', category: '基建文件', description: '地勘单位出具的地质勘察成果', correctVolume: 'volume-jj', correctOrder: 5, hint: '勘察报告属于前期技术文件，归入基建文件卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第4.1节' },
  // 质量控制资料卷
  { id: 'r-06', caseId: 'case-residential', name: '图纸会审记录', category: '质量控制', description: '设计交底与图纸会审纪要', correctVolume: 'volume-zl', correctOrder: 1, hint: '图纸会审是施工前质量控制的重要环节', regulation: '《建筑工程施工质量验收统一标准》GB 50300-2013' },
  { id: 'r-07', caseId: 'case-residential', name: '设计变更通知单', category: '质量控制', description: '设计单位签发的变更文件', correctVolume: 'volume-zl', correctOrder: 2, hint: '设计变更直接影响工程质量，应归入质量控制资料', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第5.1节' },
  { id: 'r-08', caseId: 'case-residential', name: '施工组织设计', category: '质量控制', description: '指导施工的综合性技术文件', correctVolume: 'volume-zl', correctOrder: 3, hint: '施工组织设计属于施工过程质量控制资料', regulation: '《建筑工程施工质量验收统一标准》GB 50300-2013' },
  { id: 'r-09', caseId: 'case-residential', name: '水泥出厂合格证', category: '质量控制', description: '水泥生产厂出具的质量证明', correctVolume: 'volume-zl', correctOrder: 4, hint: '材料合格证属于质量控制资料中的材料证明类', regulation: '《建筑工程施工质量验收统一标准》GB 50300-2013 附录G' },
  { id: 'r-10', caseId: 'case-residential', name: '钢材质量证明书', category: '质量控制', description: '钢材供应单位提供的质量文件', correctVolume: 'volume-zl', correctOrder: 5, hint: '钢筋等主要材料的质量证明必须归入质量控制资料卷', regulation: '《建筑工程施工质量验收统一标准》GB 50300-2013 附录G' },
  { id: 'r-11', caseId: 'case-residential', name: '混凝土试块抗压强度报告', category: '质量控制', description: '试验室出具的标准养护试块强度检测报告', correctVolume: 'volume-zl', correctOrder: 6, hint: '试块检测报告是质量控制的实体检验资料', regulation: '《混凝土强度检验评定标准》GB/T 50107-2010' },
  { id: 'r-12', caseId: 'case-residential', name: '钢筋隐蔽工程验收记录', category: '质量控制', description: '钢筋绑扎完成浇筑前的隐蔽验收', correctVolume: 'volume-zl', correctOrder: 7, hint: '隐蔽验收记录是关键的质量控制资料', regulation: '《建筑工程施工质量验收统一标准》GB 50300-2013' },
  { id: 'r-13', caseId: 'case-residential', name: '混凝土检验批质量验收记录', category: '质量控制', description: '混凝土施工检验批的验收记录', correctVolume: 'volume-zl', correctOrder: 8, hint: '检验批验收记录是施工过程质量控制的基础资料', regulation: '《混凝土结构工程施工质量验收规范》GB 50204-2015' },
  { id: 'r-14', caseId: 'case-residential', name: '砌体检验批质量验收记录', category: '质量控制', description: '砌体施工检验批的验收记录', correctVolume: 'volume-zl', correctOrder: 9, hint: '检验批验收记录属于质量控制资料', regulation: '《砌体结构工程施工质量验收规范》GB 50203-2011' },
  // 安全与功能检验资料卷
  { id: 'r-15', caseId: 'case-residential', name: '建筑物沉降观测记录', category: '安全功能', description: '施工及使用阶段的沉降监测数据', correctVolume: 'volume-aq', correctOrder: 1, hint: '沉降观测属于安全与功能检验资料', regulation: '《建筑变形测量规范》JGJ 8-2016' },
  { id: 'r-16', caseId: 'case-residential', name: '给排水管道通水试验记录', category: '安全功能', description: '管道系统通水试验结果记录', correctVolume: 'volume-aq', correctOrder: 2, hint: '管道功能试验属于安全与功能检验资料', regulation: '《建筑给水排水及采暖工程施工质量验收规范》GB 50242-2002' },
  { id: 'r-17', caseId: 'case-residential', name: '电气照明全负荷试运行记录', category: '安全功能', description: '电气系统满负荷试运行结果', correctVolume: 'volume-aq', correctOrder: 3, hint: '电气功能试验属于安全与功能检验资料', regulation: '《建筑电气工程施工质量验收规范》GB 50303-2015' },
  // 竣工图卷
  { id: 'r-18', caseId: 'case-residential', name: '建筑竣工图', category: '竣工图', description: '建筑施工完成后的实际尺寸图纸', correctVolume: 'volume-jgt', correctOrder: 1, hint: '竣工图应单独成卷，不能与其他资料混放', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第7章' },
  { id: 'r-19', caseId: 'case-residential', name: '结构竣工图', category: '竣工图', description: '结构工程实际施工情况图纸', correctVolume: 'volume-jgt', correctOrder: 2, hint: '竣工图应单独成卷，建筑、结构、机电各专业分开编制', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第7章' },
  { id: 'r-20', caseId: 'case-residential', name: '给排水竣工图', category: '竣工图', description: '给排水管道实际走向图纸', correctVolume: 'volume-jgt', correctOrder: 3, hint: '各专业竣工图统一归入竣工图卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第7章' },
  { id: 'r-21', caseId: 'case-residential', name: '电气竣工图', category: '竣工图', description: '电气线路实际敷设图纸', correctVolume: 'volume-jgt', correctOrder: 4, hint: '竣工图必须按实际施工情况修改，单独组卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第7章' },
  // 竣工验收文件卷
  { id: 'r-22', caseId: 'case-residential', name: '单位工程质量竣工验收记录', category: '竣工验收', description: '单位工程综合验收结论', correctVolume: 'volume-ys', correctOrder: 1, hint: '竣工验收记录属于竣工验收文件卷', regulation: '《建筑工程施工质量验收统一标准》GB 50300-2013 附录H' },
  { id: 'r-23', caseId: 'case-residential', name: '工程竣工验收报告', category: '竣工验收', description: '建设单位组织竣工验收的正式报告', correctVolume: 'volume-ys', correctOrder: 2, hint: '竣工验收报告是验收文件卷的核心文件', regulation: '《房屋建筑和市政基础设施工程竣工验收规定》第6条' },
  { id: 'r-24', caseId: 'case-residential', name: '竣工验收备案表', category: '竣工验收', description: '向住建部门备案的正式表格', correctVolume: 'volume-ys', correctOrder: 3, hint: '备案表是竣工验收的最终法定文件', regulation: '《房屋建筑和市政基础设施工程竣工验收备案管理办法》第5条' },

  // === 道路改造工程 ===
  // 基建文件卷
  { id: 'd-01', caseId: 'case-road', name: '建设用地批准书', category: '基建文件', description: '国土部门核发的用地批准文件', correctVolume: 'volume-jj', correctOrder: 1, hint: '用地批准文件属于基建文件卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第4.1节' },
  { id: 'd-02', caseId: 'case-road', name: '建设工程规划许可证', category: '基建文件', description: '规划部门核发的工程规划许可', correctVolume: 'volume-jj', correctOrder: 2, hint: '规划许可证属于前期审批文件', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第4.1节' },
  { id: 'd-03', caseId: 'case-road', name: '施工许可证', category: '基建文件', description: '住建部门核发的施工许可', correctVolume: 'volume-jj', correctOrder: 3, hint: '施工许可证属于基建文件卷', regulation: '《建筑工程施工许可管理办法》第4条' },
  { id: 'd-04', caseId: 'case-road', name: '中标通知书', category: '基建文件', description: '市政工程招标中标确认文件', correctVolume: 'volume-jj', correctOrder: 4, hint: '招投标文件归入基建文件卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第4.2节' },
  { id: 'd-05', caseId: 'case-road', name: '道路交通影响评估报告', category: '基建文件', description: '交管部门认可的交通影响评估', correctVolume: 'volume-jj', correctOrder: 5, hint: '专项评估报告属于前期基建文件', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第4.1节' },
  // 质量控制资料卷
  { id: 'd-06', caseId: 'case-road', name: '图纸会审记录', category: '质量控制', description: '道路工程施工图会审纪要', correctVolume: 'volume-zl', correctOrder: 1, hint: '图纸会审属于质量控制资料', regulation: '《城镇道路工程施工与质量验收规范》CJJ 1-2008' },
  { id: 'd-07', caseId: 'case-road', name: '设计变更通知单', category: '质量控制', description: '道路设计变更文件', correctVolume: 'volume-zl', correctOrder: 2, hint: '设计变更影响工程质量控制', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第5.1节' },
  { id: 'd-08', caseId: 'case-road', name: '施工组织设计（道路工程）', category: '质量控制', description: '道路施工方案与技术措施', correctVolume: 'volume-zl', correctOrder: 3, hint: '施工组织设计属于质量控制资料', regulation: '《城镇道路工程施工与质量验收规范》CJJ 1-2008' },
  { id: 'd-09', caseId: 'case-road', name: '沥青混合料合格证', category: '质量控制', description: '沥青拌合厂出具的质量证明', correctVolume: 'volume-zl', correctOrder: 4, hint: '主要材料合格证属于质量控制资料', regulation: '《城镇道路工程施工与质量验收规范》CJJ 1-2008 附录' },
  { id: 'd-10', caseId: 'case-road', name: '水泥出厂合格证', category: '质量控制', description: '水泥厂出具的质量证明文件', correctVolume: 'volume-zl', correctOrder: 5, hint: '材料合格证是质量控制的核心资料', regulation: '《城镇道路工程施工与质量验收规范》CJJ 1-2008 附录' },
  { id: 'd-11', caseId: 'case-road', name: '路基压实度检测报告', category: '质量控制', description: '路基压实度现场检测成果', correctVolume: 'volume-zl', correctOrder: 6, hint: '压实度检测是路基质量控制的关键指标', regulation: '《城镇道路工程施工与质量验收规范》CJJ 1-2008' },
  { id: 'd-12', caseId: 'case-road', name: '路面基层检验批验收记录', category: '质量控制', description: '基层施工检验批质量验收', correctVolume: 'volume-zl', correctOrder: 7, hint: '检验批验收记录属于质量控制资料', regulation: '《城镇道路工程施工与质量验收规范》CJJ 1-2008' },
  { id: 'd-13', caseId: 'case-road', name: '沥青面层检验批验收记录', category: '质量控制', description: '沥青面层施工检验批质量验收', correctVolume: 'volume-zl', correctOrder: 8, hint: '面层检验批验收属于质量控制资料', regulation: '《城镇道路工程施工与质量验收规范》CJJ 1-2008' },
  { id: 'd-14', caseId: 'case-road', name: '排水管道隐蔽工程验收记录', category: '质量控制', description: '雨污管道覆土前的隐蔽验收', correctVolume: 'volume-zl', correctOrder: 9, hint: '隐蔽工程验收记录属于质量控制资料', regulation: '《给水排水管道工程施工与验收规范》GB 50268-2008' },
  // 安全与功能检验资料卷
  { id: 'd-15', caseId: 'case-road', name: '道路弯沉测试报告', category: '安全功能', description: '路面弯沉值检测结果', correctVolume: 'volume-aq', correctOrder: 1, hint: '弯沉测试属于道路安全与功能检验', regulation: '《城镇道路工程施工与质量验收规范》CJJ 1-2008' },
  { id: 'd-16', caseId: 'case-road', name: '路面平整度检测记录', category: '安全功能', description: '路面平整度仪检测数据', correctVolume: 'volume-aq', correctOrder: 2, hint: '平整度检测属于道路功能检验资料', regulation: '《城镇道路工程施工与质量验收规范》CJJ 1-2008' },
  { id: 'd-17', caseId: 'case-road', name: '排水管道闭水试验记录', category: '安全功能', description: '污水管道闭水试验结果', correctVolume: 'volume-aq', correctOrder: 3, hint: '闭水试验属于功能检验资料', regulation: '《给水排水管道工程施工与验收规范》GB 50268-2008' },
  // 竣工图卷
  { id: 'd-18', caseId: 'case-road', name: '道路平面竣工图', category: '竣工图', description: '道路实际平面线位竣工图', correctVolume: 'volume-jgt', correctOrder: 1, hint: '竣工图应单独成卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第7章' },
  { id: 'd-19', caseId: 'case-road', name: '道路纵断面竣工图', category: '竣工图', description: '道路实际纵断线形竣工图', correctVolume: 'volume-jgt', correctOrder: 2, hint: '竣工图应单独成卷，按专业分类', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第7章' },
  { id: 'd-20', caseId: 'case-road', name: '排水管道竣工图', category: '竣工图', description: '雨污水管道实际走向图纸', correctVolume: 'volume-jgt', correctOrder: 3, hint: '各专业竣工图统一归入竣工图卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第7章' },
  // 竣工验收文件卷
  { id: 'd-21', caseId: 'case-road', name: '道路工程竣工验收报告', category: '竣工验收', description: '建设单位组织的竣工验收结论', correctVolume: 'volume-ys', correctOrder: 1, hint: '竣工验收报告属于验收文件卷', regulation: '《房屋建筑和市政基础设施工程竣工验收规定》第6条' },
  { id: 'd-22', caseId: 'case-road', name: '竣工验收备案表', category: '竣工验收', description: '向住建部门备案的正式文件', correctVolume: 'volume-ys', correctOrder: 2, hint: '备案表是竣工验收的法定文件', regulation: '《房屋建筑和市政基础设施工程竣工验收备案管理办法》第5条' },
  { id: 'd-23', caseId: 'case-road', name: '市政工程交接检查记录', category: '竣工验收', description: '市政设施管养交接文件', correctVolume: 'volume-ys', correctOrder: 3, hint: '交接记录是市政工程竣工验收的特有文件', regulation: '《城镇道路工程施工与质量验收规范》CJJ 1-2008' },

  // === 学校装修工程 ===
  // 基建文件卷
  { id: 's-01', caseId: 'case-school', name: '建设工程规划许可证', category: '基建文件', description: '装修工程规划许可文件', correctVolume: 'volume-jj', correctOrder: 1, hint: '规划许可证属于基建文件卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第4.1节' },
  { id: 's-02', caseId: 'case-school', name: '施工许可证', category: '基建文件', description: '装修工程施工许可', correctVolume: 'volume-jj', correctOrder: 2, hint: '施工许可证属于基建文件卷', regulation: '《建筑工程施工许可管理办法》第4条' },
  { id: 's-03', caseId: 'case-school', name: '中标通知书', category: '基建文件', description: '装饰装修工程中标确认文件', correctVolume: 'volume-jj', correctOrder: 3, hint: '招投标文件归入基建文件卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第4.2节' },
  { id: 's-04', caseId: 'case-school', name: '消防设计审核意见书', category: '基建文件', description: '消防部门对装修设计的审核意见', correctVolume: 'volume-jj', correctOrder: 4, hint: '消防审核属于前期审批基建文件，学校等公共场所尤为重要', regulation: '《建设工程消防设计审查验收管理暂行规定》第14条' },
  // 质量控制资料卷
  { id: 's-05', caseId: 'case-school', name: '图纸会审记录', category: '质量控制', description: '装修施工图会审纪要', correctVolume: 'volume-zl', correctOrder: 1, hint: '图纸会审属于质量控制资料', regulation: '《建筑装饰装修工程质量验收标准》GB 50210-2018' },
  { id: 's-06', caseId: 'case-school', name: '设计变更通知单', category: '质量控制', description: '装修设计变更文件', correctVolume: 'volume-zl', correctOrder: 2, hint: '设计变更属于质量控制资料', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第5.1节' },
  { id: 's-07', caseId: 'case-school', name: '施工组织设计（装饰装修）', category: '质量控制', description: '装修工程施工方案', correctVolume: 'volume-zl', correctOrder: 3, hint: '施工组织设计属于质量控制资料', regulation: '《建筑装饰装修工程质量验收标准》GB 50210-2018' },
  { id: 's-08', caseId: 'case-school', name: '内墙涂料合格证', category: '质量控制', description: '涂料厂出具的环保及质量证明', correctVolume: 'volume-zl', correctOrder: 4, hint: '装修材料合格证属于质量控制资料', regulation: '《建筑装饰装修工程质量验收标准》GB 50210-2018 附录' },
  { id: 's-09', caseId: 'case-school', name: '地砖质量证明书', category: '质量控制', description: '地砖生产厂出具的质量文件', correctVolume: 'volume-zl', correctOrder: 5, hint: '主要材料质量证明是质量控制的核心资料', regulation: '《建筑装饰装修工程质量验收标准》GB 50210-2018 附录' },
  { id: 's-10', caseId: 'case-school', name: '吊顶隐蔽工程验收记录', category: '质量控制', description: '吊顶内管线及龙骨隐蔽验收', correctVolume: 'volume-zl', correctOrder: 6, hint: '吊顶隐蔽验收属于质量控制资料', regulation: '《建筑装饰装修工程质量验收标准》GB 50210-2018' },
  { id: 's-11', caseId: 'case-school', name: '装饰装修检验批质量验收记录', category: '质量控制', description: '装修施工检验批验收', correctVolume: 'volume-zl', correctOrder: 7, hint: '检验批验收记录属于质量控制资料', regulation: '《建筑装饰装修工程质量验收标准》GB 50210-2018' },
  { id: 's-12', caseId: 'case-school', name: '门窗检验批质量验收记录', category: '质量控制', description: '门窗安装检验批验收', correctVolume: 'volume-zl', correctOrder: 8, hint: '门窗验收属于装饰装修质量控制资料', regulation: '《建筑装饰装修工程质量验收标准》GB 50210-2018' },
  // 安全与功能检验资料卷
  { id: 's-13', caseId: 'case-school', name: '室内环境质量检测报告', category: '安全功能', description: '甲醛、苯等有害物质浓度检测', correctVolume: 'volume-aq', correctOrder: 1, hint: '室内环境检测属于安全与功能检验资料，装修工程尤其重要', regulation: '《民用建筑工程室内环境污染控制规范》GB 50325-2020' },
  { id: 's-14', caseId: 'case-school', name: '电气线路绝缘电阻测试记录', category: '安全功能', description: '电气线路绝缘性能测试结果', correctVolume: 'volume-aq', correctOrder: 2, hint: '电气安全测试属于安全与功能检验', regulation: '《建筑电气工程施工质量验收规范》GB 50303-2015' },
  { id: 's-15', caseId: 'case-school', name: '消防设施检测报告', category: '安全功能', description: '消防系统功能检测结论', correctVolume: 'volume-aq', correctOrder: 3, hint: '消防检测属于安全与功能检验资料', regulation: '《建设工程消防设计审查验收管理暂行规定》第24条' },
  { id: 's-16', caseId: 'case-school', name: '空调系统试运行记录', category: '安全功能', description: '空调系统调试与试运行数据', correctVolume: 'volume-aq', correctOrder: 4, hint: '空调试运行属于安全与功能检验', regulation: '《通风与空调工程施工质量验收规范》GB 50243-2016' },
  // 竣工图卷
  { id: 's-17', caseId: 'case-school', name: '装饰装修竣工图', category: '竣工图', description: '装修完成后的实际施工图纸', correctVolume: 'volume-jgt', correctOrder: 1, hint: '竣工图应单独成卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第7章' },
  { id: 's-18', caseId: 'case-school', name: '电气竣工图', category: '竣工图', description: '电气线路实际敷设图纸', correctVolume: 'volume-jgt', correctOrder: 2, hint: '电气竣工图统一归入竣工图卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第7章' },
  { id: 's-19', caseId: 'case-school', name: '消防竣工图', category: '竣工图', description: '消防系统实际安装图纸', correctVolume: 'volume-jgt', correctOrder: 3, hint: '消防竣工图统一归入竣工图卷', regulation: '《建设工程文件归档规范》GB/T 50328-2014 第7章' },
  // 竣工验收文件卷
  { id: 's-20', caseId: 'case-school', name: '单位工程竣工验收报告', category: '竣工验收', description: '建设单位组织的竣工验收结论', correctVolume: 'volume-ys', correctOrder: 1, hint: '竣工验收报告属于验收文件卷', regulation: '《房屋建筑和市政基础设施工程竣工验收规定》第6条' },
  { id: 's-21', caseId: 'case-school', name: '竣工验收备案表', category: '竣工验收', description: '向住建部门备案的正式文件', correctVolume: 'volume-ys', correctOrder: 2, hint: '备案表属于竣工验收文件卷', regulation: '《房屋建筑和市政基础设施工程竣工验收备案管理办法》第5条' },
  { id: 's-22', caseId: 'case-school', name: '消防验收意见书', category: '竣工验收', description: '消防部门出具的验收合格意见', correctVolume: 'volume-ys', correctOrder: 3, hint: '消防验收意见属于竣工验收文件，学校属人员密集场所必须取得消防验收', regulation: '《建设工程消防设计审查验收管理暂行规定》第26条' },
];

export function getCardsByCase(caseId: string): DocumentCard[] {
  return documentCards.filter(c => c.caseId === caseId);
}

export function shuffleCards(cards: DocumentCard[]): DocumentCard[] {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
