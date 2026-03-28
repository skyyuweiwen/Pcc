import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Bell, 
  User, 
  LogOut, 
  ChevronDown, 
  LayoutDashboard, 
  Settings, 
  FileText, 
  CreditCard, 
  Users, 
  Layers, 
  Database, 
  Gift,
  Download,
  RotateCcw,
  FileDown,
  Calendar as CalendarIcon,
  Home,
  ChevronRight,
  X,
  TrendingUp,
  Target,
  AlertCircle,
  BarChart3,
  MapPin,
  PieChart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Cell
} from 'recharts';

// --- Types ---
interface Channel {
  id: string;
  name: string;
}

interface IndustryData {
  name: string;
  branchValue: number;
  nationalAvg: number;
  isHighValue: boolean;
  marketingPotential: 'high' | 'medium' | 'low';
}

// --- Mock Data ---
const CHANNELS: Channel[] = [
  { id: 'wx', name: '微信生活缴费' },
  { id: 'alipay', name: '支付宝生活缴费' },
  { id: 'mobile', name: '新手机银行' },
  { id: 'postal', name: '邮政电商平台' },
  { id: 'credit', name: '信用卡APP' },
  { id: 'corp', name: '企业网银' },
  { id: 'h5', name: 'H5渠道' },
  { id: 'third', name: '三方支付对公' },
  { id: 'pay', name: '支付缴费' },
  { id: 'agri', name: '助农通' },
  { id: 'unified_collect', name: '统一收单' },
  { id: 'other', name: '其他渠道' },
  { id: 'unified_counter', name: '统一柜面' },
  { id: 'batch', name: '批量代扣' },
];

const NAV_ITEMS = [
  { name: '首页', icon: Home },
  { name: '子菜单2', icon: Layers },
  { name: '公共管理', icon: Users },
  { name: '业务管理', icon: CreditCard },
  { name: '项目配置', icon: Settings },
  { name: '渠道配置', icon: Database },
  { name: '集中处理', icon: LayoutDashboard },
  { name: '报表管理', icon: FileText, active: true },
  { name: '通用参数维护', icon: Settings },
  { name: '优惠活动', icon: Gift },
];

const INDUSTRY_ANALYSIS: IndustryData[] = [
  { name: '公共事业缴费', branchValue: 450, nationalAvg: 520, isHighValue: true, marketingPotential: 'medium' },
  { name: '教育医疗', branchValue: 120, nationalAvg: 380, isHighValue: true, marketingPotential: 'high' },
  { name: '交通出行', branchValue: 280, nationalAvg: 260, isHighValue: false, marketingPotential: 'low' },
  { name: '政务服务', branchValue: 90, nationalAvg: 210, isHighValue: true, marketingPotential: 'high' },
  { name: '房产物业', branchValue: 310, nationalAvg: 290, isHighValue: false, marketingPotential: 'low' },
  { name: '电商零售', branchValue: 620, nationalAvg: 580, isHighValue: true, marketingPotential: 'low' },
];

// --- Components ---

