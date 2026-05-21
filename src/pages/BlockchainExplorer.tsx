import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Search, 
  Box, 
  Layers,
  Zap,
  ChevronRight,
  Filter,
  CheckCircle,
  X
} from 'lucide-react';

const initialBlocks = [
  { height: 18242091, hash: '0x7d2...a8f2', txs: 142, gas: '2.4 Gwei', time: '2s ago', status: 'Finalized' },
  { height: 18242090, hash: '0x4b1...e9c4', txs: 89, gas: '2.1 Gwei', time: '14s ago', status: 'Finalized' },
  { height: 18242089, hash: '0x9a5...d2e1', txs: 215, gas: '2.8 Gwei', time: '26s ago', status: 'Finalized' },
  { height: 18242088, hash: '0x2c8...b3f7', txs: 167, gas: '2.5 Gwei', time: '38s ago', status: 'Finalized' },
];

import { NetworkService } from '../services/mockApi';

const BlockchainExplorer: React.FC = () => {
  const [blocks, setBlocks] = useState(initialBlocks);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBlock, setSelectedBlock] = useState<any>(null);

  const filteredBlocks = blocks.filter(b => 
    b.height.toString().includes(searchQuery) || 
    b.hash.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const newBlock = {
        height: blocks[0].height + 1,
        hash: `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`,
        txs: Math.floor(Math.random() * 300) + 50,
        gas: `${(Math.random() * 2 + 1).toFixed(1)} Gwei`,
        time: 'Just now',
        status: 'Processing'
      };
      setBlocks(prev => [newBlock, ...prev.slice(0, 10)]);
    }, 15000);
    return () => clearInterval(interval);
  }, [blocks]);

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-10">
      {/* Block Details Modal */}
      <AnimatePresence>
        {selectedBlock && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedBlock(null)} className="absolute inset-0 bg-black/60 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="saas-card w-full max-w-2xl p-8 relative z-10 border-primary/20">
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/5">
                <h3 className="text-2xl font-bold text-white flex items-center">
                  <Box className="mr-2 text-primary" /> Block #{selectedBlock.height}
                </h3>
                <button onClick={() => setSelectedBlock(null)} className="p-2 hover:bg-white/5 rounded-lg text-slate-500"><X size={20} /></button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                 <div className="space-y-4">
                    <div>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Status</p>
                       <span className="px-2 py-1 bg-success/10 text-success text-xs font-bold rounded">{selectedBlock.status}</span>
                    </div>
                    <div>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Timestamp</p>
                       <p className="text-sm font-mono text-white">{new Date().toLocaleString()}</p>
                    </div>
                    <div>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Total Transactions</p>
                       <p className="text-sm font-mono text-white">{selectedBlock.txs} verified txs</p>
                    </div>
                 </div>
                 <div className="space-y-4">
                    <div>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Validator</p>
                       <p className="text-xs font-mono text-primary truncate">Node_Cluster_Alpha_99</p>
                    </div>
                    <div>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Gas Used</p>
                       <p className="text-sm font-mono text-secondary">{selectedBlock.gas}</p>
                    </div>
                    <div>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Hash</p>
                       <p className="text-[10px] font-mono text-slate-300 break-all">{selectedBlock.hash}b2f8a1c9d4e5f6</p>
                    </div>
                 </div>
              </div>

              <div className="space-y-4">
                 <h4 className="text-xs font-bold text-white uppercase tracking-widest">Recent Transactions in Block</h4>
                 <div className="space-y-2 max-h-[200px] overflow-y-auto custom-scrollbar pr-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="p-3 bg-white/[0.02] border border-white/5 rounded-xl flex justify-between items-center group hover:bg-white/[0.04] transition-colors cursor-pointer">
                         <div className="flex items-center space-x-3">
                            <Zap size={14} className="text-primary" />
                            <span className="text-[10px] font-mono text-slate-400">0x{Math.random().toString(16).slice(2, 10)}...</span>
                         </div>
                         <ChevronRight size={14} className="text-slate-600 group-hover:text-white transition-colors" />
                      </div>
                    ))}
                 </div>
              </div>

              <button 
                className="btn-primary w-full py-4 mt-8"
                onClick={() => {
                  NetworkService.performAudit();
                  setSelectedBlock(null);
                }}
              >
                Download Detailed Audit Certificate
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-full border border-primary/20">Mainnet v2</span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-slate-500 text-[10px] font-medium uppercase tracking-tighter hidden sm:inline">Network Load: Low</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Ledger Explorer</h1>
          <p className="text-slate-400 mt-2 max-w-xl text-sm">Real-time immutable audit trail for global asset movements.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input 
            type="text" 
            placeholder="Search height or hash..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:border-primary/50 outline-none text-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Blocks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-2 px-2">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Live Block Stream</h3>
            <Filter 
              size={14} 
              className="text-slate-500 cursor-pointer hover:text-white transition-colors"
              onClick={() => NetworkService.exportData('Block Filter')}
            />
          </div>
          
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {filteredBlocks.length > 0 ? filteredBlocks.map((block) => (
                <motion.div
                  key={block.height}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="saas-card saas-card-hover p-4 sm:p-5 flex items-center justify-between gap-4 sm:gap-6 cursor-pointer group"
                  onClick={() => NetworkService.authorizeAction(`Verifying Block ${block.height}`)}
                >
                  <div className="flex items-center space-x-3 sm:space-x-5">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <Layers size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white group-hover:text-primary transition-colors">#{block.height}</p>
                      <p className="text-[10px] text-slate-500 font-medium">{block.time}</p>
                    </div>
                  </div>

                  <div className="flex-1 hidden md:block">
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Validator Hash</p>
                    <p className="text-xs font-mono text-slate-300 truncate max-w-[150px]">{block.hash}</p>
                  </div>

                  <div className="flex items-center space-x-4 sm:space-x-8">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs font-bold text-white">{block.txs}</p>
                      <p className="text-[10px] text-slate-500 uppercase">TXS</p>
                    </div>
                    <div className={`px-2 py-1 rounded-md text-[10px] font-bold ${
                      block.status === 'Finalized' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                    }`}>
                      {block.status}
                    </div>
                    <button 
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedBlock(block);
                      }}
                    >
                      <ChevronRight size={16} className="text-slate-600 group-hover:text-white transition-colors" />
                    </button>
                  </div>
                </motion.div>
              )) : (
                <div className="saas-card p-12 flex flex-col items-center justify-center text-center">
                  <Search size={40} className="text-slate-700 mb-4" />
                  <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">No matching blocks found</p>
                  <button onClick={() => setSearchQuery('')} className="mt-4 text-xs text-primary hover:underline">Clear Search</button>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="space-y-6">
          <div className="saas-card p-6 sm:p-8">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Network Health</h3>
            <div className="space-y-6">
              {[
                { label: 'Uptime', value: '100%', sub: '24,201 Blocks' },
                { label: 'Avg Block Time', value: '12.4s', sub: 'Target: 12.0s' },
                { label: 'Active Validators', value: '1,402', sub: '+12 this week' },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between items-end mb-2">
                    <p className="text-xs font-bold text-white">{item.label}</p>
                    <p className="text-xs font-bold text-primary">{item.value}</p>
                  </div>
                  <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1.5, delay: i * 0.2 }}
                      className="h-full bg-primary/40"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="saas-card p-6 sm:p-8 bg-primary/5 border-primary/20">
            <div className="flex items-center space-x-3 mb-4 text-primary">
              <ShieldCheck size={20} />
              <h4 className="text-sm font-bold uppercase tracking-widest">Compliance Audit</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Automated smart contract auditing is active. All zero-knowledge proofs are being verified against global standards.
            </p>
            <button 
              className="btn-primary w-full mt-6 text-xs shadow-none"
              onClick={() => NetworkService.performAudit()}
            >
              View Certificates
            </button>
          </div>
        </div>
      </div>

      {/* Recent Events Table */}
      <div className="saas-card overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Contract Execution Logs</h3>
          <div className="flex space-x-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-[10px] font-bold text-slate-400">Live Audit Active</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead className="bg-white/[0.02] text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
              <tr>
                <th className="px-8 py-4">Event</th>
                <th className="px-8 py-4">Contract</th>
                <th className="px-8 py-4">IoT Source</th>
                <th className="px-8 py-4 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              {[
                { event: 'Asset_Registered', contract: '0x8a...3f12', id: 'SH-2901', time: '12:04:21', status: 'success' },
                { event: 'Route_Authorized', contract: '0x2b...90e1', id: 'SH-2905', time: '12:05:14', status: 'success' },
                { event: 'Temp_Threshold_Met', contract: '0x5f...72d4', id: 'SH-2901', time: '12:06:05', status: 'success' },
                { event: 'Checkpoint_Verified', contract: '0x9d...11b8', id: 'SH-2910', time: '12:07:32', status: 'success' },
                { event: 'Final_Delivery_Signed', contract: '0x4c...66f2', id: 'SH-2890', time: '12:08:45', status: 'success' },
              ].map((log, i) => (
                <tr 
                  key={i} 
                  className="data-table-row group cursor-pointer"
                  onClick={() => NetworkService.authorizeAction(`Audit Log ${log.id}`)}
                >
                  <td className="px-8 py-4 flex items-center space-x-3">
                    <CheckCircle size={14} className="text-success" />
                    <span className="font-bold text-white group-hover:text-primary transition-colors">{log.event}</span>
                  </td>
                  <td className="px-8 py-4 font-mono text-slate-500">{log.contract}</td>
                  <td className="px-8 py-4 text-slate-400 font-medium">{log.id}</td>
                  <td className="px-8 py-4 text-right text-slate-500 font-mono">{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BlockchainExplorer;
