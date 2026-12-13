import { motion } from "motion/react";
import { FiCheckCircle, FiClock, FiMap, FiTarget, FiX } from 'react-icons/fi';
import ModuleCard from './ModuleCard';
function RoadmapResult({roadmap, onClear}) {
  return (
    <motion.div 
    initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}>

        <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
         className='relative overflow-hidden bg-white border border-slate-200 rounded-2xl p-5 mb-5 shadow-sm sm:p-6'>

            <div className='relative flex items-start justify-between mb-4'>

                <div>
                    <p className='text-[10px] font-semibold text-slate-500 tracking-[.14em] uppercase mb-1'>Learning roadmap</p>
                    <h2 className='text-xl font-semibold tracking-tight text-slate-950'>{roadmap.title}</h2>
                    <p className='text-sm text-slate-600 mt-1'>
                    Target compensation: <span className="text-slate-900 font-medium">{roadmap.targetPackage}</span>
                    </p>
                </div>
                <button onClick={onClear} aria-label="Close roadmap" className='text-slate-400 hover:text-black transition-colors mt-0.5'>
                <FiX size={16}/></button>
            </div>

            <div className='relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3'>
                {[
            { icon: FiTarget,      label: "Difficulty", value: roadmap.level },
            { icon: FiClock,       label: "Duration",   value: roadmap.duration },
            { icon: FiCheckCircle, label: "Modules",    value: `${roadmap.modules.length} topics` },
          ].map(({icon:Icon , label , value})=>(
            <div key={label} className='rounded-lg p-3 bg-slate-50 border border-slate-200'>
                <div className='flex items-center gap-1.5 mb-1'>
                    <Icon size={13} className="text-slate-500"/>
                    <span className='text-xs text-slate-500'>{label}</span>
                    </div>
                    <p className='text-sm font-semibold text-slate-900'>{value}</p>

            </div>
          ))}
            </div>

        </motion.div>

        <div className='mb-4'>
            <p className='text-xs text-slate-500 font-semibold uppercase tracking-[.12em] mb-3 flex items-center gap-2'>
            <FiMap size={12}/> Learning Modules </p>
            <div className='flex flex-col gap-2'>
                {
                    roadmap.modules.map((m,i)=>(
                        <ModuleCard key={m.title} mod={m} index={i}/>
                    ))
                }
            </div>
        </div>
      
    </motion.div>
  )
}

export default RoadmapResult
