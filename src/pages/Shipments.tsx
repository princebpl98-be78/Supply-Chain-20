import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Search, Filter, Thermometer, Droplets, AlertTriangle,
  Activity, ChevronRight, Plus, X,
  MapPin, Database, Zap
} from 'lucide-react';
import { NetworkService } from '../services/mockApi';

const initialShipments = [
  { 
    id: 'SH-2901', 
    vessel: 'STAR_LOG_08', 
    status: 'In Transit', 
    progress: 65, 
    temp: 4.2, 
    hum: 45, 
    risk: 'Low', 
    coords: { x: '75%', y: '40%' }, 
    origin: 'Shanghai', 
    dest: 'Los Angeles',
    history: [
      { status: 'Asset Registered', location: 'Shanghai Port', time: '2024-05-20 08:00', block: '18242091' },
      { status: 'Departed Origin', location: 'Shanghai Port', time: '2024-05-20 14:30', block: '18242095' },
      { status: 'Mid-Sea Checkpoint', location: 'Pacific North', time: '2024-05-21 02:15', block: '18242102' },
    ]
  },
  { 
    id: 'SH-2905', 
    vessel: 'CYBER_HAULER_01', 
    status: 'Delayed', 
    progress: 32, 
    temp: 18.5, 
    hum: 60, 
    risk: 'High', 
    coords: { x: '50%', y: '35%' }, 
    origin: 'Rotterdam', 
    dest: 'Singapore',
    history: [
      { status: 'Asset Registered', location: 'Rotterdam Terminal', time: '2024-05-19 10:00', block: '18241902' },
      { status: 'Departed Origin', location: 'Rotterdam Terminal', time: '2024-05-19 22:45', block: '18241945' },
    ]
  },
  { 
    id: 'SH-2910', 
    vessel: 'NEURAL_SHIP_7', 
    status: 'In Transit', 
    progress: 88, 
    temp: -2.1, 
    hum: 12, 
    risk: 'Minimal', 
    coords: { x: '85%', y: '70%' }, 
    origin: 'Tokyo', 
    dest: 'Sydney',
    history: [
      { status: 'Asset Registered', location: 'Tokyo Bay', time: '2024-05-18 09:15', block: '18241005' },
      { status: 'Departed Origin', location: 'Tokyo Bay', time: '2024-05-18 16:30', block: '18241050' },
      { status: 'Equator Crossing', location: 'Central Pacific', time: '2024-05-20 11:00', block: '18241500' },
    ]
  },
];

