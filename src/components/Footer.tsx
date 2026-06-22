import { Plane } from 'lucide-react';

export function Footer() {
  return (
    <footer className="px-10 py-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 bg-white mt-auto">
      <div className="text-[10px] text-slate-400 font-medium md:max-w-md text-center md:text-left">
        Сделано для современных путешественников. Поддержка виз, цен и локаций в СНГ и мире. © {new Date().getFullYear()} TapTravel.
      </div>
      <div className="flex gap-4">
        <a href="#" className="text-[10px] font-bold text-slate-600 hover:text-blue-600 transition-colors">@TapTravelBot</a>
        <a href="#" className="text-[10px] font-bold text-slate-600 uppercase tracking-widest hover:text-blue-600 transition-colors">Privacy</a>
        <a href="#" className="text-[10px] font-bold text-slate-600 uppercase tracking-widest hover:text-blue-600 transition-colors">Terms</a>
      </div>
    </footer>
  );
}
