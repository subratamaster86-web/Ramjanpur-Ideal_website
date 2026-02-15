
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AppProvider, useApp } from './store';
import { UserRole } from './types';
import Login from './pages/Login';
import PublicHome from './pages/PublicHome';
import Dashboard from './pages/Dashboard';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import { Volume2, Home, Calendar, CreditCard, FileText, Bell, LogOut, User as UserIcon, X } from 'lucide-react';

const AuthenticatedLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, notices, setCurrentUser } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  
  if (!currentUser) return <Navigate to="/login" />;

  // Roles that use the Mobile App look (Students & Teachers)
  const isAppRole = currentUser.role === UserRole.STUDENT || currentUser.role === UserRole.TEACHER;

  return (
    <div className="flex h-screen bg-slate-100 font-['Hind_Siliguri']">
      {/* Sidebar is ONLY for Admin roles */}
      {!isAppRole && <Sidebar />}
      
      <div className={`flex-1 flex flex-col overflow-hidden ${isAppRole ? 'bg-slate-200' : ''}`}>
        {/* Navbar is ONLY for Admin roles */}
        {!isAppRole && <Navbar />}
        
        {!isAppRole && (
          <div className="bg-slate-900 text-white h-10 flex items-center overflow-hidden relative z-30 border-b border-white/5 shrink-0">
             <div className="bg-rose-600 h-full px-4 flex items-center font-black text-[10px] uppercase tracking-widest z-10 shadow-xl whitespace-nowrap">
                <Volume2 size={14} className="mr-2" /> সর্বশেষ আপডেট:
             </div>
             <div className="flex-1 overflow-hidden">
                <div className="animate-marquee py-2">
                   {notices.length > 0 ? notices.map((n, i) => (
                     <span key={i} className="mx-10 font-bold text-xs">
                        <span className="text-indigo-400 mr-2">★</span> {n.title} — {n.date}
                     </span>
                   )) : (
                     <span className="mx-10 font-bold text-xs">অ্যাডমিন প্যানেলে স্বাগতম।</span>
                   )}
                </div>
             </div>
          </div>
        )}

        <main className={`flex-1 overflow-x-hidden overflow-y-auto ${isAppRole ? 'p-0 sm:p-10 flex justify-center items-center h-full' : 'p-4 md:p-8'}`}>
          <div className={`${isAppRole ? 'w-full max-w-[420px] h-full sm:h-[850px] bg-white sm:shadow-[0_0_80px_rgba(0,0,0,0.15)] sm:rounded-[60px] sm:border-[12px] sm:border-slate-900 relative overflow-hidden flex flex-col shadow-2xl' : 'w-full max-w-[1600px] mx-auto'}`}>
            {isAppRole && (
              <div className="bg-indigo-600 text-white p-6 pt-12 rounded-b-[40px] shadow-lg relative shrink-0">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center font-black text-xl border border-white/10">
                      {currentUser.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-[10px] text-indigo-200 font-bold uppercase tracking-widest">সুপ্রভাত,</p>
                      <h4 className="font-black text-sm">{currentUser.nameBn || currentUser.name}</h4>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => setShowNotifications(!showNotifications)} className={`p-3 rounded-2xl transition-all relative ${showNotifications ? 'bg-white text-indigo-600' : 'bg-white/10'}`}>
                      <Bell size={18} />
                      {notices.length > 0 && <span className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-indigo-600"></span>}
                    </button>
                    <button onClick={() => setCurrentUser(null)} className="p-3 bg-white/10 text-white rounded-2xl hover:bg-rose-500 transition-all border border-white/10">
                      <LogOut size={18} />
                    </button>
                  </div>
                </div>

                {showNotifications && (
                  <div className="absolute top-full left-6 right-6 mt-4 bg-white text-slate-900 rounded-[32px] shadow-2xl z-50 border border-indigo-50 animate-in zoom-in-95 duration-300 overflow-hidden">
                    <div className="p-5 border-b border-slate-50 flex justify-between items-center bg-slate-50">
                      <span className="text-xs font-black uppercase tracking-widest text-indigo-600">নোটিশসমূহ</span>
                      <button onClick={() => setShowNotifications(false)} className="p-1 hover:bg-slate-200 rounded-lg text-slate-400"><X size={16}/></button>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notices.map(n => (
                        <div key={n.id} className="p-5 border-b border-slate-50 last:border-0 hover:bg-indigo-50/30">
                          <p className="text-[10px] font-bold text-slate-400 mb-1">{n.date}</p>
                          <p className="text-xs font-black leading-tight text-slate-800">{n.title}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className={`flex-1 ${isAppRole ? 'overflow-y-auto p-6 scrollbar-hide pb-28 bg-slate-50' : ''}`}>
               {children}
            </div>

            {isAppRole && (
              <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-slate-100 p-4 flex justify-around items-center px-8 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] rounded-t-[40px] z-40">
                <Link to="/dashboard" className="flex flex-col items-center space-y-1 text-indigo-600">
                  <div className="p-2 bg-indigo-50 rounded-xl"><Home size={20} /></div>
                  <span className="text-[10px] font-black uppercase">হোম</span>
                </Link>
                <Link to="/dashboard/attendance" className="flex flex-col items-center space-y-1 text-slate-400 hover:text-indigo-600">
                  <Calendar size={20} />
                  <span className="text-[10px] font-black uppercase">হাজিরা</span>
                </Link>
                <Link to="/dashboard/results" className="flex flex-col items-center space-y-1 text-slate-400 hover:text-indigo-600">
                  <FileText size={20} />
                  <span className="text-[10px] font-black uppercase">রেজাল্ট</span>
                </Link>
                <Link to="/dashboard/fees" className="flex flex-col items-center space-y-1 text-slate-400 hover:text-indigo-600">
                  <CreditCard size={20} />
                  <span className="text-[10px] font-black uppercase">ফি</span>
                </Link>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<PublicHome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard/*" element={<AuthenticatedLayout><Dashboard /></AuthenticatedLayout>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
};

export default App;
