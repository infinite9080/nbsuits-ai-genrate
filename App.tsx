import React, { useState } from 'react';
import { LoginForm } from './components/LoginForm';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';
import { Dashboard } from './components/Dashboard';
import { BarChart3, Globe2, LayoutDashboard, ShieldCheck, Leaf, DollarSign, Activity } from 'lucide-react';

type ViewState = 'auth' | 'privacy' | 'terms' | 'dashboard';

export default function App() {
  const [view, setView] = useState<ViewState>('auth');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setView('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setView('auth');
  };

  // If logged in and view is dashboard, render Dashboard layout
  if (isLoggedIn && view === 'dashboard') {
    return <Dashboard onLogout={handleLogout} />;
  }

  // Otherwise render Auth Layout
  const renderContent = () => {
    switch (view) {
      case 'privacy':
        return <PrivacyPolicy onBack={() => setView('auth')} />;
      case 'terms':
        return <TermsOfService onBack={() => setView('auth')} />;
      default:
        return <LoginForm onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-white">
      
      {/* Left Column - Auth Form */}
      <div className="w-full lg:w-[45%] flex flex-col justify-between p-6 lg:p-10 xl:p-14 relative z-10 bg-white shadow-2xl lg:shadow-none transition-all duration-300">
        <div className="flex-1 flex flex-col justify-center">
          {renderContent()}
        </div>
        
        {view === 'auth' && (
          <div className="text-center text-xs text-slate-400 mt-8 animate-in fade-in duration-500">
            <p>© 2024 ALOit Consultants. All rights reserved.</p>
            <div className="mt-2 space-x-4">
              <button onClick={() => setView('privacy')} className="hover:underline hover:text-brand-700 transition-colors">Privacy Policy</button>
              <button onClick={() => setView('terms')} className="hover:underline hover:text-brand-700 transition-colors">Terms of Service</button>
            </div>
          </div>
        )}
      </div>

      {/* Right Column - Visuals & Marketing (Hidden on mobile) */}
      <div className="hidden lg:flex flex-1 relative bg-brand-950 text-white overflow-hidden flex-col justify-center items-center p-12">
        
        {/* Abstract Background Effect */}
        <div className="absolute inset-0 z-0 opacity-30">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="url(#grad1)" />
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{stopColor:'#10b981', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor:'#047857', stopOpacity:1}} />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay"></div>
          {/* Green Glow */}
          <div className="absolute top-[-20%] right-[-10%] h-[500px] w-[500px] bg-emerald-500/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] h-[400px] w-[400px] bg-teal-500/20 rounded-full blur-[80px]"></div>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 max-w-xl text-center space-y-8">
           {/* Floating Cards Graphic */}
           <div className="relative h-64 w-full mb-12 flex items-center justify-center">
              
              {/* Card 1: Growth */}
              <div className="absolute top-0 left-10 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl transform -rotate-6 animate-pulse" style={{animationDuration: '4s'}}>
                 <div className="flex items-center gap-2 mb-2">
                   <div className="p-1.5 bg-emerald-400/20 rounded-lg">
                     <Activity className="h-5 w-5 text-emerald-300" />
                   </div>
                   <div className="h-2 w-16 bg-white/20 rounded"></div>
                 </div>
                 <div className="h-16 w-32 flex items-end justify-between gap-1">
                    <div className="w-4 bg-emerald-400/40 rounded-t h-[40%]"></div>
                    <div className="w-4 bg-emerald-400/60 rounded-t h-[70%]"></div>
                    <div className="w-4 bg-emerald-400/80 rounded-t h-[50%]"></div>
                    <div className="w-4 bg-emerald-400 rounded-t h-[90%]"></div>
                 </div>
              </div>
              
              {/* Card 2: Security */}
              <div className="absolute top-4 right-12 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl transform rotate-3">
                 <ShieldCheck className="h-8 w-8 text-teal-300 mb-2" />
                 <div className="h-2 w-24 bg-white/20 rounded mb-2"></div>
                 <div className="h-2 w-20 bg-white/20 rounded"></div>
              </div>

              {/* Main Card: Dashboard */}
              <div className="relative p-6 bg-white/15 backdrop-blur-xl rounded-2xl border border-white/30 shadow-2xl mx-auto w-72">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg">
                       <Leaf className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="h-2.5 w-24 bg-white/90 rounded mb-1.5"></div>
                      <div className="h-2 w-16 bg-white/60 rounded"></div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                       <div className="h-2 w-1/3 bg-white/30 rounded"></div>
                       <div className="h-2 w-8 bg-emerald-300 rounded"></div>
                    </div>
                    <div className="h-2 w-full bg-white/20 rounded"></div>
                    <div className="h-2 w-full bg-white/20 rounded"></div>
                    <div className="h-24 w-full bg-gradient-to-t from-emerald-500/20 to-transparent rounded border border-white/10 mt-2"></div>
                  </div>
              </div>
           </div>

           <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
             Sustainable Growth,<br/>
             <span className="text-emerald-400">Simplified.</span>
           </h2>
           
           <p className="text-lg text-emerald-100/80 leading-relaxed">
             "ALOit Consultants has transformed how we manage our global supply chain. The nBuits platform is intuitive, powerful, and scalable."
           </p>

           <div className="pt-4 flex items-center justify-center gap-4">
              <div className="flex -space-x-3">
                 <img className="h-10 w-10 rounded-full border-2 border-brand-900" src="https://picsum.photos/id/10/200/200" alt="User 1" />
                 <img className="h-10 w-10 rounded-full border-2 border-brand-900" src="https://picsum.photos/id/11/200/200" alt="User 2" />
                 <img className="h-10 w-10 rounded-full border-2 border-brand-900" src="https://picsum.photos/id/12/200/200" alt="User 3" />
                 <div className="h-10 w-10 rounded-full border-2 border-brand-900 bg-brand-800 flex items-center justify-center text-xs font-medium text-white">
                   +2k
                 </div>
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-white">Trusted by Leaders</p>
                <p className="text-xs text-emerald-200">Join 2,000+ companies</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}