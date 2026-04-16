import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  BookOpen, 
  Dumbbell, 
  DollarSign, 
  GraduationCap, 
  Video, 
  Moon, 
  Brain, 
  Printer,
  TrendingUp,
  Users
} from 'lucide-react';
import { scheduleData } from './data/schedule';
import { Category } from './types';

const categoryIcons: Record<Category, any> = {
  Mind: Brain,
  German: BookOpen,
  Body: Dumbbell,
  Money: DollarSign,
  Academic: GraduationCap,
  Content: Video,
  Sleep: Moon,
  Teaching: Users
};

const categoryColors: Record<Category, string> = {
  Mind: 'bg-orange-100 text-orange-700 border-orange-200',
  German: 'bg-blue-100 text-blue-700 border-blue-200',
  Body: 'bg-red-100 text-red-700 border-red-200',
  Money: 'bg-green-100 text-green-700 border-green-200',
  Academic: 'bg-purple-100 text-purple-700 border-purple-200',
  Content: 'bg-rose-100 text-rose-700 border-rose-200',
  Sleep: 'bg-slate-100 text-slate-700 border-slate-200',
  Teaching: 'bg-indigo-100 text-indigo-700 border-indigo-200'
};

export default function App() {
  const [activeDay, setActiveDay] = useState<string>(scheduleData[0].id);

  const currentDay = scheduleData.find(d => d.id === activeDay) || scheduleData[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100">
      {/* Main UI (Hidden during print) */}
      <div className="no-print max-w-4xl mx-auto px-4 py-8 md:py-12">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-blue-600 font-bold tracking-wider text-xs uppercase mb-2"
            >
              <TrendingUp size={16} />
              The Empire Blueprint
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black tracking-tight text-slate-900"
            >
              Master Your Time.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-3 text-slate-500 max-w-lg leading-relaxed"
            >
              A high-performance routine designed for engineering excellence, 
              financial freedom, and linguistic mastery.
            </motion.p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePrint}
            className="flex items-center gap-2 bg-white border border-slate-200 px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all text-slate-700 font-medium"
          >
            <Printer size={18} />
            Print Schedule
          </motion.button>
        </header>

        {/* Day Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {scheduleData.map((day) => (
            <button
              key={day.id}
              onClick={() => setActiveDay(day.id)}
              className={`
                px-5 py-2.5 rounded-xl font-semibold transition-all duration-200
                ${activeDay === day.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-105' 
                  : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'}
              `}
            >
              {day.name}
            </button>
          ))}
        </div>

        {/* Active Day Content */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-8 md:p-10 border-b border-slate-50 bg-slate-50/50">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="text-blue-600" size={20} />
              <h2 className="text-2xl font-bold text-slate-900">{currentDay.fullName}</h2>
            </div>
            <p className="text-slate-500 font-medium">{currentDay.subtitle}</p>
          </div>

          <div className="p-6 md:p-10">
            <div className="space-y-0 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-100">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDay}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-8"
                >
                  {currentDay.items.map((item, idx) => {
                    const Icon = categoryIcons[item.category];
                    return (
                      <div key={idx} className="relative pl-10 group">
                        {/* Timeline Dot */}
                        <div 
                          className="absolute left-0 top-1.5 w-[23px] h-[23px] rounded-full border-4 border-white shadow-sm z-10 transition-transform group-hover:scale-110"
                          style={{ backgroundColor: item.dotColor }}
                        />
                        
                        <div className="flex flex-col md:flex-row md:items-start gap-4">
                          <div className="min-w-[140px]">
                            <div className="flex items-center gap-1.5 text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-1">
                              <Clock size={12} />
                              {item.time}
                            </div>
                            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold uppercase tracking-tight ${categoryColors[item.category]}`}>
                              <Icon size={12} />
                              {item.category}
                            </div>
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                              {item.title}
                            </h3>
                            <p className="text-slate-600 leading-relaxed text-[15px]">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Stats Footer */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">German</div>
            <div className="text-2xl font-black text-slate-900">21h<span className="text-sm font-normal text-slate-400 ml-1">/wk</span></div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Money</div>
            <div className="text-2xl font-black text-slate-900">8h<span className="text-sm font-normal text-slate-400 ml-1">/wk</span></div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Academic</div>
            <div className="text-2xl font-black text-slate-900">14h<span className="text-sm font-normal text-slate-400 ml-1">/wk</span></div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Content</div>
            <div className="text-2xl font-black text-slate-900">6h<span className="text-sm font-normal text-slate-400 ml-1">/wk</span></div>
          </div>
        </div>
      </div>

      {/* Printable Version (Visible only during print) */}
      <div className="print-only p-8 bg-white text-black">
        <div className="flex justify-between items-center mb-10 border-b-2 border-black pb-6">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter">Empire Blueprint</h1>
            <p className="text-sm font-bold text-slate-600">7-Day High Performance Schedule</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold uppercase tracking-widest">Target: $20k / TestDaF Mastery</p>
            <p className="text-xs text-slate-500 italic">"Discipline is the bridge between goals and accomplishment."</p>
          </div>
        </div>

        {scheduleData.map((day, dayIdx) => (
          <div key={day.id} className={`mb-12 ${dayIdx % 2 === 1 ? 'page-break' : ''}`}>
            <div className="flex items-center gap-4 mb-6 border-l-8 border-black pl-4">
              <h2 className="text-2xl font-black uppercase tracking-tight">{day.fullName}</h2>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {day.items.map((item, itemIdx) => (
                <div key={itemIdx} className="flex gap-6 border-b border-slate-100 pb-4 last:border-0">
                  <div className="min-w-[100px] text-xs font-black uppercase tracking-tighter">
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-black uppercase border border-black px-1.5 py-0.5">
                        {item.category}
                      </span>
                      <h3 className="text-sm font-bold uppercase tracking-tight">{item.title}</h3>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-700">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-10 pt-6 border-t-2 border-black grid grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-[10px] font-bold uppercase">German</p>
            <p className="text-xl font-black">21h/wk</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase">Money</p>
            <p className="text-xl font-black">8h/wk</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase">Academic</p>
            <p className="text-xl font-black">14h/wk</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase">Content</p>
            <p className="text-xl font-black">6h/wk</p>
          </div>
        </div>
      </div>
    </div>
  );
}

