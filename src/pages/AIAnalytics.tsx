import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ComposedChart,
  Line,
  Scatter
} from 'recharts';
import { 
  Activity, 
  RefreshCw,
  ShieldCheck
} from 'lucide-react';

const forecastData = [
  { name: 'Mon', actual: 4000, predicted: 4200, anomaly: null },
  { name: 'Tue', actual: 3000, predicted: 3100, anomaly: null },
  { name: 'Wed', actual: 2000, predicted: 2400, anomaly: 2200 },
  { name: 'Thu', actual: 2780, predicted: 2800, anomaly: null },
  { name: 'Fri', actual: 1890, predicted: 2100, anomaly: null },
  { name: 'Sat', actual: 2390, predicted: 2500, anomaly: null },
  { name: 'Sun', actual: 3490, predicted: 3600, anomaly: null },
];

const riskData = [
  { subject: 'Logistics', A: 120, B: 110 },
  { subject: 'Security', A: 98, B: 130 },
  { subject: 'Political', A: 86, B: 130 },
  { subject: 'Environment', A: 99, B: 100 },
  { subject: 'Technical', A: 85, B: 90 },
  { subject: 'Financial', A: 65, B: 85 },
];

import { NetworkService } from '../services/mockApi';

const AIAnalytics: React.FC = () => {
  const [logs, setLogs] = useState([
    { id: 1, time: '10:42:01', type: 'INFO', msg: 'Neural weights recalibrated for Node_London.' },
    { id: 2, time: '10:42:05', type: 'WARN', msg: 'Potential latent delay detected in Suez corridor.' },
    { id: 3, time: '10:42:12', type: 'DECS', msg: 'Autonomous re-route initiated for Shipment SH-201.' },
  ]);
  const [activeRange, setActiveRange] = useState('24H');

  // 1. LIVE LOG STREAMING
  useEffect(() => {
    const messages = [
      { type: 'SCAN', msg: 'Scanning satellite telemetry for North Atlantic...' },
      { type: 'INFO', msg: 'Block #18242105 verified by Node_Tokyo.' },
      { type: 'WARN', msg: 'Minor temp fluctuation in SH-2901: +0.2°C.' },
      { type: 'INFO', msg: 'Neural Engine core temp: 42°C (Optimal).' },
      { type: 'DECS', msg: 'Optimization authorized: 4% fuel saving projected.' }
    ];

    const interval = setInterval(() => {
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      const newLog = {
        id: Date.now(),
        time: new Date().toLocaleTimeString([], { hour12: false }),
        ...randomMsg
      };
      setLogs(prev => [newLog, ...prev.slice(0, 8)]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2 py-0.5 bg-secondary/10 text-secondary text-[10px] font-bold rounded-full border border-secondary/20">Neural Engine v4.2</span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-slate-500 text-[10px] font-medium uppercase tracking-tighter hidden sm:inline">Status: Learning</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center">
            Neural Command Center
          </h1>
          <p className="text-slate-400 mt-2 max-w-xl text-sm">Autonomous supply chain intelligence and predictive risk mitigation.</p>
        </div>
        <div className="flex space-x-3 w-full md:w-auto">
          <button 
            className="btn-ghost text-xs flex-1 md:flex-none"
            onClick={() => NetworkService.exportData('AI Model Config')}
          >
            Configure Model
          </button>
          <button 
            className="btn-primary !from-secondary !to-secondary/80 text-xs shadow-secondary/20 flex-1 md:flex-none"
            onClick={() => NetworkService.syncNetwork()}
          >
            <RefreshCw size={16} />
            Sync Weights
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Forecast */}
        <div className="lg:col-span-2 saas-card p-6 sm:p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-white">Throughput Forecasting</h3>
              <p className="text-xs text-slate-500">Neural network predictions vs real-world ingestion</p>
            </div>
            <div className="flex p-1 bg-white/5 rounded-lg">
              {['24H', '7D', '30D'].map(range => (
                <button 
                  key={range}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${
                    activeRange === range ? 'bg-white/10 text-white shadow-sm' : 'text-slate-500 hover:text-white'
                  }`}
                  onClick={() => setActiveRange(range)}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[250px] sm:h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={forecastData}>
                <defs>
                  <linearGradient id="neuralGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#141820', border: 'none', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="actual" fill="url(#neuralGradient)" stroke="var(--color-primary)" strokeWidth={2} />
                <Line type="monotone" dataKey="predicted" stroke="var(--color-secondary)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                <Scatter dataKey="anomaly" fill="var(--color-accent)" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Profile */}
        <div className="saas-card p-6 sm:p-8 flex flex-col min-h-[400px] lg:h-auto">
          <h3 className="text-lg font-bold text-white mb-2 text-center lg:text-left">Risk Radar</h3>
          <p className="text-xs text-slate-500 mb-8 uppercase tracking-widest text-center lg:text-left">Multi-vector analysis</p>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={riskData}>
                <PolarGrid stroke="#ffffff05" />
                <PolarAngleAxis dataKey="subject" stroke="#64748b" fontSize={10} />
                <Radar name="Current" dataKey="A" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.3} />
                <Radar name="Target" dataKey="B" stroke="var(--color-secondary)" fill="var(--color-secondary)" fillOpacity={0.1} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
        <div 
          className="lg:col-span-1 saas-card p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/[0.02]"
          onClick={() => NetworkService.authorizeAction('Recalibrate Stability')}
        >
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center text-success mb-4 border border-success/20">
            <ShieldCheck size={32} />
          </div>
          <h4 className="font-bold text-white mb-2">System Trust</h4>
          <p className="text-4xl font-black text-white mb-2">99.8%</p>
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Stability Index</p>
        </div>

        <div className="md:col-span-1 lg:col-span-3 saas-card p-0 overflow-hidden flex flex-col min-h-[250px]">
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
            <div className="flex items-center space-x-2">
              <Activity size={16} className="text-secondary" />
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Inference Logs (Live)</h4>
            </div>
            <div className="flex space-x-1">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <div className="w-2 h-2 rounded-full bg-white/10" />
            </div>
          </div>
          <div className="p-6 font-mono text-[10px] sm:text-[11px] space-y-3 flex-1 overflow-y-auto custom-scrollbar h-[200px]">
            <AnimatePresence initial={false}>
              {logs.map((log) => (
                <motion.div 
                  key={log.id} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex space-x-3"
                >
                  <span className="text-slate-600">[{log.time}]</span>
                  <span className={`font-bold ${
                    log.type === 'DECS' ? 'text-success' : 
                    log.type === 'WARN' ? 'text-warning' : 
                    log.type === 'SCAN' ? 'text-secondary' : 'text-primary'
                  }`}>{log.type}:</span>
                  <span className="text-slate-300">{log.msg}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAnalytics;
