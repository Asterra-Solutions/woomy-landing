import { motion } from 'motion/react';
import { Plane, ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="pt-36 pb-20 px-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8 grid-cols-2">
      <div className="flex-1 text-center lg:text-left space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >          
          <h1 className="text-5xl lg:text-6xl font-black leading-[1.1] text-slate-900">
            Сохраняешь видео и <br className="hidden lg:block"/> посты про <span className="text-blue-600">отдых?</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Мы превратим их в готовую поездку. Перешли боту видео из соцсетей, ссылки и скриншоты. Он сам вытащит места, раскидает их по дням и посчитает бюджет. Никаких таблиц и путаницы в заметках.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start">
            <a href="#try" className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg shadow-orange-200 transition-colors">
              <Plane size={20} />
              Запустить в Телеграме
            </a>
            <div className="text-sm text-slate-400 font-medium text-left">
              Первые 3 маршрута <br/> бесплатно
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="flex-1 relative w-full max-w-md lg:max-w-none flex justify-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="absolute -z-10 w-[400px] h-[400px] bg-blue-200 rounded-full blur-[80px] opacity-40"></div>
        <div className="w-[320px] bg-[#E4EBEF] rounded-[40px] shadow-2xl border-8 border-slate-900 flex flex-col h-[500px] relative overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-3 bg-white relative z-10 shrink-0">
            <div className="w-8 h-8 bg-[#229ED9] rounded-full flex items-center justify-center text-white">
               <Plane size={16} />
            </div>
            <div className="font-bold text-sm text-slate-900">Woomy</div>
          </div>
          
          {/* Chat Pattern Background (optional, but color is fine for now) */}
          <div className="absolute inset-0 top-14 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 relative z-10 flex flex-col justify-end pb-6">
            <div className="flex justify-end">
              <div className="bg-[#EEFFDE] p-3 rounded-2xl rounded-tr-none text-xs max-w-[85%] shadow-sm text-slate-800 border border-[#c1d9ad]">
                Смотри, какой ресторан!
                <div className="text-[#005c4b] underline mt-1 break-all line-clamp-1 opacity-80 decoration-[#005c4b]/30">tiktok.com/@travel/video...</div>
              </div>
            </div>
            
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none text-xs max-w-[90%] shadow-sm space-y-2 text-slate-800 border border-slate-100">
                <p>✨ Нашел 4 места из видео. Вот план:</p>
                <div className="space-y-1 text-[10px] text-slate-600">
                  <p>📍 Omoide Yokocho</p>
                  <p>☕️ Reissue Cafe (латте-арт)</p>
                  <p>🍜 Ichiran Ramen</p>
                  <p>🏙️ Shibuya Sky</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-3 rounded-xl border border-blue-100 text-[10px] text-blue-900 shadow-sm max-w-[95%] w-full self-center">
              <div className="font-bold text-sm mb-1">🎌 Токио: Готовый маршрут!</div>
              <div className="flex justify-between items-end">
                <div className="space-y-0.5 opacity-80">
                  <div>📍 4 локации</div>
                  <div>💰 Бюджет: 60 000 ₸</div>
                  <div>🗺️ Открыть на карте</div>
                </div>
              </div>
              <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold w-full py-2.5 rounded-lg flex items-center justify-center gap-1 text-[11px] mt-3 transition-colors">
                Смотреть подробный план <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
