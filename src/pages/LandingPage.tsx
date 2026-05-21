import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { NetworkService } from '../services/mockApi';
import { 
  Shield, 
  ShieldCheck,
  Cpu, 
  Globe, 
  Zap, 
  Lock, 
  ArrowRight, 
  Database, 
  CheckCircle, 
  Menu, 
  X, 
  Box, 
  Layers,
  RefreshCw
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="saas-card saas-card-hover p-8 group h-full"
  >
    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
  </motion.div>
);

const LandingPage: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary/30 text-slate-200">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto saas-card px-6 py-3 flex items-center justify-between border-white/5 shadow-2xl">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
                <Box className="text-white" size={18} />
             </div>
             <span className="text-lg font-black tracking-tight text-white uppercase italic">
                Prism<span className="text-primary">Ops</span>
             </span>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <button onClick={() => scrollTo('solutions')} className="hover:text-white transition-colors">Solutions</button>
            <button onClick={() => scrollTo('network')} className="hover:text-white transition-colors">Network</button>
            <button onClick={() => scrollTo('security')} className="hover:text-white transition-colors">Security</button>
            <button onClick={() => scrollTo('pricing')} className="hover:text-white transition-colors">Pricing</button>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/dashboard" className="btn-primary !px-6 !py-2 text-[10px] shadow-none uppercase tracking-widest font-bold">
              Console Launch
            </Link>
            <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-20 left-6 right-6 saas-card p-6 border-white/10 flex flex-col space-y-4"
            >
              <button onClick={() => scrollTo('solutions')} className="text-sm font-bold uppercase tracking-widest p-2 hover:bg-white/5 rounded-lg text-left">Solutions</button>
              <button onClick={() => scrollTo('network')} className="text-sm font-bold uppercase tracking-widest p-2 hover:bg-white/5 rounded-lg text-left">Network</button>
              <button onClick={() => scrollTo('security')} className="text-sm font-bold uppercase tracking-widest p-2 hover:bg-white/5 rounded-lg text-left">Security</button>
              <button onClick={() => scrollTo('pricing')} className="text-sm font-bold uppercase tracking-widest p-2 hover:bg-white/5 rounded-lg text-left">Pricing</button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-primary/5 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-10"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">System v4.0 Deployment Active</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter text-white mb-8 leading-[1.1] sm:leading-[0.95] px-4"
          >
            The Autonomous <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-primary/50">Logistics Protocol</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed px-6"
          >
            Enterprise-grade supply chain orchestration powered by neural predictive intelligence and immutable blockchain verification.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/dashboard" className="btn-primary !px-10 !py-4 text-sm group">
              Get Started
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
            <button className="btn-ghost !px-10 !py-4 text-sm">
              Developer API
            </button>
          </motion.div>
        </div>

        {/* Hero Visual Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-6xl mx-auto mt-12 sm:mt-24 relative px-4 group"
        >
          <div className="saas-card p-1 sm:p-2 rounded-3xl sm:rounded-[2.5rem] border-white/10 shadow-2xl overflow-hidden relative bg-slate-950/40">
            {/* Interactive Grid Background */}
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
            
            {/* Animated Scanning Line */}
            <motion.div 
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent z-10 shadow-[0_0_15px_var(--color-primary)]"
            />

            {/* Mock Dashboard Content */}
            <div className="relative w-full h-[300px] sm:h-[600px] rounded-2xl sm:rounded-[2rem] overflow-hidden flex items-center justify-center">
              {/* Simplified World Map */}
              <svg viewBox="0 0 1000 500" className="w-full h-full opacity-10 grayscale group-hover:opacity-20 transition-opacity">
                <path fill="currentColor" className="text-primary" d="M150,150 L200,100 L300,120 L350,80 L450,100 L500,150 L480,250 L400,280 L350,350 L250,320 L150,280 Z M600,100 L700,50 L850,80 L900,150 L850,250 L750,300 L650,250 Z M650,350 L750,320 L850,400 L800,450 L700,420 Z" />
              </svg>

              {/* Pulsing Nodes */}
              {[
                { x: '25%', y: '35%' }, { x: '45%', y: '65%' }, { x: '75%', y: '40%' }, { x: '65%', y: '25%' }
              ].map((pos, i) => (
                <div key={i} className="absolute" style={{ left: pos.x, top: pos.y }}>
                  <div className="w-2 h-2 bg-primary rounded-full animate-ping absolute inset-0" />
                  <div className="w-2 h-2 bg-primary rounded-full relative z-10" />
                </div>
              ))}

              {/* Floating Interface Cards */}
              <div className="absolute inset-0 p-6 sm:p-12 pointer-events-none">
                {/* Neural Intelligence Card */}
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="absolute top-10 left-10 saas-card p-4 sm:p-6 border-secondary/20 bg-secondary/5 backdrop-blur-xl w-48 sm:w-64"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <Cpu className="text-secondary" size={16} />
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest">Neural Engine</span>
                  </div>
                  <div className="space-y-3">
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div animate={{ width: ['20%', '85%', '60%'] }} transition={{ duration: 4, repeat: Infinity }} className="h-full bg-secondary" />
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono italic">Recalibrating throughput weights...</p>
                  </div>
                </motion.div>

                {/* Tracking Card */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="absolute bottom-10 left-10 saas-card p-4 sm:p-6 border-primary/20 bg-primary/5 backdrop-blur-xl pointer-events-auto cursor-pointer hover:bg-primary/10 transition-colors"
                  onClick={() => window.location.href = '/dashboard/shipments'}
                >
                  <div className="flex items-center space-x-4 mb-3">
                    <Layers className="text-primary" size={18} />
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest">Live Asset Trace</span>
                  </div>
                  <p className="text-lg sm:text-2xl font-bold text-white font-mono tracking-tighter">SH-2901_TRANSIT</p>
                  <div className="mt-4 flex items-center space-x-2">
                    <span className="text-[9px] font-bold text-success uppercase">Verified Ledger</span>
                    <div className="h-1 flex-1 bg-white/10 rounded-full" />
                  </div>
                </motion.div>

                {/* Blockchain Ticker */}
                <motion.div 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="absolute top-10 right-10 hidden sm:block saas-card p-4 border-white/10 bg-white/5 backdrop-blur-md"
                >
                  <div className="flex items-center space-x-2 mb-3">
                    <Database className="text-slate-400" size={14} />
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Recent Blocks</span>
                  </div>
                  <div className="space-y-2">
                    {[18242091, 18242090, 18242089].map(block => (
                      <div key={block} className="text-[10px] font-mono text-white/60">#{block}</div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
            
            {/* Interactive Mouse Hover Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none duration-500">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),var(--color-primary-glow),transparent_40%)]" />
            </div>
          </div>
          
          {/* Dashboard Callout */}
          <div className="mt-8 flex justify-center">
            <div className="flex items-center space-x-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="user" />
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 font-medium">
                <span className="text-white font-bold">2,400+</span> logistics experts active now
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Trust Bar */}
      <section className="py-20 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 mb-12">Powering the next era of global trade</p>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all">
            <span className="text-2xl font-bold tracking-tighter">ORBITAL_EX</span>
            <span className="text-2xl font-bold tracking-tighter">NEXUS_CORE</span>
            <span className="text-2xl font-bold tracking-tighter">VECTOR_LOG</span>
            <span className="text-2xl font-bold tracking-tighter">QUANTUM_TRK</span>
          </div>
        </div>
      </section>

      {/* Solutions (Features) */}
      <section id="solutions" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Built for Enterprise Scale</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg leading-relaxed">Our protocol bridges the gap between traditional logistics and the decentralized future.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Cpu} 
            title="Neural Forecasting" 
            description="Deep-layer predictive models that anticipate supply chain shocks 72 hours before they manifest."
            delay={0.1}
          />
          <FeatureCard 
            icon={Shield} 
            title="Immutable Ledger" 
            description="Every touchpoint cryptographically signed and secured by our high-throughput blockchain network."
            delay={0.2}
          />
          <FeatureCard 
            icon={Zap} 
            title="Instant Settlements" 
            description="Smart contract execution enables real-time liquidity release upon automated proof-of-delivery."
            delay={0.3}
          />
        </div>
      </section>

      {/* Network Section */}
      <section id="network" className="py-32 relative overflow-hidden bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div>
              <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full mb-6">
                <Globe size={14} className="text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Global Distribution</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 text-left">The World's Most <br /> Distributed Logistics Mesh</h2>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed text-left">
                PrismOps operates across 1,400+ nodes in 42 regions, ensuring zero downtime and sub-second transaction finality for every tracked asset.
              </p>
              <div className="grid grid-cols-2 gap-8">
                 <div className="text-left">
                    <p className="text-3xl font-black text-white tracking-tighter">1.2B+</p>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Verified Events</p>
                 </div>
                 <div className="text-left">
                    <p className="text-3xl font-black text-primary tracking-tighter">14ms</p>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Global Latency</p>
                 </div>
              </div>
           </div>
           <div className="relative group">
              <div className="saas-card p-12 aspect-square flex items-center justify-center relative overflow-hidden bg-slate-950/40">
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--color-primary-glow),transparent)] opacity-20" />
                 <Globe size={240} className="text-primary opacity-20 group-hover:scale-110 transition-transform duration-700" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    {[1, 2, 3].map(i => (
                      <motion.div 
                        key={i}
                        animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }}
                        transition={{ duration: 4, repeat: Infinity, delay: i * 1.3 }}
                        className="absolute border border-primary rounded-full"
                        style={{ width: `${i * 120}px`, height: `${i * 120}px` }}
                      />
                    ))}
                 </div>
                 <div className="absolute top-1/4 right-1/4 saas-card !rounded-xl p-3 border-primary/20 bg-primary/5 backdrop-blur-md">
                    <p className="text-[10px] font-bold text-white uppercase tracking-widest">Active Nodes</p>
                    <p className="text-xl font-black text-primary tracking-tight">1,402</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-32 px-6 max-w-7xl mx-auto">
         <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
            <div className="max-w-2xl text-left">
               <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Cryptographically Secured. <br /> Proven at Scale.</h2>
               <p className="text-slate-400 text-lg leading-relaxed">We employ multi-layer encryption and Zero-Knowledge Proofs to ensure your supply chain data is shared only with those you authorize.</p>
            </div>
            <button className="btn-ghost !px-8 !py-3 whitespace-nowrap" onClick={() => NetworkService.exportData('Security Protocol Whitepaper')}>View Security Whitepaper</button>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Lock, title: 'Quantum Encryption', sub: 'AES-512 level data protection' },
              { icon: ShieldCheck, title: 'ZK Proofs', sub: 'Privacy-first asset verification' },
              { icon: Database, title: 'Multi-sig Custody', sub: 'Decentralized document control' },
              { icon: RefreshCw, title: 'Auto Audits', sub: 'Real-time smart contract health' },
            ].map((item, i) => (
              <div key={i} className="saas-card p-6 border-white/5 group hover:border-primary/20 transition-all text-left">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-slate-500 mb-6 group-hover:text-primary group-hover:bg-primary/10 transition-all">
                  <item.icon size={24} />
                </div>
                <h4 className="font-bold text-white mb-2">{item.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{item.sub}</p>
              </div>
            ))}
         </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 relative bg-white/[0.01]">
         <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Designed for Every Phase</h2>
            <p className="text-slate-400 max-w-xl mx-auto text-lg mb-12 leading-relaxed">Flexible plans to power your autonomous logistics journey.</p>
            
            <div className="inline-flex p-1 bg-white/5 rounded-xl border border-white/10 mb-16">
               <button 
                 onClick={() => setBillingCycle('monthly')}
                 className={`px-6 py-2 rounded-lg text-[10px] font-bold tracking-widest uppercase transition-all ${billingCycle === 'monthly' ? 'bg-primary text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
               >
                 Monthly
               </button>
               <button 
                 onClick={() => setBillingCycle('yearly')}
                 className={`px-6 py-2 rounded-lg text-[10px] font-bold tracking-widest uppercase transition-all ${billingCycle === 'yearly' ? 'bg-primary text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
               >
                 Yearly <span className="opacity-60 ml-1">-20%</span>
               </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { tier: 'Starter', price: 499, features: ['10 Tracked Assets', 'Real-time Telemetry', 'Standard Ledger Hub', 'Email Support'] },
                 { tier: 'Enterprise', price: 2499, features: ['Unlimited Assets', 'Neural Forecasting', 'ZK Proof Verification', '24/7 Dedicated Ops', 'Advanced API Access'], popular: true },
                 { tier: 'Sovereign', price: 'Custom', features: ['Private Node Clusters', 'On-premise Hardware', 'Quantum-safe Encryption', 'SLA: 99.999%', 'White-label Console'] },
               ].map((plan, i) => (
                 <div key={i} className={`saas-card p-10 flex flex-col items-center relative ${plan.popular ? 'border-primary/40 ring-1 ring-primary/20' : ''}`}>
                    {plan.popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1 rounded-full shadow-lg">Most Popular</span>
                    )}
                    <h3 className="text-xl font-bold text-white mb-2">{plan.tier}</h3>
                    <div className="flex items-baseline mb-8">
                       <span className="text-4xl font-black text-white">{typeof plan.price === 'number' ? `$${billingCycle === 'yearly' ? Math.floor(plan.price * 0.8) : plan.price}` : plan.price}</span>
                       {typeof plan.price === 'number' && <span className="text-slate-500 text-sm ml-1">/mo</span>}
                    </div>
                    <ul className="space-y-4 mb-10 text-center flex-1">
                       {plan.features.map((f, fi) => (
                         <li key={fi} className="text-sm text-slate-400 flex items-center justify-center gap-2">
                           <CheckCircle size={14} className="text-primary flex-shrink-0" /> {f}
                         </li>
                       ))}
                    </ul>
                    <button 
                      onClick={() => NetworkService.authorizeAction(`Subscribing to ${plan.tier}`)}
                      className={`w-full py-4 rounded-xl text-xs font-bold transition-all ${plan.popular ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Initialize Protocol
                    </button>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto saas-card p-12 sm:p-16 text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 relative z-10 leading-tight">Ready to automate your <br className="hidden sm:block" /> global operations?</h2>
          <p className="text-slate-400 mb-12 max-w-xl mx-auto text-base sm:text-lg relative z-10 leading-relaxed">Join 400+ enterprise partners securing their future on the Prism protocol.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Link to="/dashboard" className="btn-primary !px-12 !py-4 text-base">
              Launch Console
            </Link>
            <button 
              className="btn-ghost !px-12 !py-4 text-base"
              onClick={() => window.open('mailto:sales@prismops.io')}
            >
              Talk to Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center space-x-3">
             <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30">
                <Box className="text-primary" size={18} />
             </div>
             <span className="text-lg font-black tracking-tight text-white uppercase italic">
                Prism<span className="text-primary">Ops</span>
             </span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 sm:gap-12 text-xs font-bold uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
          <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">© 2026 PRISM PROTOCOL LABS</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