const Shipments: React.FC = () => {
  const [shipments, setShipments] = useState(initialShipments);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedShipment, setSelectedShipment] = useState(initialShipments[0]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const navigate = useNavigate();

  // 1. REAL-TIME TELEMETRY SIMULATION
  useEffect(() => {
    const interval = setInterval(() => {
      setShipments(prev => prev.map(s => {
        if (s.status === 'Delayed') return s;
        const newProgress = Math.min(100, s.progress + 0.1);
        const newTemp = s.temp + (Math.random() - 0.5) * 0.2;
        
        let newHistory = s.history;
        if (newProgress >= 50 && s.history.length === 2) {
           newHistory = [...s.history, { status: 'Mid-point Verified', location: 'Neutral Waters', time: new Date().toISOString().replace('T', ' ').slice(0, 16), block: '18242150' }];
        }
        if (newProgress >= 100 && s.status !== 'Delivered') {
           newHistory = [...s.history, { status: 'Arrived at Dest', location: s.dest, time: new Date().toISOString().replace('T', ' ').slice(0, 16), block: '18242200' }];
        }

        return {
          ...s,
          progress: parseFloat(newProgress.toFixed(1)),
          temp: parseFloat(newTemp.toFixed(1)),
          status: newProgress >= 100 ? 'Delivered' : s.status,
          history: newHistory
        };
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Sync selected shipment details when state updates
  useEffect(() => {
    const updated = shipments.find(s => s.id === selectedShipment.id);
    if (updated) setSelectedShipment(updated);
  }, [shipments]);

  // Modal Form State
  const [newAsset, setNewAsset] = useState({ vessel: '', origin: '', destination: '', risk: 'Low' });

  const filteredShipments = shipments.filter(s => 
    s.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.vessel.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddShipment = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = `SH-${Math.floor(1000 + Math.random() * 9000)}`;
    const result = await NetworkService.registerShipment({ ...newAsset, id });
    const newEntry = {
      ...result,
      coords: { x: `${Math.floor(10 + Math.random() * 80)}%`, y: `${Math.floor(10 + Math.random() * 80)}%` },
      origin: newAsset.origin,
      dest: newAsset.destination,
      history: [
        { status: 'Asset Registered', location: newAsset.origin, time: new Date().toISOString().replace('T', ' ').slice(0, 16), block: '18242300' }
      ]
    };
    setShipments([newEntry, ...shipments]);
    setSelectedShipment(newEntry);
    setIsAddModalOpen(false);
    setNewAsset({ vessel: '', origin: '', destination: '', risk: 'Low' });
  };

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-10 relative">
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsAddModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="saas-card w-full max-w-lg p-8 relative z-10 border-primary/20">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-white flex items-center"><Plus className="mr-2 text-primary" /> Register New Asset</h3>
                <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-white/5 rounded-lg text-slate-500"><X size={20} /></button>
              </div>
              <form onSubmit={handleAddShipment} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Vessel / Unit Name</label>
                  <input required type="text" placeholder="e.g. STAR_SHIP_01" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm outline-none text-white focus:border-primary/50" value={newAsset.vessel} onChange={(e) => setNewAsset({...newAsset, vessel: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Origin</label>
                    <input required type="text" placeholder="Shanghai" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm outline-none text-white focus:border-primary/50" value={newAsset.origin} onChange={(e) => setNewAsset({...newAsset, origin: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Destination</label>
                    <input required type="text" placeholder="Rotterdam" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm outline-none text-white focus:border-primary/50" value={newAsset.destination} onChange={(e) => setNewAsset({...newAsset, destination: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Risk Profile</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm outline-none text-white focus:border-primary/50" value={newAsset.risk} onChange={(e) => setNewAsset({...newAsset, risk: e.target.value})}>
                    <option value="Low">Low Risk</option>
                    <option value="Medium">Medium Risk</option>
                    <option value="High">High Risk</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary w-full py-4 mt-4">Initialize Tracking Protocol</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-full border border-primary/20 cursor-pointer hover:bg-primary/20 transition-colors" onClick={() => navigate('/dashboard')}>← Back to Overview</span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-slate-500 text-[10px] font-medium uppercase tracking-tighter hidden sm:inline flex items-center gap-1">
              <Zap size={10} className="text-emerald-400" /> Sat-Link Status: Optimal
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Asset Tracking</h1>
          <p className="text-slate-400 mt-2 max-w-xl text-sm">Real-time global fleet orchestration with sub-meter IoT precision.</p>
        </div>
        <div className="flex space-x-3 w-full md:w-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input type="text" placeholder="Search ID or Vessel..." className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:border-primary/50 outline-none text-white" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <button className="btn-primary !p-2.5 shadow-primary/10" onClick={() => setIsAddModalOpen(true)}><Plus size={18} /></button>
          <button className="btn-ghost !p-2.5" onClick={() => NetworkService.exportData('Fleet Manifest')}><Filter size={18} /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Map */}
        <div className="lg:col-span-3 saas-card min-h-[300px] sm:min-h-[500px] relative overflow-hidden group bg-slate-950/20">
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
          
          <svg viewBox="0 0 1000 500" className="w-full h-full opacity-20 pointer-events-none grayscale">
            <path fill="currentColor" className="text-slate-400" d="M150,150 L200,100 L300,120 L350,80 L450,100 L500,150 L480,250 L400,280 L350,350 L250,320 L150,280 Z M600,100 L700,50 L850,80 L900,150 L850,250 L750,300 L650,250 Z M650,350 L750,320 L850,400 L800,450 L700,420 Z" />
          </svg>

          {filteredShipments.map((shipment) => (
            <motion.div
              key={shipment.id}
              layout
              className="absolute cursor-pointer z-20"
              style={{ left: shipment.coords.x, top: shipment.coords.y }}
              onClick={() => setSelectedShipment(shipment)}
              whileHover={{ scale: 1.2 }}
            >
              <div className={`w-3.5 h-3.5 rounded-full transition-colors duration-500 ${
                shipment.risk === 'High' ? 'bg-accent shadow-[0_0_15px_var(--color-accent)]' : 'bg-primary shadow-[0_0_15px_var(--color-primary)]'
              } ${selectedShipment.id === shipment.id ? 'animate-pulse scale-150' : ''}`} />
            </motion.div>
          ))}

          <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 flex items-center space-x-4">
            <div className="saas-card !rounded-xl px-3 py-1.5 sm:px-4 sm:py-2 border-primary/20 bg-primary/5 backdrop-blur-md flex items-center space-x-3 cursor-pointer hover:bg-primary/10 transition-all" onClick={() => navigate('/dashboard/analytics')}>
              <Activity size={14} className="text-primary animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">Live AI Node Link: {shipments.length} Active</span>
            </div>
          </div>
        </div>

        {/* Info Panel */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div key={selectedShipment.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="saas-card p-6 sm:p-8 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">{selectedShipment.id}</h3>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-widest mt-1">{selectedShipment.vessel}</p>
                </div>
                <div className={`px-2 py-1 rounded-md text-[10px] font-bold ${selectedShipment.status === 'Delayed' ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'}`}>
                   {selectedShipment.status.toUpperCase()}
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-400">
                <div className="flex items-center gap-1"><MapPin size={14} className="text-primary" /> {selectedShipment.origin}</div>
                <ChevronRight size={12} />
                <div className="flex items-center gap-1"><MapPin size={14} className="text-emerald-400" /> {selectedShipment.dest}</div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  <span>Progress</span>
                  <span className="text-white font-mono">{selectedShipment.progress}%</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <motion.div animate={{ width: `${selectedShipment.progress}%` }} transition={{ type: 'spring', damping: 20 }} className="h-full bg-primary" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                    <div className="flex items-center text-slate-500 mb-2"><Thermometer size={14} className="mr-2" /><span className="text-[10px] font-bold uppercase">Temp</span></div>
                    <p className="text-lg font-bold text-white">{selectedShipment.temp}°C</p>
                 </div>
                 <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                    <div className="flex items-center text-slate-500 mb-2"><Droplets size={14} className="mr-2" /><span className="text-[10px] font-bold uppercase">Hum</span></div>
                    <p className="text-lg font-bold text-white">{selectedShipment.hum}%</p>
                 </div>
              </div>

              {/* Journey Traceability Ledger */}
              <div className="pt-6 border-t border-white/5">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">Journey Traceability Ledger</h4>
                <div className="space-y-4 relative">
                  <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/10" />
                  {selectedShipment.history.map((event: any, i: number) => (
                    <div key={i} className="flex items-start space-x-4 relative">
                      <div className={`w-3.5 h-3.5 rounded-full z-10 border-2 border-slate-900 ${i === selectedShipment.history.length - 1 ? 'bg-primary animate-pulse' : 'bg-slate-700'}`} />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <p className="text-[11px] font-bold text-white">{event.status}</p>
                          <p className="text-[9px] text-slate-500 font-mono">{event.time}</p>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-0.5">{event.location}</p>
                        <div className="flex items-center mt-1 text-[9px] text-primary/60 font-mono cursor-pointer hover:text-primary transition-colors" onClick={() => navigate('/dashboard/blockchain')}>
                          <Database size={10} className="mr-1" /> Block #{event.block}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/5">
                <div className="flex items-center space-x-2 mb-4">
                  <AlertTriangle size={16} className={selectedShipment.risk === 'High' ? 'text-accent' : 'text-primary'} />
                  <h4 className="text-xs font-bold uppercase tracking-widest text-white">Neural Intelligence</h4>
                </div>
                <div className={`p-5 rounded-2xl text-[11px] leading-relaxed ${selectedShipment.risk === 'High' ? 'bg-accent/5 text-accent/80 border border-accent/10' : 'bg-primary/5 text-slate-400 border border-primary/10'}`}>
                   {selectedShipment.risk === 'High' ? 'Critical weather anomaly detected. Suggesting 4.2° bypass route.' : 'Nominal tracking parameters. Asset is secured by 24 global validator nodes.'}
                </div>
                <button className={`w-full mt-6 py-3 rounded-xl text-xs font-bold transition-all ${selectedShipment.risk === 'High' ? 'bg-accent text-white shadow-lg shadow-accent/20 hover:brightness-110' : 'btn-ghost'}`} onClick={() => {
                  if (selectedShipment.risk === 'High') NetworkService.authorizeAction(`Re-route ${selectedShipment.id}`);
                  else navigate('/dashboard/analytics');
                }}>{selectedShipment.risk === 'High' ? 'Authorize Re-route' : 'Deeper AI Analysis'}</button>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="saas-card p-6">
             <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-4">Blockchain activity</h4>
             <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group" onClick={() => navigate('/dashboard/blockchain')}>
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-500 group-hover:text-primary transition-colors"><Database size={14} /></div>
                    <div>
                      <p className="text-[11px] font-bold text-white">Block Verification</p>
                      <p className="text-[9px] text-slate-500 uppercase tracking-tighter">View in Ledger →</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shipments;