const Header = () => (
  <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 sticky top-0 z-50 shadow-sm">
    <div className="flex items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center">
          <CreditCard className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-lg text-gray-800 tracking-tight">PSBC 业务管理系统</span>
      </div>
      
      <nav className="hidden lg:flex items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.name}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              item.active 
                ? 'text-green-700 bg-green-50' 
                : 'text-gray-600 hover:text-green-600 hover:bg-gray-50'
            }`}
          >
            {item.name}
            {item.name === '报表管理' && <ChevronDown className="w-3 h-3" />}
          </button>
        ))}
      </nav>
    </div>

    <div className="flex items-center gap-4">
      <div className="relative hidden md:block">
        <input 
          type="text" 
          placeholder="请输入搜索内容" 
          className="pl-8 pr-4 py-1.5 bg-gray-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-green-500 transition-all"
        />
        <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
      </div>
      <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
      </button>
      <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-xs">
          代
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-700">代沛鑫</span>
          <span className="text-[10px] text-gray-400">总行柜员</span>
        </div>
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </div>
      <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-600 transition-colors">
        <LogOut className="w-4 h-4" />
        <span>退出</span>
      </button>
    </div>
  </header>
);

const Footer = () => (
  <footer className="h-10 bg-gray-50 border-t border-gray-200 flex items-center justify-between px-6 text-[11px] text-gray-500 fixed bottom-0 w-full z-40">
    <div className="flex items-center gap-4">
      <span>柜员: 代沛鑫 20210704300</span>
      <span className="w-px h-3 bg-gray-300"></span>
      <span>机构: 11005293-中国邮政储蓄银行股份有限公司总行</span>
    </div>
    <div className="flex items-center gap-4">
      <span>系统版本: v2.4.1</span>
      <span>当前环境: 生产环境</span>
    </div>
  </footer>
);

const Breadcrumbs = () => (
  <div className="flex items-center gap-2 text-xs text-gray-500 py-3 px-6 bg-white border-b border-gray-100">
    <Home className="w-3 h-3" />
    <span>首页</span>
    <ChevronRight className="w-3 h-3" />
    <span className="text-green-700 font-medium">交易量报表</span>
    <X className="w-3 h-3 ml-1 cursor-pointer hover:text-red-500" />
  </div>
);

const AnalysisSidebar = () => {
  const highPotentialIndustries = useMemo(() => 
    INDUSTRY_ANALYSIS.filter(i => i.marketingPotential === 'high'), 
  []);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      {/* Comparison Chart Box */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-green-600" />
            <h3 className="text-sm font-bold text-gray-800">分行 vs 全国交易量对比</h3>
          </div>
          <span className="text-[10px] text-gray-400">单位: 万笔</span>
        </div>
        <div className="p-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={INDUSTRY_ANALYSIS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ fontSize: '12px', borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                cursor={{ fill: '#f9fafb' }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
              <Bar name="本分行" dataKey="branchValue" fill="#15803d" radius={[4, 4, 0, 0]} barSize={12} />
              <Bar name="全国平均" dataKey="nationalAvg" fill="#d1d5db" radius={[4, 4, 0, 0]} barSize={12} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Regional Industry Pioneering Analysis */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-green-600" />
          <h3 className="text-sm font-bold text-gray-800">区域行业拓荒分析</h3>
        </div>
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-green-50 p-3 rounded-lg border border-green-100">
              <div className="text-[10px] text-green-600 font-medium uppercase tracking-wider mb-1">高价值行业数</div>
              <div className="text-xl font-bold text-green-800">4 <span className="text-xs font-normal text-green-600">个</span></div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
              <div className="text-[10px] text-blue-600 font-medium uppercase tracking-wider mb-1">平均交易份额</div>
              <div className="text-xl font-bold text-blue-800">12.5 <span className="text-xs font-normal text-blue-600">%</span></div>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-gray-700 mb-3 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-orange-500" />
              待拓荒高价值行业
            </div>
            <div className="space-y-2">
              {highPotentialIndustries.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-md border border-gray-100 hover:border-green-200 transition-colors group">
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-gray-800">{item.name}</span>
                    <span className="text-[10px] text-gray-400">低于全国平均: {item.nationalAvg - item.branchValue} 万笔</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-100">高潜力</span>
                    <span className="text-[9px] text-gray-400 mt-1 group-hover:text-green-600 transition-colors">点击查看详情</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-amber-50 rounded-lg border border-amber-100">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-amber-800 mb-1">智能营销提示</div>
                <p className="text-[11px] text-amber-700 leading-relaxed">
                  检测到 <span className="font-bold">教育医疗</span> 与 <span className="font-bold">政务服务</span> 行业在当前区域交易份额显著低于全国平均水平。建议分行针对性加强该区域支行的行业拓荒，重点推广收费项目。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Market Share Heatmap Placeholder */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-green-600" />
          <h3 className="text-sm font-bold text-gray-800">区域交易份额分布</h3>
        </div>
        <div className="p-8 flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 bg-gray-50 rounded-full border-4 border-dashed border-gray-200 flex items-center justify-center mb-3">
            <PieChart className="w-8 h-8 text-gray-300" />
          </div>
          <p className="text-xs text-gray-400">正在生成区域热力分布图...</p>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    reportType: '本期',
    statType: '按明细汇总',
    itemName: '',
    itemCode: '',
    feeType: '',
    marketingAttr: '',
    startDate: '',
    endDate: ''
  });

  const toggleChannel = (id: string) => {
    setSelectedChannels(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-10">
      <Header />
      <Breadcrumbs />

      <main className="p-6 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Export Form */}
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-50">
                  <FileDown className="w-5 h-5 text-green-600" />
                  <h2 className="text-base font-bold text-gray-800">报表导出配置</h2>
                </div>

                <div className="space-y-6">
                  {/* Form Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                    
                    {/* 报表类型 */}
                    <div className="flex items-center">
                      <label className="w-28 text-sm text-gray-600 flex items-center shrink-0">
                        <span className="text-red-500 mr-1">*</span>报表类型:
                      </label>
                      <select 
                        name="reportType"
                        value={formData.reportType}
                        onChange={handleInputChange}
                        className="flex-1 h-9 px-3 bg-gray-50 border border-gray-200 rounded text-sm focus:ring-1 focus:ring-green-500 outline-none transition-all"
                      >
                        <option>本期</option>
                        <option>往期</option>
                      </select>
                    </div>

                    {/* 统计类型 */}
                    <div className="flex items-center">
                      <label className="w-28 text-sm text-gray-600 flex items-center shrink-0">
                        <span className="text-red-500 mr-1">*</span>统计类型:
                      </label>
                      <select 
                        name="statType"
                        value={formData.statType}
                        onChange={handleInputChange}
                        className="flex-1 h-9 px-3 bg-gray-50 border border-gray-200 rounded text-sm focus:ring-1 focus:ring-green-500 outline-none transition-all"
                      >
                        <option>按明细汇总</option>
                        <option>按渠道汇总</option>
                        <option>按项目汇总</option>
                      </select>
                    </div>

                    {/* 渠道类型 - Full Width */}
                    <div className="col-span-1 md:col-span-2 flex items-start">
                      <label className="w-28 text-sm text-gray-600 pt-1.5 flex items-center shrink-0">
                        <span className="text-red-500 mr-1">*</span>渠道类型:
                      </label>
                      <div className="flex-1 flex flex-wrap gap-2">
                        {CHANNELS.map((channel) => (
                          <button
                            key={channel.id}
                            onClick={() => toggleChannel(channel.id)}
                            className={`px-3 py-1 text-[11px] rounded border transition-all flex items-center gap-1.5 ${
                              selectedChannels.includes(channel.id)
                                ? 'bg-green-50 border-green-500 text-green-700 shadow-sm'
                                : 'bg-white border-gray-200 text-gray-500 hover:border-green-300'
                            }`}
                          >
                            <div className={`w-2.5 h-2.5 rounded-full border flex items-center justify-center ${
                              selectedChannels.includes(channel.id) ? 'bg-green-500 border-green-500' : 'border-gray-300'
                            }`}>
                              {selectedChannels.includes(channel.id) && <div className="w-1 h-1 bg-white rounded-full" />}
                            </div>
                            {channel.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 缴费项目名称 */}
                    <div className="flex items-center">
                      <label className="w-28 text-sm text-gray-600 shrink-0">缴费项目名称:</label>
                      <div className="flex-1 relative">
                        <input 
                          type="text"
                          name="itemName"
                          placeholder="请选择"
                          value={formData.itemName}
                          onChange={handleInputChange}
                          className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded text-sm focus:ring-1 focus:ring-green-500 outline-none transition-all"
                        />
                        <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    {/* 缴费项目编号 */}
                    <div className="flex items-center">
                      <label className="w-28 text-sm text-gray-600 shrink-0">缴费项目编号:</label>
                      <div className="flex-1 relative">
                        <input 
                          type="text"
                          name="itemCode"
                          placeholder="请选择"
                          value={formData.itemCode}
                          onChange={handleInputChange}
                          className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded text-sm focus:ring-1 focus:ring-green-500 outline-none transition-all"
                        />
                        <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    {/* 收费类型 */}
                    <div className="flex items-center">
                      <label className="w-28 text-sm text-gray-600 shrink-0">收费类型:</label>
                      <select 
                        name="feeType"
                        value={formData.feeType}
                        onChange={handleInputChange}
                        className="flex-1 h-9 px-3 bg-gray-50 border border-gray-200 rounded text-sm focus:ring-1 focus:ring-green-500 outline-none transition-all"
                      >
                        <option value="">请选择</option>
                        <option>全额收费</option>
                        <option>部分收费</option>
                      </select>
                    </div>

                    {/* 营销属性 */}
                    <div className="flex items-center">
                      <label className="w-28 text-sm text-gray-600 shrink-0">营销属性:</label>
                      <select 
                        name="marketingAttr"
                        value={formData.marketingAttr}
                        onChange={handleInputChange}
                        className="flex-1 h-9 px-3 bg-gray-50 border border-gray-200 rounded text-sm focus:ring-1 focus:ring-green-500 outline-none transition-all"
                      >
                        <option value="">请选择</option>
                        <option>普通营销</option>
                        <option>重点营销</option>
                      </select>
                    </div>

                    {/* 开始日期 */}
                    <div className="flex items-center">
                      <label className="w-28 text-sm text-gray-600 flex items-center shrink-0">
                        <span className="text-red-500 mr-1">*</span>开始日期:
                      </label>
                      <div className="flex-1 relative">
                        <input 
                          type="date"
                          name="startDate"
                          value={formData.startDate}
                          onChange={handleInputChange}
                          className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded text-sm focus:ring-1 focus:ring-green-500 outline-none transition-all appearance-none"
                        />
                        <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    {/* 结束日期 */}
                    <div className="flex items-center">
                      <label className="w-28 text-sm text-gray-600 flex items-center shrink-0">
                        <span className="text-red-500 mr-1">*</span>结束日期:
                      </label>
                      <div className="flex-1 relative">
                        <input 
                          type="date"
                          name="endDate"
                          value={formData.endDate}
                          onChange={handleInputChange}
                          className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded text-sm focus:ring-1 focus:ring-green-500 outline-none transition-all appearance-none"
                        />
                        <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                  </div>

                  {/* Tip */}
                  <div className="flex justify-center pt-4">
                    <div className="text-[11px] text-gray-500 bg-orange-50 px-4 py-2 rounded-full border border-orange-100 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse"></span>
                      温馨提示: 若导出2024年及之前数据, 请使用 <span className="font-bold text-orange-600">"本期"</span> 报表类型进行导出
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-center gap-4 pt-6">
                    <button className="bg-green-700 hover:bg-green-800 text-white px-8 py-2 rounded text-sm font-medium flex items-center gap-2 transition-all shadow-md hover:shadow-lg active:scale-95">
                      <Download className="w-4 h-4" />
                      导出
                    </button>
                    <button 
                      onClick={() => {
                        setFormData({
                          reportType: '本期',
                          statType: '按明细汇总',
                          itemName: '',
                          itemCode: '',
                          feeType: '',
                          marketingAttr: '',
                          startDate: '',
                          endDate: ''
                        });
                        setSelectedChannels([]);
                      }}
                      className="bg-white hover:bg-gray-50 text-gray-600 border border-gray-300 px-8 py-2 rounded text-sm font-medium flex items-center gap-2 transition-all active:scale-95"
                    >
                      <RotateCcw className="w-4 h-4" />
                      重置
                    </button>
                    <button className="bg-white hover:bg-gray-50 text-gray-600 border border-gray-300 px-8 py-2 rounded text-sm font-medium flex items-center gap-2 transition-all active:scale-95">
                      <FileDown className="w-4 h-4" />
                      提取文件
                    </button>
                  </div>

                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Analysis Sidebar */}
          <div className="lg:col-span-5 xl:col-span-4">
            <AnalysisSidebar />
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
