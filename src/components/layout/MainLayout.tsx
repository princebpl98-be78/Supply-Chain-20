import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Truck, 
  Database, 
  Cpu, 
  Menu, 
  X, 
  Bell, 
  ShieldCheck,
  Home,
  ChevronLeft,
  Settings,
  LogOut
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, to, active, collapsed }: any) => (
  <Link to={to} className="block group">
    <div className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 relative ${
      active 
        ? 'bg-primary/10 text-primary' 
        : 'text-slate-400 hover:text-white hover:bg-white/5'
    }`}>
      {active && (
        <motion.div 
          layoutId="sidebar-active"
          className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      <Icon size={20} className={active ? 'drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : ''} />
      {!collapsed && <span className="text-sm font-semibold">{label}</span>}
    </div>
  </Link>
);

const MainLayout: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
    { icon: Truck, label: 'Asset Tracking', path: '/dashboard/shipments' },
    { icon: Cpu, label: 'AI Intelligence', path: '/dashboard/analytics' },
    { icon: Database, label: 'Blockchain Ledger', path: '/dashboard/blockchain' },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar - Desktop */}
      <motion.aside
        animate={{ width: isSidebarCollapsed ? 80 : 280 }}
        className="hidden lg:flex saas-card m-4 rounded-[2rem] border-r-0 flex flex-col z-50 relative"
      >
        <div className="p-8 flex items-center justify-between">
          <AnimatePresence mode="wait">
            {!isSidebarCollapsed && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center space-x-3"
              >
                <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                  <ShieldCheck className="text-white" size={20} />
                </div>
                <span className="text-lg font-bold tracking-tight text-white uppercase italic">
                  Prism<span className="text-primary">Ops</span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-2 hover:bg-white/5 rounded-lg text-slate-500 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} className={`transition-transform duration-300 ${isSidebarCollapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <div className={`text-[10px] font-bold text-slate-600 uppercase tracking-widest px-4 mb-4 ${isSidebarCollapsed ? 'text-center' : ''}`}>
            {isSidebarCollapsed ? '...' : 'Menu'}
          </div>
          {menuItems.map((item) => (
            <SidebarItem
              key={item.path}
              icon={item.icon}
              label={item.label}
              to={item.path}
              active={location.pathname === item.path}
              collapsed={isSidebarCollapsed}
            />
          ))}
        </nav>

        <div className="p-4 mt-auto space-y-2 border-t border-white/5">
          <SidebarItem 
            icon={Settings} 
            label="Settings" 
            to="/dashboard/settings" 
            active={location.pathname === '/dashboard/settings'} 
            collapsed={isSidebarCollapsed} 
          />
          <div className="flex items-center space-x-3 p-3 rounded-2xl bg-white/[0.03] border border-white/5">
            <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center border border-white/10 overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
            </div>
            {!isSidebarCollapsed && (
              <div className="flex-1 overflow-hidden">
                <p className="text-xs font-bold text-white truncate">Felix Node_01</p>
                <p className="text-[10px] text-slate-500 truncate">Enterprise Tier</p>
              </div>
            )}
            {!isSidebarCollapsed && <LogOut size={14} className="text-slate-500 cursor-pointer hover:text-accent transition-colors" />}
          </div>
        </div>
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="fixed inset-y-0 left-0 w-[280px] bg-surface z-[70] lg:hidden flex flex-col border-r border-white/10"
            >
              <div className="p-8 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                    <ShieldCheck className="text-white" size={20} />
                  </div>
                  <span className="text-lg font-bold tracking-tight text-white uppercase italic">
                    Prism<span className="text-primary">Ops</span>
                  </span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-400">
                  <X size={24} />
                </button>
              </div>
              <nav className="flex-1 px-4 space-y-2">
                {menuItems.map((item) => (
                  <div key={item.path} onClick={() => setIsMobileMenuOpen(false)}>
                    <SidebarItem
                      icon={item.icon}
                      label={item.label}
                      to={item.path}
                      active={location.pathname === item.path}
                      collapsed={false}
                    />
                  </div>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative overflow-hidden lg:mr-4 lg:my-4">
        {/* Top Navigation */}
        <header className="h-auto min-h-[5rem] saas-card lg:rounded-[2rem] border-0 lg:mb-4 flex items-center justify-between px-4 sm:px-6 lg:px-10 z-40 rounded-none mb-0 py-4 sm:py-0">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 hover:bg-white/5 rounded-lg text-slate-400"
            >
              <Menu size={20} />
            </button>
            <h2 className="hidden sm:block text-xs lg:text-sm font-semibold text-slate-500 uppercase tracking-widest">
              System Status: <span className="text-success">Optimal</span>
            </h2>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4 lg:space-x-6">
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-primary/20 blur-md rounded-full group-hover:bg-primary/30 transition-all opacity-0 group-hover:opacity-100" />
              <Bell size={18} className="text-slate-400 group-hover:text-white transition-colors relative" />
              <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-accent rounded-full border-2 border-background animate-pulse"></span>
            </div>
            
            <Link to="/">
              <button className="btn-ghost !py-1.5 !px-3 text-[10px] lg:text-xs whitespace-nowrap">
                <Home size={12} className="hidden lg:block" />
                Exit Console
              </button>
            </Link>
          </div>
        </header>

        {/* Page Container */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-4 lg:p-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="min-h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
