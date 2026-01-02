import React from 'react';
import { motion } from 'framer-motion';
import { Translations } from '../types';
import { Network, Star, Zap, BarChart3, PieChart, Users, Radio, Globe2, CreditCard } from 'lucide-react';
import { PieChart as RePie, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

// P5, P6, P7: Media
export const MediaEcosystem: React.FC<{ t: Translations }> = ({ t }) => {
  return (
    <section id="media" className="py-32 bg-brand-dark relative overflow-hidden">
       <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-blue-900/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="md:flex justify-between items-end mb-20">
           <div>
              <span className="text-brand-cyan font-mono text-sm tracking-widest">03 / INFLUENCE</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">{t.media.title}</h2>
           </div>
           <p className="text-gray-400 text-lg max-w-md mt-6 md:mt-0">{t.media.subtitle}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-16">
           {t.media.stats.map((stat, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-lg text-center backdrop-blur-sm">
                 <div className="text-3xl md:text-4xl font-black text-brand-cyan mb-2">{stat.value}</div>
                 <div className="text-xs md:text-sm text-gray-400 uppercase tracking-widest">{stat.label}</div>
              </div>
           ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
           {/* KOL Academy Card */}
           <motion.div 
             className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-10 rounded-2xl relative overflow-hidden group"
             whileHover={{ scale: 1.01 }}
           >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                 <Users size={120} />
              </div>
              <div className="flex items-center gap-4 mb-8">
                 <div className="w-12 h-12 bg-brand-gold/20 rounded-full flex items-center justify-center text-brand-gold">
                    <Star size={24} fill="currentColor" />
                 </div>
                 <h3 className="text-2xl font-bold text-white">{t.media.kol.title}</h3>
              </div>
              <ul className="space-y-6 relative z-10">
                 {t.media.kol.features.map((feat, i) => (
                    <li key={i} className="flex gap-4">
                       <span className="text-brand-gold font-mono">0{i+1}</span>
                       <p className="text-gray-300 text-sm">{feat}</p>
                    </li>
                 ))}
              </ul>
           </motion.div>

           {/* Brand Ops Card */}
           <motion.div 
             className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-10 rounded-2xl relative overflow-hidden group"
             whileHover={{ scale: 1.01 }}
           >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                 <Radio size={120} />
              </div>
              <div className="flex items-center gap-4 mb-8">
                 <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400">
                    <Globe2 size={24} />
                 </div>
                 <h3 className="text-2xl font-bold text-white">{t.media.brand.title}</h3>
              </div>
              <ul className="space-y-6 relative z-10">
                 {t.media.brand.features.map((feat, i) => (
                    <li key={i} className="flex gap-4">
                       <span className="text-blue-400 font-mono">0{i+1}</span>
                       <p className="text-gray-300 text-sm">{feat}</p>
                    </li>
                 ))}
              </ul>
           </motion.div>
        </div>
      </div>
    </section>
  );
};

// P8, P9: Capital & Membership
export const CapitalSection: React.FC<{ t: Translations }> = ({ t }) => {
  return (
    <section id="capital" className="py-32 bg-black relative">
       <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-24">
             <span className="text-brand-gold font-mono text-sm tracking-widest">04 / WEALTH & ACCESS</span>
             <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">{t.capital.title}</h2>
          </div>

          {/* Fund Section */}
          <div className="bg-gray-900/30 border border-gray-800 rounded-3xl p-8 md:p-12 mb-24 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-yellow-400" />
             <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                   <h3 className="text-3xl font-bold text-white mb-4">{t.capital.fund.title}</h3>
                   <p className="text-gray-400 mb-8 leading-relaxed">{t.capital.fund.desc}</p>
                   
                   <div className="space-y-4">
                      <h4 className="font-mono text-sm text-gray-500 uppercase tracking-widest mb-6">{t.capital.fund.modelName}</h4>
                      {t.capital.fund.allocation.map((item, i) => (
                         <div key={i} className="flex items-center justify-between p-4 bg-black rounded-lg border border-gray-800">
                            <div className="flex items-center gap-3">
                               <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                               <div>
                                  <div className="text-white font-bold">{item.name}</div>
                                  <div className="text-xs text-gray-500">{item.desc}</div>
                               </div>
                            </div>
                            <div className="text-xl font-mono font-bold" style={{ color: item.color }}>{item.value}%</div>
                         </div>
                      ))}
                   </div>
                </div>

                <div className="h-[300px] w-full relative">
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                         <div className="text-xs text-gray-500 uppercase">Total Size</div>
                         <div className="text-3xl font-bold text-white">$5M</div>
                      </div>
                   </div>
                   <ResponsiveContainer width="100%" height="100%">
                      <RePie>
                         <Pie
                            data={t.capital.fund.allocation as any[]}
                            innerRadius={100}
                            outerRadius={140}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                            cornerRadius={4}
                         >
                            {t.capital.fund.allocation.map((entry, index) => (
                               <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                         </Pie>
                         <Tooltip 
                           contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                           itemStyle={{ color: '#fff' }}
                         />
                      </RePie>
                   </ResponsiveContainer>
                </div>
             </div>
          </div>

          {/* Membership Cards */}
          <div>
             <div className="text-center mb-16">
                <h3 className="text-3xl font-bold text-white mb-4">{t.capital.nexus.title}</h3>
                <p className="text-gray-400">{t.capital.nexus.desc}</p>
             </div>

             <div className="grid md:grid-cols-3 gap-8 perspective-[1000px]">
                {t.capital.nexus.tiers.map((tier, i) => (
                   <motion.div 
                     key={i}
                     className={`group relative h-[450px] rounded-2xl p-8 flex flex-col justify-between border transition-all duration-500 overflow-hidden transform-gpu
                        ${tier.color === 'blue' ? 'bg-gradient-to-b from-blue-900 to-black border-blue-500/30' : ''}
                        ${tier.color === 'gold' ? 'bg-gradient-to-b from-yellow-900 to-black border-yellow-500/30' : ''}
                        ${tier.color === 'black' ? 'bg-gradient-to-b from-gray-900 to-black border-gray-700' : ''}
                     `}
                     whileHover={{ rotateY: 5, scale: 1.02, zIndex: 10 }}
                   >
                      {/* Card Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                      <div className="relative z-10">
                         <div className="flex justify-between items-start mb-2">
                            <CreditCard className={`
                               ${tier.color === 'blue' ? 'text-blue-400' : ''}
                               ${tier.color === 'gold' ? 'text-yellow-400' : ''}
                               ${tier.color === 'black' ? 'text-white' : ''}
                            `} size={32} />
                            <span className="font-mono text-xs opacity-50 tracking-widest">{tier.subName}</span>
                         </div>
                         <h4 className={`text-3xl font-black uppercase tracking-widest mt-8 mb-2
                            ${tier.color === 'blue' ? 'text-blue-500' : ''}
                            ${tier.color === 'gold' ? 'text-yellow-500' : ''}
                            ${tier.color === 'black' ? 'text-white' : ''}
                         `}>{tier.name}</h4>
                         <p className="text-xs text-gray-400 uppercase tracking-wider mb-8 border-b border-white/10 pb-4">
                            For: {tier.audience}
                         </p>

                         <ul className="space-y-4">
                            {tier.features.map((feat, idx) => (
                               <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                                  <Zap size={14} className={`mt-1 shrink-0
                                     ${tier.color === 'blue' ? 'text-blue-400' : ''}
                                     ${tier.color === 'gold' ? 'text-yellow-400' : ''}
                                     ${tier.color === 'black' ? 'text-white' : ''}
                                  `} />
                                  {feat}
                               </li>
                            ))}
                         </ul>
                      </div>

                      <div className="text-center mt-8">
                         <button className={`w-full py-3 text-xs font-bold uppercase tracking-widest rounded transition-colors
                            ${tier.color === 'blue' ? 'bg-blue-900/50 text-blue-300 hover:bg-blue-500 hover:text-white' : ''}
                            ${tier.color === 'gold' ? 'bg-yellow-900/50 text-yellow-300 hover:bg-yellow-500 hover:text-black' : ''}
                            ${tier.color === 'black' ? 'bg-gray-800 text-gray-300 hover:bg-white hover:text-black' : ''}
                         `}>
                            Inquire
                         </button>
                      </div>
                   </motion.div>
                ))}
             </div>
          </div>
       </div>
    </section>
  );
};