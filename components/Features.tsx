import React from 'react';
import { motion } from 'framer-motion';
import { Translations } from '../types';
import { ICONS as IconsMap } from '../constants';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Database, Globe, Layers } from 'lucide-react';

// P2: About H Labs
export const AboutSection: React.FC<{ t: Translations }> = ({ t }) => {
  return (
    <section id="about" className="py-32 bg-black relative border-b border-gray-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-12 gap-12 items-start">
           <div className="md:col-span-5">
              <span className="text-brand-cyan font-mono text-sm tracking-widest">01 / IDENTITY</span>
              <h2 className="text-5xl font-bold text-white mt-4 mb-6">{t.about.title}</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">{t.about.description}</p>
              
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-gray-900 rounded border border-gray-800 text-brand-gold font-mono text-sm">
                 <div className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
                 {t.about.history}
              </div>
           </div>
           
           <div className="md:col-span-7 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {t.about.items.map((item, i) => {
                const Icon = IconsMap[item.icon as keyof typeof IconsMap] || IconsMap.Globe;
                return (
                  <motion.div 
                    key={i}
                    className="p-6 rounded-xl border border-white/10 bg-gradient-to-b from-gray-900 to-black hover:border-brand-cyan/50 transition-all group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center mb-6 text-brand-cyan group-hover:scale-110 transition-transform">
                      <Icon size={24} />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-gray-400 text-sm mb-4 h-10">{item.description}</p>
                    <div className="pt-4 border-t border-gray-800">
                       <span className="text-xs font-mono text-brand-gold">{item.details}</span>
                    </div>
                  </motion.div>
                )
              })}
           </div>
        </div>
      </div>
    </section>
  );
};

// P3 & P4: Incubation
export const IncubationSection: React.FC<{ t: Translations }> = ({ t }) => {
  return (
    <section id="incubation" className="py-32 bg-brand-dark relative overflow-hidden">
      {/* Tech Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="text-brand-cyan font-mono text-sm tracking-widest">02 / SERVICE LOGIC</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-4">{t.incubation.title}</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">{t.incubation.subtitle}</p>
        </div>

        {/* Process Steps Table-like Grid */}
        <div className="grid md:grid-cols-4 gap-4 mb-24">
          {t.incubation.steps.map((step, i) => (
            <motion.div 
              key={step.id}
              className="relative group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
            >
              <div className="h-full bg-gray-900/50 backdrop-blur border border-gray-800 hover:border-brand-cyan transition-colors p-6 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                   <h3 className="text-xl font-bold text-white">{step.title}</h3>
                   <span className="text-4xl font-black text-white/5 group-hover:text-brand-cyan/20 transition-colors">{step.id}</span>
                </div>
                
                <div className="mb-6 flex-grow">
                   <h4 className="text-xs font-mono text-gray-500 uppercase mb-3">Core Tasks</h4>
                   <ul className="space-y-2">
                     {step.tasks.map((task, idx) => (
                       <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                         <div className="w-1 h-1 bg-brand-cyan rounded-full" />
                         {task}
                       </li>
                     ))}
                   </ul>
                </div>
                
                <div className="pt-4 border-t border-gray-800 bg-black/20 -mx-6 -mb-6 p-6">
                   <h4 className="text-xs font-mono text-brand-gold uppercase mb-2">Deliverables</h4>
                   <div className="flex flex-wrap gap-2">
                      {step.deliverables.map((d, idx) => (
                         <span key={idx} className="text-xs border border-gray-700 rounded px-2 py-1 text-gray-400">{d}</span>
                      ))}
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="border-t border-gray-800 pt-20">
           <h3 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
              <Zap className="text-brand-cyan" /> {t.incubation.techTitle}
           </h3>
           <div className="grid md:grid-cols-3 gap-8">
              {t.incubation.techStack.map((stack, i) => {
                 const Icon = IconsMap[stack.icon as keyof typeof IconsMap] || IconsMap.Code;
                 return (
                    <div key={i} className="bg-black border border-gray-800 p-8 rounded-xl relative overflow-hidden group hover:border-brand-cyan/30 transition-colors">
                       <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                          <Icon size={100} />
                       </div>
                       <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                          <Icon className="text-brand-cyan" size={20} />
                          {stack.title}
                       </h4>
                       <div className="space-y-4 relative z-10">
                          {stack.items.map((item, idx) => (
                             <div key={idx} className="flex items-center justify-between p-3 bg-gray-900 rounded border border-gray-800">
                                <span className="text-sm font-mono text-gray-300">{item}</span>
                                <CheckCircle2 size={14} className="text-green-500" />
                             </div>
                          ))}
                       </div>
                    </div>
                 )
              })}
           </div>
        </div>
      </div>
    </section>
  );
};

// P10: Competencies
export const CompetenciesSection: React.FC<{ t: Translations }> = ({ t }) => {
   return (
      <section className="py-24 bg-gray-900 border-t border-black">
         <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h2 className="text-3xl font-bold text-center mb-16">{t.competencies.title}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
               {t.competencies.items.map((item, i) => (
                  <motion.div 
                     key={i}
                     className="bg-black p-8 text-center border-t-4 border-brand-cyan hover:shadow-2xl hover:shadow-brand-cyan/10 transition-all"
                     whileHover={{ y: -5 }}
                  >
                     <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                     <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>
   )
}