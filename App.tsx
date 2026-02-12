
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Bell, 
  Search, 
  Menu, 
  X, 
  User, 
  Settings, 
  LogOut,
  Plus,
  Users,
  Calendar,
  Bed,
  DollarSign
} from 'lucide-react';
import { NAV_ITEMS } from './constants';
import StatCard from './components/StatCard';
import ActivityChart from './components/ActivityChart';
import PatientTable from './components/PatientTable';
import ClinicalAssistant from './components/ClinicalAssistant';

const Sidebar = ({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (o: boolean) => void }) => {
  const location = useLocation();
  
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      <aside className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-100 z-40 transform transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Plus className="w-6 h-6 rotate-45" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800 text-lg tracking-tight">MedPulse</h1>
              <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">Health Systems</p>
            </div>
          </div>

          <nav className="flex-1 px-4 mt-4">
            <div className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group ${
                    location.pathname === item.path 
                    ? 'bg-blue-50 text-blue-600 shadow-sm shadow-blue-500/10' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <span className={`${location.pathname === item.path ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-slate-50">
              <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Account</p>
              <div className="space-y-1">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-all">
                  <Settings className="w-5 h-5 text-slate-400" />
                  Settings
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-50 transition-all">
                  <LogOut className="w-5 h-5 text-rose-400" />
                  Sign Out
                </button>
              </div>
            </div>
          </nav>

          <div className="p-4 m-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <User className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-slate-800 truncate">Dr. Helena Vance</p>
                <p className="text-[10px] text-slate-500">Chief Medical Officer</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

const DashboardHome = () => (
  <div className="space-y-8 animate-in fade-in duration-700">
    {/* Stats Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard 
        title="Total Patients" 
        value="1,284" 
        change="+12%" 
        trend="up" 
        icon={<Users className="w-6 h-6" />} 
      />
      <StatCard 
        title="Appointments" 
        value="42" 
        change="+8%" 
        trend="up" 
        icon={<Calendar className="w-6 h-6" />} 
      />
      <StatCard 
        title="Available Beds" 
        value="14" 
        change="-2%" 
        trend="down" 
        icon={<Bed className="w-6 h-6" />} 
      />
      <StatCard 
        title="Daily Revenue" 
        value="$12,850" 
        change="+24%" 
        trend="up" 
        icon={<DollarSign className="w-6 h-6" />} 
      />
    </div>

    {/* Main Content Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <ActivityChart />
        <PatientTable />
      </div>
      
      <div className="space-y-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6">Staff on Duty</h3>
          <div className="space-y-4">
            {[
              { name: 'Dr. James Smith', role: 'Emergency', status: 'In Surgery' },
              { name: 'Dr. Sarah Wilson', role: 'Pediatrics', status: 'Available' },
              { name: 'Nurse Clara Lee', role: 'General Ward', status: 'Available' },
              { name: 'Dr. Mike Ross', role: 'Neurology', status: 'On Break' }
            ].map((staff, i) => (
              <div key={i} className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center font-bold text-slate-600 text-xs">
                    {staff.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{staff.name}</p>
                    <p className="text-[10px] text-slate-500 font-medium">{staff.role}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${
                  staff.status === 'Available' ? 'bg-emerald-50 text-emerald-600' : 
                  staff.status === 'In Surgery' ? 'bg-rose-50 text-rose-600' : 
                  'bg-slate-100 text-slate-500'
                }`}>
                  {staff.status}
                </span>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-bold rounded-xl transition-colors">
            View All Staff
          </button>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl shadow-xl shadow-blue-500/20 text-white relative overflow-hidden group">
          <div className="absolute -right-8 -bottom-8 bg-white/10 w-32 h-32 rounded-full transition-transform group-hover:scale-125 duration-500"></div>
          <h3 className="font-bold text-lg mb-2 relative z-10">AI Bed Manager</h3>
          <p className="text-blue-100 text-sm mb-4 relative z-10">System predicts 92% occupancy by 6:00 PM today. Consider early discharge for stable patients.</p>
          <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-4 py-2 rounded-lg text-xs font-bold transition-all relative z-10">
            View Discharge List
          </button>
        </div>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        
        <main className="flex-1 lg:ml-64 transition-all duration-300">
          <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between z-30">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <Menu className="w-6 h-6 text-slate-600" />
              </button>
              <div className="hidden md:flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 w-80 group focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
                <Search className="w-4 h-4 text-slate-400 group-focus-within:text-blue-500" />
                <input 
                  type="text" 
                  placeholder="Search records, doctors, patients..." 
                  className="bg-transparent border-none text-sm focus:outline-none w-full text-slate-700"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="relative p-2 text-slate-500 hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="w-px h-6 bg-slate-200 mx-2 hidden sm:block"></div>
              <div className="hidden sm:flex flex-col items-end">
                <p className="text-xs font-bold text-slate-800">Hospital Admin</p>
                <p className="text-[10px] text-slate-500 font-medium">St. Mary Memorial</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold overflow-hidden shadow-sm">
                <img src="https://picsum.photos/seed/doctor/100/100" alt="Avatar" className="w-full h-full object-cover" />
              </div>
            </div>
          </header>

          <div className="p-6 md:p-8 max-w-[1600px] mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-800 tracking-tight">System Dashboard</h2>
              <p className="text-slate-500 mt-1">Welcome back, Helena. Here's what's happening today at St. Mary.</p>
            </div>

            <Routes>
              <Route path="/" element={<DashboardHome />} />
              <Route path="/patients" element={<div className="bg-white p-12 rounded-2xl border-2 border-dashed border-slate-200 text-center">
                <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="font-bold text-slate-800">Full Patient Module</h3>
                <p className="text-slate-500 text-sm mt-2">Extended patient directory, history, and records management.</p>
              </div>} />
              <Route path="/appointments" element={<div className="bg-white p-12 rounded-2xl border-2 border-dashed border-slate-200 text-center">
                <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="font-bold text-slate-800">Scheduler</h3>
                <p className="text-slate-500 text-sm mt-2">Comprehensive appointment calendar and doctor availability tracking.</p>
              </div>} />
              {/* Fallback for other routes */}
              <Route path="*" element={<DashboardHome />} />
            </Routes>
          </div>
        </main>

        {/* AI Assistant Tool */}
        <ClinicalAssistant />
      </div>
    </Router>
  );
};

export default App;
