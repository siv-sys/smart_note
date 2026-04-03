import React from 'react';
import { 
  TrendingUp, 
  Award, 
  Clock, 
  Layers, 
  ChevronRight, 
  Download, 
  Filter,
  Calendar
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area
} from 'recharts';

export default function Analytics() {
  const acquisitionData = [
    { name: 'Mon', words: 12 },
    { name: 'Tue', words: 18 },
    { name: 'Wed', words: 15 },
    { name: 'Thu', words: 24 },
    { name: 'Fri', words: 20 },
    { name: 'Sat', words: 32 },
    { name: 'Sun', words: 28 },
  ];

  const categoryData = [
    { name: 'Rhetoric', value: 400 },
    { name: 'Philosophy', value: 300 },
    { name: 'Literature', value: 300 },
    { name: 'General', value: 200 },
  ];

  const masteryData = [
    { name: 'New', count: 120 },
    { name: 'Learning', count: 450 },
    { name: 'Mastered', count: 714 },
  ];

  const COLORS = ['#0053db', '#506076', '#5d5c78', '#a9b4b9'];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-10 space-y-10"
    >
      <section className="flex justify-between items-start">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold tracking-tight text-on-surface">Archive Insights</h2>
          <p className="text-on-surface-variant text-lg max-w-2xl leading-relaxed">
            Quantifying your linguistic journey. Monitor acquisition velocity, 
            mastery distribution, and thematic concentration across your curated archive.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-highest text-on-surface font-bold text-sm editorial-shadow hover:bg-surface-container transition-colors">
            <Calendar size={18} />
            Last 30 Days
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white font-bold text-sm editorial-shadow hover:bg-primary-dim transition-colors">
            <Download size={18} />
            Export Report
          </button>
        </div>
      </section>

      <div className="grid grid-cols-4 gap-6">
        {[
          { label: 'Total Lexemes', value: '1,284', icon: Layers, trend: '+4.2%' },
          { label: 'Mastery Rate', value: '55.6%', icon: Award, trend: '+2.1%' },
          { label: 'Study Velocity', value: '18.4', icon: TrendingUp, sub: 'words/day' },
          { label: 'Retention Time', value: '142h', icon: Clock, sub: 'total focus' },
        ].map((stat, i) => (
          <div key={i} className="bg-surface-container-low p-6 rounded-xl editorial-shadow border border-outline-variant/5">
            <div className="flex justify-between items-start mb-4">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{stat.label}</p>
              <stat.icon size={16} className="text-primary" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-on-surface">{stat.value}</span>
              {stat.trend && <span className="text-xs font-bold text-blue-600">{stat.trend}</span>}
              {stat.sub && <span className="text-[10px] font-medium text-on-surface-variant">{stat.sub}</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-8 rounded-xl editorial-shadow border border-outline-variant/10">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-xl font-bold tracking-tight">Acquisition Velocity</h4>
            <div className="flex gap-2">
              <button className="p-1.5 hover:bg-surface-container rounded-md text-on-surface-variant"><Filter size={16} /></button>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={acquisitionData}>
                <defs>
                  <linearGradient id="colorWords" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0053db" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0053db" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8eff3" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#566166', fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#566166', fontWeight: 600 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 12px 32px -4px rgba(42, 52, 57, 0.08)' 
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="words" 
                  stroke="#0053db" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorWords)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest p-8 rounded-xl editorial-shadow border border-outline-variant/10">
          <h4 className="text-xl font-bold tracking-tight mb-8">Thematic Concentration</h4>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {categoryData.map((item, i) => (
              <div key={i} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-xs font-medium text-on-surface">{item.name}</span>
                </div>
                <span className="text-xs font-bold text-on-surface-variant">{(item.value / 12).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest p-8 rounded-xl editorial-shadow border border-outline-variant/10">
          <h4 className="text-xl font-bold tracking-tight mb-8">Mastery Distribution</h4>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={masteryData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fontSize: 10, fill: '#566166', fontWeight: 600 }}
                />
                <Tooltip />
                <Bar dataKey="count" fill="#0053db" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-8 rounded-xl editorial-shadow border border-outline-variant/10">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-xl font-bold tracking-tight">Recent Milestones</h4>
            <button className="text-xs font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all">
              View History <ChevronRight size={14} />
            </button>
          </div>
          <div className="space-y-4">
            {[
              { title: 'Philology Mastery', desc: 'Reached 90% mastery in Linguistic Etymology', date: '2h ago', icon: Award },
              { title: 'Archive Expansion', desc: 'Added 100th word to Renaissance Literature', date: 'Yesterday', icon: Layers },
              { title: 'Consistent Study', desc: 'Maintained a 7-day acquisition streak', date: '3 days ago', icon: TrendingUp },
            ].map((milestone, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface-container-low transition-colors group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <milestone.icon size={20} />
                </div>
                <div className="flex-1">
                  <h5 className="text-sm font-bold text-on-surface">{milestone.title}</h5>
                  <p className="text-xs text-on-surface-variant font-medium">{milestone.desc}</p>
                </div>
                <span className="text-[10px] font-bold text-on-surface-variant/50 uppercase">{milestone.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
