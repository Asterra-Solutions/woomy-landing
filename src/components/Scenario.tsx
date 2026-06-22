import { motion } from 'motion/react';
import tokyoImage from '../assets/images/tokyo_travel_plan_1782114555422.jpg';

export function Scenario() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-10">
        <div className="bg-[#F0F4F8] rounded-[40px] p-8 md:p-16 border border-slate-100 overflow-hidden relative">
          <div className="flex flex-col lg:flex-row gap-12 items-center relative z-10">
            <div className="flex-1 space-y-6">
              <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider inline-block">Пример из жизни</span>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-[1.1]">
                Кинул 10 видео по Японии → получил план на 5 дней
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
                Собрались с друзьями в Токио. У каждого свои хотелки: один хочет рамэнную с медведями, другой — Диснейленд, третий — музей искусства. Просто перешлите всё боту.
              </p>
              
              <ul className="space-y-4">
                {["Бот уберёт дубликаты", "Разделит локации по веткам метро", "Подскажет, где купить проездной"].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-slate-700 font-medium"
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-3 h-3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
            
            <div className="flex-1 w-full flex justify-center">
               <img src={tokyoImage} alt="План поездки" className="rounded-3xl shadow-2xl object-cover border-8 border-white transform rotate-2 hover:rotate-0 transition-transform duration-300 w-full max-w-md aspect-[4/3]"/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
