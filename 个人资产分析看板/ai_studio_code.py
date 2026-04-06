# To run this code you need to install the following dependencies:
# pip install google-genai

import os
from google import genai
from google.genai import types


def generate():
    client = genai.Client(
        api_key=os.environ.get("GEMINI_API_KEY"),
    )

    model = "gemini-3-flash-preview"
    contents = [
        types.Content(
            role="user",
            parts=[
                types.Part.from_text(text="""
## 项目背景与目标
**项目名称**：个人资产与财务可视化看板 (Personal Finance Dashboard)
**项目目标**：开发一个响应式的 Web 端可视化看板，用于展示个人财务状况。数据来源于用户在 Apple Notes 中记录的非结构化文本（经由 AI 提取为结构化 JSON 数据后供前端使用）。
**核心受众**：个人使用（注重数据隐私、直观的可视化展现以及极简的 UI 设计）。

## 一、 整体技术栈与 UI 规范 (Tech Stack & UI Guidelines)
1. **框架**：Next.js (App Router), React, TypeScript.
2. **样式组件**：Tailwind CSS + shadcn/ui.
3. **图表库**：Recharts.
4. **UI 风格**：现代化、干净、高对比度（支持深色模式优先），使用卡片式布局（Cards）分隔不同的数据模块。
5. **布局结构**：
   * 顶部/侧边导航栏：切换“整体看板 (Overview)”、“现金 (Cash)”、“储蓄 (Savings)”、“投资 (Investments)”。
   * 主体内容区：基于选中的路由展示对应的看板内容。

## 二、 核心数据模型 (Data Schema - JSON)
前端需要基于以下 JSON 结构进行组件渲染（此结构是对原始文本的抽象）：
```json
{
  \"current_date\": \"2024-04-05\",
  \"total_asset\": 43964,
  \"asset_goals\": { \"cash\": 3500, \"savings\": 12000, \"investments\": 90000, \"total\": 105500 },
  \"monthly_stats\": [
    { \"account\": \"浦发银行\", \"category\": \"现金\", \"amount\": 3023, \"percentage\": 13.77 },
    { \"account\": \"兴业银行\", \"category\": \"储蓄\", \"amount\": 18923, \"percentage\": 86.22 },
    { \"account\": \"建设银行\", \"category\": \"房租\", \"amount\": 3966, \"percentage\": null },
    { \"account\": \"招商银行\", \"category\": \"工资\", \"amount\": 0, \"percentage\": 0 }
  ],
  \"historical_trend\": [
    { \"date\": \"03.06\", \"cash\": 2153, \"savings\": 5640, \"investments\": 21748, \"total\": 29541 },
    { \"date\": \"03.29\", \"cash\": 2040, \"savings\": 3006, \"investments\": 21748, \"total\": 26794 },
    { \"date\": \"04.05\", \"cash\": 3023, \"savings\": 18923, \"investments\": 21748, \"total\": 43964 }
  ],
  \"investment_details\": {
    \"a_shares\": [
      { \"broker\": \"华兴证券\", \"stock\": \"长江电力\", \"cost\": 5323, \"shares\": 200, \"market_value\": 5428, \"cash_balance\": 9779, \"total\": 15207 },
      { \"broker\": \"银河证券\", \"stock\": \"北方稀土\", \"cost\": 4876.1, \"shares\": 100, \"market_value\": 5430, \"cash_balance\": 1110, \"total\": 6541 }
    ],
    \"total_investment\": 21748
  }
}
```

## 三、 功能模块与视图需求 (Functional Requirements)

### 1. 整体看板 (Overview Dashboard)
**核心诉求**：宏观掌握资产总额、趋势及整体目标的达成度。
* **KPI 卡片组 (Top KPI Cards)**：
    * 当前总资产 (Total Asset) 及环比上次记录的涨跌幅。
    * 总目标达成率 (Progress bar: Total Asset / Target Total)。
* **资产走势图 (Asset Trend - 核心视觉)**：
    * 使用 `Recharts` 的 `AreaChart`（堆叠面积图）。
    * X轴为时间（如 3.6, 3.29, 4.5），Y轴为金额。
    * 三条面积图分别代表“现金”、“储蓄”、“投资”，叠加显示总资产走势。
* **当前资产分布 (Asset Allocation)**：
    * 使用 `Recharts` 的 `PieChart` 或 `DonutChart`。
    * 显示当前最新日期下，各板块（现金、储蓄、投资）的占比。

### 2. 现金与月度开销专题 (Cash & Monthly Expenses)
**核心诉求**：监控流动性资金及当月账户流水情况。
* **月度流水表格 (Data Table)**：
    * 使用 shadcn/ui 的 `Table` 组件。
    * 展示“账户/分类”、“用途标签”、“金额”、“占比”。
    * Highlight 特定支出（如房租、消费等）。
* **现金目标进度**：
    * 环形进度条显示：当前现金 (3,023) / 目标现金 (3,500) = 86.37%。

### 3. 储蓄专题 (Savings Dashboard)
**核心诉求**：聚焦无风险资产的积累情况。
* **储蓄明细卡片**：
    * 展示具体账户（如：兴业银行）的具体金额。
* **储蓄目标达成 (Goal Tracker)**：
    * 进度条组件：当前储蓄 (18,923) / 目标储蓄 (12,000) = 157.69%。
    * 由于可能超额完成 (>100%)，UI 需支持超额状态的颜色变化（如变为高亮绿色）。

### 4. 投资专题 (Investment Dashboard)
**核心诉求**：跟踪风险资产的表现、仓位结构及账户余额。
* **A股持仓明细 (Portfolio Table)**：
    * 表格列：券商、标的名称、持仓数、总成本、当前市值、盈亏 (市值 - 成本)、账户余额 (可用现金)。
    * 盈亏列需要颜色标识（红色代表亏损，绿色/红色代表盈利，根据本地化习惯设定）。
* **投资构成分析 (Investment Breakdown)**：
    * 柱状图 (`BarChart`) 对比各个券商账户的【股票市值】与【可用余额】的占比。
* **投资目标进度**：
    * 进度条组件：当前投资总额 / 投资目标额 (90,000)。

## 四、 开发步骤建议 (For Coding AI)
1.  **第一步**：先基于提供的 JSON mock 数据，搭建带有侧边栏的整体 Layout 框架。
2.  **第二步**：实现 1 个公用的 KPI Card 组件和 1 个 Progress 组件。
3.  **第三步**：依次实现 Overview 的堆叠面积图和饼图。
4.  **第四步**：分别完成三个专题页面的 Table 渲染和特定图表。
5.  请保证所有图表在窗口缩放时具备良好的响应式表现（Responsive Container）。"""),
            ],
        ),
        types.Content(
            role="model",
            parts=[
                types.Part.from_text(text="""**Defining the Framework**

I'm solidifying the tech stack for this personal finance dashboard. Next.js App Router will be the core, with TypeScript ensuring type safety. Tailwind CSS and shadcn/ui will handle the styling, and Recharts will visualize the data. It's a structured approach, pulling data from a JSON format originating in Apple Notes.


**Structuring the Data**

I've fleshed out the data structure, defining interfaces for all data points. I'm focusing on aligning the JSON format to ensure strong typing. The goal is to provide a solid foundation. Next, I am thinking of a layout, including views and components. I've broken down each part into defined steps, so I'll begin the development.


"""),
                types.Part.from_text(text="""这是一个非常清晰且结构化的项目需求。为了帮助你快速启动开发，我将为你提供一套基于 **Next.js 14 (App Router)**、**Tailwind CSS**、**shadcn/ui** 和 **Recharts** 的核心实现方案。

### 1. 项目结构与类型定义 (TypeScript)

首先，我们根据 JSON 定义数据模型，确保类型安全。

```typescript
// types/finance.ts
export interface AssetGoals {
  cash: number;
  savings: number;
  investments: number;
  total: number;
}

export interface MonthlyStat {
  account: string;
  category: string;
  amount: number;
  percentage: number | null;
}

export interface HistoricalTrend {
  date: string;
  cash: number;
  savings: number;
  investments: number;
  total: number;
}

export interface StockHolding {
  broker: string;
  stock: string;
  cost: number;
  shares: number;
  market_value: number;
  cash_balance: number;
  total: number;
}

export interface InvestmentDetails {
  a_shares: StockHolding[];
  total_investment: number;
}

export interface FinanceData {
  current_date: string;
  total_asset: number;
  asset_goals: AssetGoals;
  monthly_stats: MonthlyStat[];
  historical_trend: HistoricalTrend[];
  investment_details: InvestmentDetails;
}
```

### 2. 核心布局组件 (Layout)

使用 `shadcn/ui` 的侧边栏或顶部导航。这里推荐一个响应式侧边栏布局。

```tsx
// components/layout/Sidebar.tsx
import { LayoutDashboard, Wallet, PiggyBank, LineChart } from \"lucide-react\";
import { cn } from \"@/lib/utils\";

const menuItems = [
  { id: 'overview', label: '整体看板', icon: LayoutDashboard },
  { id: 'cash', label: '现金流', icon: Wallet },
  { id: 'savings', label: '储蓄计划', icon: PiggyBank },
  { id: 'investments', label: '投资组合', icon: LineChart },
];

export function Sidebar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (id: string) => void }) {
  return (
    <div className=\"w-64 border-r bg-card h-screen p-4 flex flex-col gap-4\">
      <div className=\"px-2 py-4 border-b\">
        <h1 className=\"text-xl font-bold tracking-tight\">Finance Dashboard</h1>
      </div>
      <nav className=\"flex flex-col gap-1\">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              \"flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors\",
              activeTab === item.id 
                ? \"bg-primary text-primary-foreground\" 
                : \"hover:bg-accent text-muted-foreground hover:text-foreground\"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
```

### 3. 公用 KPI 卡片与进度条

```tsx
// components/dashboard/KPICard.tsx
import { Card, CardContent, CardHeader, CardTitle } from \"@/components/ui/card\";
import { Progress } from \"@/components/ui/progress\";

interface KPICardProps {
  title: string;
  value: number;
  target?: number;
  trend?: number; // 涨跌百分比
}

export function KPICard({ title, value, target, trend }: KPICardProps) {
  const progress = target ? Math.min((value / target) * 100, 100) : null;
  const isOverTarget = target && value > target;

  return (
    <Card className=\"shadow-sm\">
      <CardHeader className=\"flex flex-row items-center justify-between pb-2\">
        <CardTitle className=\"text-sm font-medium text-muted-foreground\">{title}</CardTitle>
        {trend !== undefined && (
          <span className={cn(\"text-xs font-bold\", trend >= 0 ? \"text-emerald-500\" : \"text-rose-500\")}>
            {trend >= 0 ? \"+\" : \"\"}{trend}%
          </span>
        )}
      </CardHeader>
      <CardContent>
        <div className=\"text-2xl font-bold\">¥{value.toLocaleString()}</div>
        {target && (
          <div className=\"mt-4 space-y-1\">
            <div className=\"flex justify-between text-xs text-muted-foreground\">
              <span>进度: {((value / target) * 100).toFixed(1)}%</span>
              <span>目标: ¥{target.toLocaleString()}</span>
            </div>
            <Progress 
              value={progress} 
              className={cn(\"h-2\", isOverTarget ? \"bg-muted\" : \"\")} 
              indicatorClassName={cn(isOverTarget ? \"bg-emerald-500\" : \"bg-primary\")}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```

### 4. 整体看板视图 (Overview)

实现核心的堆叠面积图和资产分布。

```tsx
// components/dashboard/Overview.tsx
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { KPICard } from './KPICard';

const COLORS = ['#8884d8', '#82ca9d', '#ffc658'];

export function Overview({ data }: { data: FinanceData }) {
  // 计算环比（这里假设取最后两个记录）
  const lastTrend = data.historical_trend[data.historical_trend.length - 1];
  const prevTrend = data.historical_trend[data.historical_trend.length - 2];
  const trendPercent = (((lastTrend.total - prevTrend.total) / prevTrend.total) * 100).toFixed(2);

  const pieData = [
    { name: '现金', value: lastTrend.cash },
    { name: '储蓄', value: lastTrend.savings },
    { name: '投资', value: lastTrend.investments },
  ];

  return (
    <div className=\"space-y-6\">
      <div className=\"grid grid-cols-1 md:grid-cols-3 gap-4\">
        <KPICard title=\"当前总资产\" value={data.total_asset} trend={Number(trendPercent)} />
        <KPICard title=\"总目标达成\" value={data.total_asset} target={data.asset_goals.total} />
        <KPICard title=\"当月现金流\" value={data.monthly_stats[0].amount} />
      </div>

      <div className=\"grid grid-cols-1 lg:grid-cols-3 gap-4\">
        <Card className=\"lg:col-span-2\">
          <CardHeader><CardTitle className=\"text-sm\">资产趋势 (Trend)</CardTitle></CardHeader>
          <CardContent className=\"h-[300px]\">
            <ResponsiveContainer width=\"100%\" height=\"100%\">
              <AreaChart data={data.historical_trend}>
                <CartesianGrid strokeDasharray=\"3 3\" vertical={false} />
                <XAxis dataKey=\"date\" />
                <YAxis />
                <Tooltip />
                <Area type=\"monotone\" dataKey=\"cash\" stackId=\"1\" stroke=\"#8884d8\" fill=\"#8884d8\" fillOpacity={0.6} />
                <Area type=\"monotone\" dataKey=\"savings\" stackId=\"1\" stroke=\"#82ca9d\" fill=\"#82ca9d\" fillOpacity={0.6} />
                <Area type=\"monotone\" dataKey=\"investments\" stackId=\"1\" stroke=\"#ffc658\" fill=\"#ffc658\" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className=\"text-sm\">资产分布 (Allocation)</CardTitle></CardHeader>
          <CardContent className=\"h-[300px]\">
            <ResponsiveContainer width=\"100%\" height=\"100%\">
              <PieChart>
                <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey=\"value\">
                  {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

### 5. 投资专题 (Investments)

展示盈亏变动和 A 股持仓。

```tsx
// components/dashboard/Investments.tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from \"@/components/ui/table\";

export function Investments({ data }: { data: FinanceData }) {
  const { a_shares } = data.investment_details;

  return (
    <div className=\"space-y-6\">
      <KPICard title=\"投资总额\" value={data.investment_details.total_investment} target={data.asset_goals.investments} />
      
      <Card>
        <CardHeader><CardTitle>A 股持仓明细</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>券商</TableHead>
                <TableHead>标的</TableHead>
                <TableHead className=\"text-right\">成本</TableHead>
                <TableHead className=\"text-right\">市值</TableHead>
                <TableHead className=\"text-right\">盈亏</TableHead>
                <TableHead className=\"text-right\">现金余额</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {a_shares.map((stock, i) => {
                const profit = stock.market_value - stock.cost;
                return (
                  <TableRow key={i}>
                    <TableCell className=\"font-medium\">{stock.broker}</TableCell>
                    <TableCell>{stock.stock}</TableCell>
                    <TableCell className=\"text-right\">¥{stock.cost.toLocaleString()}</TableCell>
                    <TableCell className=\"text-right\">¥{stock.market_value.toLocaleString()}</TableCell>
                    <TableCell className={cn(\"text-right font-bold\", profit >= 0 ? \"text-emerald-500\" : \"text-rose-500\")}>
                      {profit >= 0 ? \"+\" : \"\"}{profit.toFixed(2)}
                    </TableCell>
                    <TableCell className=\"text-right text-muted-foreground\">¥{stock.cash_balance.toLocaleString()}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
```

### 6. 开发建议与后续步骤

1.  **数据隐私**：由于你强调数据隐私，建议数据仅存储在本地（如 `localStorage`）或你个人的私有 Supabase/Vercel KV 实例中。
2.  **Dark Mode**：通过 `next-themes` 实现高对比度的深色模式。在 `tailwind.config.js` 中确保启用了深色模式支持。
3.  ** shadcn 配置**：
    *   安装必要的组件：`npx shadcn-ui@latest add card progress table tabs`。
4.  **响应式优化**：
    *   在移动端将侧边栏改为底部导航栏或汉堡菜单（Sheet 组件）。
    *   `Recharts` 容器外层必须包裹一个固定高度的 `div` 且使用 `ResponsiveContainer`。
5.  **AI 提取对接**：
    *   如果你有现成的 AI 提取逻辑，可以写一个 Next.js API Route，接收 Apple Notes 文本，调用 LLM (如 GPT-4o-mini)，返回上述 JSON。

这个架构利用了 React 的组件化优势，能够清晰地将复杂的 JSON 数据拆解为可维护的视觉模块。"""),
            ],
        ),
        types.Content(
            role="user",
            parts=[
                types.Part.from_text(text="""给我看看效果
"""),
            ],
        ),
        types.Content(
            role="model",
            parts=[
                types.Part.from_text(text="""**Visualizing the Concept**

I'm focusing on how to communicate the visual impact of a personal finance dashboard. As a text-based AI, I can't deliver a live demo, but I'm exploring the best way to convey the user interface's essence through descriptions, outlines, and perhaps even code snippets that represent key components. I'm aiming for clarity and ease of understanding, given my limitations.


**Generating the Mockup**

I've decided to pursue Option C: generating a UI mockup using the Python interpreter, utilizing libraries like `matplotlib` or `PIL`. I intend to create a high-quality static image that directly represents the dashboard's visual layout, based on the provided JSON data. This approach allows for a direct visualization of the interface's key components and style, giving the user a clear idea of the intended final product.


"""),
                types.Part.from_text(text="""由于我是一个人工智能语言模型，无法直接为你生成一个可交互的实时网页链接，但我为你模拟了一个**高保真的视觉效果图**。

下面的图片是基于你提供的 JSON 数据和技术规范（Next.js + Tailwind + shadcn/ui + Recharts）模拟渲染出的**深色模式预览界面**。

"""),
            ],
        ),
        types.Content(
            role="user",
            parts=[
                types.Part.from_text(text="""INSERT_INPUT_HERE"""),
            ],
        ),
    ]
    tools = [
        types.Tool(code_execution=types.ToolCodeExecution),
    ]
    generate_content_config = types.GenerateContentConfig(
        thinking_config=types.ThinkingConfig(
            thinking_level="HIGH",
        ),
        tools=tools,
    )

    for chunk in client.models.generate_content_stream(
        model=model,
        contents=contents,
        config=generate_content_config,
    ):
        if (
            chunk.parts is None
        ):
            continue
        if chunk.parts[0].text:
            print(chunk.parts[0].text, end="")
        if chunk.parts[0].executable_code:
            print(chunk.parts[0].executable_code)
        if chunk.parts[0].code_execution_result:
            print(chunk.parts[0].code_execution_result)

if __name__ == "__main__":
    generate()


