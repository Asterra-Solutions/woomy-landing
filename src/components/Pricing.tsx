import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function Pricing() {
  return (
    <section className="py-24 bg-[#F0F4F8]" id="pricing">
      <div className="max-w-7xl mx-auto px-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900">Начни бесплатно</h2>
          <p className="text-xl text-slate-600">
            Никаких привязок карт. Тестируй бесплатно, плати если зайдёт.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Tier */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-blue-600 rounded-[40px] space-y-6 text-white shadow-xl shadow-blue-100 flex flex-col"
          >
            <div>
              <h3 className="font-bold text-sm uppercase tracking-wider opacity-80 mb-2">Бесплатно</h3>
              <div className="text-4xl font-black">0 ₸</div>
            </div>
            
            <ul className="space-y-4 flex-1">
              {["3 генерации маршрута бесплатно", "Базовая группировка мест", "Районы и геометки", "Интеграция с Телеграмом"].map((item, i) => (
                <li key={i} className="flex gap-3 text-white/90 text-sm font-medium">
                  <CheckCircle2 className="text-white shrink-0" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            
            <a href="#try" className="w-full py-4 bg-white text-blue-600 rounded-full font-bold text-center text-sm shadow-sm transition-transform hover:scale-105 block">
              Начать бесплатно
            </a>
          </motion.div>

          {/* Premium Tier */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-xl flex flex-col relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl uppercase tracking-wider">
              Выбор путешественников
            </div>
            
            <div className="mb-6">
              <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 mb-2">Пакеты и поштучно</h3>
              <div className="text-4xl font-black text-slate-900">от 1 990 ₸ <span className="text-lg text-slate-500 font-normal">/ поездка</span></div>
            </div>
            
            <ul className="space-y-4 flex-1">
              {[
                "Покупка маршрутов поштучно", 
                "Выгодные пакеты на несколько поездок",
                "Расчёт точного бюджета", 
                "Информация по визам и документам", 
                "Экспорт маршрута в удобные форматы",
                "Архив поездок без ограничений",
                "Оплата Звездами в Телеграме"
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-700 text-sm font-medium">
                  <CheckCircle2 className="text-orange-500 shrink-0" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            
            <a href="#try" className="w-full py-4 bg-[#229ED9] hover:bg-[#1C88BD] text-white font-bold text-center rounded-full text-sm shadow-sm transition-transform hover:scale-105 mt-6 block">
              Купить пакет
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
