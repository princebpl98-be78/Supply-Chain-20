import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  User, 
  Lock,
  RefreshCw
} from 'lucide-react';
import { NetworkService } from '../services/mockApi';

const SettingsCard = ({ title, description, children }: any) => (
  <div className="saas-card p-8 space-y-6">
    <div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-sm text-slate-500 mt-1">{description}</p>
    </div>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

const Toggle = ({ label, enabled, onChange }: any) => (
  <div className="flex items-center justify-between py-2">
    <span className="text-sm font-semibold text-slate-300">{label}</span>
    <button 
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? 'bg-primary' : 'bg-slate-700'
      }`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
        enabled ? 'translate-x-6' : 'translate-x-1'
      }`} />
    </button>
  </div>
);

const Settings: React.FC = () => {
  const [config, setConfig] = useState({
    autoReroute: true,
    strictAudit: false,
    zkProofs: true,
    notifications: true,
    predictiveSensitivity: 75
  });

  const handleUpdate = (key: string, value: any) => {
    const newConfig = { ...config, [key]: value };
    setConfig(newConfig);
    NetworkService.updateConfig(key, value);
  };

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-10 max-w-5xl">
      <div className="flex items-center space-x-4 mb-10">
        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 text-primary">
          <SettingsIcon size={24} />
        </div>
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Console Configuration</h1>
          <p className="text-slate-400 mt-1">Manage system protocols, neural weights, and security parameters.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <SettingsCard 
          title="Neural Engine" 
          description="Configure predictive analytics and autonomous behavior."
        >
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-widest">
              <span>Predictive Sensitivity</span>
              <span className="text-primary">{config.predictiveSensitivity}%</span>
            </div>
            <input 
              type="range" 
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
              value={config.predictiveSensitivity}
              onChange={(e) => handleUpdate('predictiveSensitivity', e.target.value)}
            />
          </div>
          <Toggle 
            label="Autonomous Re-routing" 
            enabled={config.autoReroute} 
            onChange={(v: boolean) => handleUpdate('autoReroute', v)} 
          />
          <Toggle 
            label="Anomalous Flow Detection" 
            enabled={true} 
            onChange={() => {}} 
          />
        </SettingsCard>

        <SettingsCard 
          title="Blockchain & Security" 
          description="Verify ledger strictness and cryptographic protocols."
        >
          <Toggle 
            label="Strict Node Auditing" 
            enabled={config.strictAudit} 
            onChange={(v: boolean) => handleUpdate('strictAudit', v)} 
          />
          <Toggle 
            label="Zero-Knowledge Proofs (ZKP)" 
            enabled={config.zkProofs} 
            onChange={(v: boolean) => handleUpdate('zkProofs', v)} 
          />
          <Toggle 
            label="Multi-sig Verification" 
            enabled={true} 
            onChange={() => {}} 
          />
        </SettingsCard>

        <SettingsCard 
          title="Network Preferences" 
          description="Optimize platform connectivity and latency."
        >
           <div className="space-y-2">
             <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Default Node Region</label>
             <select className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary/50 text-white">
                <option>Global (Any)</option>
                <option>North America (East)</option>
                <option>European Union</option>
                <option>Asia Pacific</option>
             </select>
           </div>
           <button 
             className="btn-ghost w-full text-xs py-3"
             onClick={() => NetworkService.syncNetwork()}
           >
             <RefreshCw size={14} />
             Force Network Re-sync
           </button>
        </SettingsCard>

        <SettingsCard 
          title="User Account" 
          description="Manage your enterprise access and credentials."
        >
          <div className="flex items-center space-x-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
             <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
             </div>
             <div className="flex-1">
                <p className="text-sm font-bold text-white">Felix Node_01</p>
                <p className="text-xs text-slate-500 italic">verified_operator_v2</p>
             </div>
             <button className="btn-ghost !p-2">
                <User size={16} />
             </button>
          </div>
          <button className="btn-primary w-full text-xs py-3 shadow-none">
             <Lock size={14} />
             Update Access Keys
          </button>
        </SettingsCard>
      </div>
    </div>
  );
};

export default Settings;
