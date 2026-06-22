import { motion } from 'motion/react';
import { Send, Plane } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-32 bg-white relative overflow-hidden" id="try">
      <div className="absolute -z-10 w-[600px] h-[600px] bg-blue-200 rounded-full blur-[100px] opacity-30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="max-w-4xl mx-auto px-10 relative z-10 text-center space-y-8">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="space-y-8"
        >
          <div className="w-20 h-20 bg-[#229ED9] rounded-3xl flex items-center justify-center text-white mx-auto shadow-xl shadow-blue-100">
             <Send size={36} className="-ml-1" />
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.1]">
            Готов собрать план <br className="hidden md:block"/> поездки за 2 минуты?
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Перестань копить ссылки в «Избранном». Кинь их нашему боту и получи нормальный маршрут. Первые 3 поездки — за наш счёт.
          </p>
          <a href="#" className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-full font-bold text-xl transition-all hover:scale-105 shadow-xl shadow-orange-200 mt-4">
             <Plane size={24} />
             Попробовать в Telegram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
