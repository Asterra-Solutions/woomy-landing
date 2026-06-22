import { motion } from 'motion/react';
import { Users, Phone, Video } from 'lucide-react';

export function PainPoints() {
  return (
    <section className="py-24 bg-[#F0F4F8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Side: Copy */}
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-[1.1]">
              Узнаешь себя перед каждой поездкой?
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              В общих чатах — вечные споры. В «сохраненном» — сотни безымянных видео. А чтобы собрать всё это в рабочий план, приходится тратить выходные на таблицы. <br/><br/>Знакомо? Планирование должно вдохновлять, а не бесить.
            </p>
            
            <div className="pt-4 flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-pink-100 text-pink-700 font-bold rounded-full text-sm border border-pink-200">Беспорядок в ссылках</span>
              <span className="px-4 py-2 bg-orange-100 text-orange-700 font-bold rounded-full text-sm border border-orange-200">Жалко времени</span>
              <span className="px-4 py-2 bg-blue-100 text-blue-700 font-bold rounded-full text-sm border border-blue-200">Сложно договориться</span>
              <span className="px-4 py-2 bg-emerald-100 text-emerald-700 font-bold rounded-full text-sm border border-emerald-200">Страх не успеть</span>
            </div>
          </div>

          {/* Right Side: Group Chat Visual */}
          <div className="flex-1 w-full relative h-[550px] flex justify-center items-center">
            {/* Glow effect behind the chat */}
            <div className="absolute w-[400px] h-[400px] bg-blue-300 rounded-full blur-[80px] opacity-30"></div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-full max-w-[360px] bg-[#E4EBEF] rounded-[40px] border-8 border-slate-900 shadow-2xl h-[520px] flex flex-col relative overflow-hidden transform md:rotate-2 hover:rotate-0 transition-transform duration-500"
            >
              {/* Chat Header */}
              <div className="bg-white px-4 py-3 border-b border-slate-200 flex justify-between items-center z-10 shrink-0">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex justify-center items-center">
                       <Users size={20} className="text-blue-600" />
                    </div>
                    <div>
                       <div className="font-bold text-slate-900 text-sm">✈️ Japan 2026</div>
                       <div className="text-[10px] text-slate-500">3 участников, 2 онлайн</div>
                    </div>
                 </div>
                 <div className="flex gap-3 text-blue-500">
                    <Phone size={18} />
                    <Video size={18} />
                 </div>
              </div>

              {/* Chat Pattern */}
              <div className="absolute inset-0 top-14 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>

              {/* Chat Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 z-10 flex flex-col pt-4">
                
                {/* Date separator */}
                <div className="text-center mb-2">
                  <span className="bg-slate-200/80 text-slate-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Сегодня</span>
                </div>

                {/* Msg 1 */}
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="flex gap-2 max-w-[90%]">
                  <div className="w-8 h-8 rounded-full bg-pink-200 shrink-0 flex justify-center items-center text-pink-700 font-bold text-xs self-end mb-1">А</div>
                  <div className="bg-white p-3 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100 text-sm text-slate-800">
                    <div className="font-bold text-pink-500 text-[11px] mb-1">Аня</div>
                    Ребят, я скинула еще 10 видосов с местами! Надо все посмотреть! 🤩 
                    <div className="mt-2 flex gap-2">
                       <div className="h-16 w-12 bg-pink-50 flex items-center justify-center text-2xl rounded-xl border border-pink-100 shadow-sm shrink-0">🍣</div>
                       <div className="h-16 w-12 bg-blue-50 flex items-center justify-center text-2xl rounded-xl border border-blue-100 shadow-sm shrink-0">🏯</div>
                       <div className="h-16 w-12 bg-emerald-50 flex items-center justify-center text-2xl rounded-xl border border-emerald-100 shadow-sm shrink-0">🌸</div>
                    </div>
                  </div>
                </motion.div>

                {/* Msg 2 */}
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="flex gap-2 max-w-[90%] mt-2">
                  <div className="w-8 h-8 rounded-full bg-blue-200 shrink-0 flex justify-center items-center text-blue-700 font-bold text-xs self-end mb-1">М</div>
                  <div className="bg-white p-3 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100 text-sm text-slate-800">
                    <div className="font-bold text-blue-500 text-[11px] mb-1">Макс</div>
                    Ань, мы едем на 4 дня. У нас уже 50 локаций по всему городу. Мы физически не успеем это обойти 😅
                  </div>
                </motion.div>

                {/* Msg 3 */}
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.7 }} className="max-w-[85%] self-end mt-4">
                  <div className="bg-[#EEFFDE] p-3 rounded-2xl rounded-br-sm shadow-sm border border-[#c1d9ad] text-sm text-slate-800">
                    Опять каждый тянет в свою сторону...
                  </div>
                </motion.div>

                {/* Msg 4 */}
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1 }} className="max-w-[85%] self-end">
                  <div className="bg-[#EEFFDE] p-3 rounded-2xl rounded-br-sm shadow-sm border border-[#c1d9ad] text-sm text-slate-800">
                    Видимо, мне снова придется убить все выходные на таблицы в Excel 😭
                  </div>
                </motion.div>

              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
