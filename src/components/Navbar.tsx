import { motion } from 'motion/react';
import { Plane } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F0F4F8]/80 backdrop-blur-md border-b border-transparent">
      <div className="max-w-7xl mx-auto px-10 py-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <Plane size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-blue-900">Woomy</span>
          </div>
          <div className="flex items-center gap-4">
             <a href="#how" className="text-slate-500 hover:text-slate-800 font-medium text-sm hidden sm:block">Как это работает</a>
             <a href="#pricing" className="text-slate-500 hover:text-slate-800 font-medium text-sm hidden sm:block">Тарифы</a>
             <a href="#try" className="bg-[#229ED9] hover:bg-[#1C88BD] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors flex items-center gap-2">
               Попробовать
             </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
