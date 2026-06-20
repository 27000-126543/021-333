## 1. 架构设计

```mermaid
flowchart TD
    "A[浏览器前端 React SPA]" --> "B[状态管理 Zustand]"
    "B" --> "C[本地数据: 案例与卡片定义]"
    "B" --> "D[用户操作状态: 拖拽与排序]"
    "B" --> "E[评分引擎: 对比与计分]"
    "A" --> "F[拖拽交互 @dnd-kit]"
    "A" --> "G[路由 React Router]"
```

纯前端单页应用，无需后端服务。所有案例数据、评分逻辑均在前端完成。

## 2. 技术说明
- 前端：React@18 + TypeScript + Tailwind CSS@3 + Vite
- 初始化工具：vite-init
- 后端：无
- 数据库：无，使用本地 JSON 数据
- 拖拽库：@dnd-kit/core + @dnd-kit/sortable
- 状态管理：Zustand
- 路由：React Router DOM

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 模拟项目页 - 案例选择与工程信息展示 |
| /practice/:caseId | 组卷练习页 - 拖拽卡片组卷与排序 |
| /review/:caseId | 评分讲评页 - 评分报告与错误解析 |

## 4. API定义
不适用（纯前端项目）

## 5. 服务器架构图
不适用（纯前端项目）

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    "Case" ||--o{ "DocumentCard" : "contains"
    "Case" {
        string id
        string name
        string type
        string description
        object projectInfo
    }
    "DocumentCard" {
        string id
        string name
        string category
        string subcategory
        string description
        number correctVolume
        number correctOrder
        string hint
        string regulation
    }
    "Volume" {
        string id
        string name
        string description
        string color
    }
    "UserAnswer" {
        string cardId
        string placedVolume
        number placedOrder
    }
    "ScoreResult" {
        number totalScore
        number categoryScore
        number orderScore
        object errors
    }
```

### 6.2 数据定义语言

案例数据以 TypeScript 常量定义：

```typescript
interface Case {
  id: string;
  name: string;
  type: 'residential' | 'road' | 'school';
  description: string;
  projectInfo: {
    area: string;
    floors: string;
    structure: string;
    units: string[];
  };
}

interface DocumentCard {
  id: string;
  caseId: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  correctVolume: string;
  correctOrder: number;
  hint: string;
  regulation: string;
}

interface Volume {
  id: string;
  name: string;
  description: string;
  color: string;
}
```

5个案卷分类：
- 基建文件卷（volume-jj）：施工许可证、规划许可证、用地批准等
- 质量控制资料卷（volume-zl）：材料合格证、检验批验收记录、隐蔽工程验收等
- 安全与功能检验资料卷（volume-aq）：功能检测报告、安全鉴定等
- 竣工图卷（volume-jgt）：各专业竣工图
- 竣工验收文件卷（volume-ys）：竣工验收报告、备案表等
