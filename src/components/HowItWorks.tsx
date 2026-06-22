import { motion } from 'motion/react';
import { Search, Map, Send } from 'lucide-react';

const steps = [
  {
    icon: Send,
    title: "Отправь ссылки",
    description: "Скинь боту ролик из соцсетей, ссылку на статью или просто текстовую идею.",
    color: "text-purple-600",
    bg: "bg-purple-100"
  },
  {
    icon: Search,
    title: "Нейросеть проанализирует",
    description: "Мы достаём геометки, названия мест, цены и советы по транспорту из твоего контента.",
    color: "text-blue-600",
    bg: "bg-blue-100"
  },
  {
    icon: Map,
    title: "Получи план",
    description: "Готово! У тебя продуманный маршрут по дням, карта и бюджет. Можно сразу ехать.",
    color: "text-emerald-600",
    bg: "bg-emerald-100"
  }
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-white py-20 px-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Как это работает</h2>
          <p className="text-lg text-slate-500">
            Никаких сложных таблиц, просто очень умный алгоритм, который сделает всю скучную работу за тебя.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 md:gap-6 relative">
          {/* Dashed Route Line connecting blocks horizontaly (Desktop) */}
          <div className="hidden md:block absolute top-[44px] left-[16%] right-[16%] border-t-[3px] border-dashed border-slate-200 -z-0"></div>
          
          {/* Dashed Route Line for Mobile */}
          <div className="md:hidden absolute top-10 bottom-20 left-1/2 -translate-x-1/2 border-l-[3px] border-dashed border-slate-200 -z-0"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center space-y-6"
            >
              <div className={`w-24 h-24 rounded-3xl ${step.bg} ${step.color} flex items-center justify-center shadow-lg border-[6px] border-white`}>
                <step.icon size={40} />
              </div>
              <div className="bg-white/80 p-6 rounded-3xl">
                <h3 className="font-bold text-slate-800 text-lg mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
