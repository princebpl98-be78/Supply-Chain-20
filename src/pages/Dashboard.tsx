import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { 
  Package, 
  Activity, 
  AlertCircle, 
  Globe,
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { NetworkService } from '../services/mockApi';

const data = [
  { name: '00:00', shipments: 400 },
  { name: '04:00', shipments: 300 },
  { name: '08:00', shipments: 600 },
  { name: '12:00', shipments: 800 },
  { name: '16:00', shipments: 700 },
  { name: '20:00', shipments: 900 },
  { name: '23:59', shipments: 850 },
];

const StatCard = ({ title, value, icon: Icon, trend, colorClass, to }: any) => {
  const navigate = useNavigate();
  return (
    <div 
      className="saas-card saas-card-hover p-6 group cursor-pointer"
      onClick={() => navigate(to)}
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl bg-white/[0.03] border border-white/5 ${colorClass}`}>
          <Icon size={24} />
        </div>
        <div className="flex items-center space-x-1 text-[10px] font-bold px-2 py-1 rounded-full bg-success/10 text-success">
          <ArrowUpRight size={12} />
          <span>{trend}</span>
        </div>
      </div>
      <div>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
      </div>
      <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
        <span className="text-[10px] text-slate-500 font-medium italic">Confidence: 99.2%</span>
        <ChevronRight size={14} className="text-slate-600 group-hover:text-white transition-colors" />
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-10">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-full border border-primary/20">Enterprise Node 01</span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-slate-500 text-[10px] font-medium uppercase tracking-tighter hidden sm:inline">Last Sync: Just Now</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Network Overview</h1>
          <p className="text-slate-400 mt-2 max-w-xl text-sm">Intelligent supply chain orchestration with real-time blockchain verification.</p>
        </div>
        <div className="flex space-x-3 w-full md:w-auto">
          <button 
            className="btn-ghost text-xs flex-1 md:flex-none"
            onClick={() => NetworkService.exportData('Network Summary')}
          >
            Export Analysis
          </button>
          <button 
            className="btn-primary text-xs shadow-primary/20 flex-1 md:flex-none"
            onClick={() => navigate('/dashboard/blockchain')}
          >
            <ShieldCheck size={16} />
            Smart Audit
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard title="Throughput" value="12,842" icon={Package} trend="12.5%" colorClass="text-primary" to="/dashboard/analytics" />
        <StatCard title="Efficiency" value="94.2%" icon={Activity} trend="2.1%" colorClass="text-secondary" to="/dashboard/analytics" />
        <StatCard title="Risk Alerts" value="03" icon={AlertCircle} trend="-50%" colorClass="text-accent" to="/dashboard/shipments" />
        <StatCard title="Node Mesh" value="256" icon={Globe} trend="+4" colorClass="text-emerald-400" to="/dashboard/blockchain" />
      </div>

      {/* Analytics & Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div 
          className="lg:col-span-2 saas-card p-6 sm:p-8 overflow-hidden cursor-pointer group hover:border-primary/20 transition-all"
          onClick={() => navigate('/dashboard/analytics')}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold flex items-center text-white group-hover:text-primary transition-colors">
                <TrendingUp size={20} className="mr-2" />
                Network Velocity
              </h3>
              <p className="text-xs text-slate-500">Predicted vs Actual throughput metrics</p>
            </div>
            <div className="flex p-1 bg-white/5 rounded-lg">
              <button className="px-3 py-1 bg-white/10 rounded-md text-[10px] font-bold text-white shadow-sm">24H</button>
              <button className="px-3 py-1 text-[10px] font-bold text-slate-500 hover:text-white transition-colors">7D</button>
            </div>
          </div>
          
          <div className="h-[250px] sm:h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="primaryGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#141820', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="shipments" 
                  stroke="var(--color-primary)" 
                  fillOpacity={1} 
                  fill="url(#primaryGradient)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="saas-card p-6 sm:p-8 flex flex-col h-full">
          <h3 className="text-lg font-bold mb-6 flex items-center text-white">
            <ShieldCheck size={20} className="mr-2 text-secondary" />
            Node Verification
          </h3>
          <div className="space-y-6 flex-1">
            {[
              { label: 'London_HUB', status: 'Verified', time: '2s ago' },
              { label: 'Singapore_PORT', status: 'Processing', time: '14s ago' },
              { label: 'NYC_SECURE_NODE', status: 'Verified', time: '26s ago' },
              { label: 'Tokyo_CENTRAL', status: 'Verified', time: '41s ago' },
            ].map((node, i) => (
              <div 
                key={i} 
                className="flex items-center justify-between group cursor-pointer p-2 rounded-xl hover:bg-white/5 transition-colors"
                onClick={() => navigate('/dashboard/blockchain')}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${node.status === 'Verified' ? 'bg-success' : 'bg-warning animate-pulse'}`} />
                  <div>
                    <p className="text-xs font-bold text-white group-hover:text-primary transition-colors">{node.label}</p>
                    <p className="text-[10px] text-slate-500 font-mono italic">0x{Math.random().toString(16).slice(2, 10)}</p>
                  </div>
                </div>
                <span className="text-[10px] font-medium text-slate-600">{node.time}</span>
              </div>
            ))}
          </div>
          <button 
            className="btn-ghost w-full mt-6 text-xs"
            onClick={() => navigate('/dashboard/blockchain')}
          >
            Audit Ledger
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
