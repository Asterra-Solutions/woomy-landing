import { motion } from 'motion/react';
import featureMap from '../assets/images/feature_map_1782114970130.jpg';
import featureBudget from '../assets/images/feature_budget_1782114987882.jpg';
import featurePlanning from '../assets/images/feature_planning_1782115008772.jpg';

const features = [
  {
    image: featureMap,
    title: "Логичные маршруты и карта",
    description: "Бот группирует локации по районам, чтобы вы не катались из конца в конец города. Каждое место сопровождается ссылкой на карту, чтобы легко ориентироваться."
  },
  {
    image: featureBudget,
    title: "Примерный бюджет",
    description: "Считаем средний чек кафе, билеты и транспорт, чтобы не было сюрпризов во время отдыха."
  },
  {
    image: featurePlanning,
    title: "Всё для поездки в одном месте",
    description: "Напомним про документы, симкарты, страховку, правила въезда и сохраним план в удобном архиве в мессенджере."
  }
];

export function Features() {
  return (
    <section className="bg-[#F8FAFC] py-24 px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Не просто текст, а <span className="text-blue-600">готовый план поездки</span></h2>
          <p className="text-xl text-slate-600">
            Мы проектировали бота для тех, кому нужен чёткий, практичный план, а не пространные рассуждения о красотах архитектуры.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Dashed Line connecting the feature blocks */}
          <div className="absolute left-[31px] md:left-1/2 top-10 bottom-10 w-[2px] border-l-4 border-dashed border-blue-200 md:-translate-x-[1px] md:z-auto z-0"></div>

          <div className="space-y-16">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-16 ${
                  idx % 2 !== 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Number / Route Pin */}
                <div className="absolute left-0 top-6 md:top-1/2 md:-translate-y-1/2 md:left-1/2 md:-translate-x-1/2 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-black text-3xl border-[6px] border-white shadow-xl z-20">
                  {idx + 1}
                </div>

                {/* Image Side */}
                <div className="flex-1 w-full pl-20 md:pl-0 z-10">
                  <div className={`p-2 bg-white rounded-[40px] shadow-sm transform transition-transform duration-500 hover:scale-105 ${idx % 2 === 0 ? 'md:rotate-2 hover:rotate-0' : 'md:-rotate-2 hover:rotate-0'}`}>
                     <img src={feature.image} alt={feature.title} className="w-full h-auto aspect-square object-cover rounded-[32px]" />
                  </div>
                </div>

                {/* Text Side */}
                <div className="flex-1 w-full pl-20 md:pl-0 z-10">
                  <div className={`bg-white p-8 md:p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 relative`}>
                    <div className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-t border-r border-slate-100 hidden md:block ${idx % 2 !== 0 ? 'right-[-8px] rotate-45' : 'left-[-8px] -rotate-135'}`}></div>
                    <h3 className="font-bold text-2xl md:text-3xl text-slate-900 mb-4">{feature.title}</h3>
                    <p className="text-slate-600 text-lg leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
