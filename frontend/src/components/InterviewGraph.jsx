import { motion } from "motion/react";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts';

function CustomTooltip({ active, payload }) {
    if (active && payload?.length) {
        return (
            <div className='rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-xs text-white shadow-lg'>
                <p className="mb-0.5 text-neutral-400">{payload[0]?.payload?.skill}</p>
                <p className="font-semibold text-white">{payload[0]?.value}%</p>

            </div>
        )
    }
}
function RadarCard({ title, data, color, index }) {
    return (

        <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 + index * 0.1 }}
            whileHover={{ y: -4 }}
            className='min-w-0 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-white shadow-[0_4px_18px_rgba(22,34,60,.08)] transition hover:border-neutral-600 hover:shadow-[0_10px_28px_rgba(0,0,0,.16)] md:p-5'>
            <div className='mb-1 flex items-start justify-between gap-3'>
                <div>
                    <h3 className='text-sm font-semibold text-white'>{title.split(' (')[0]}</h3>
                    <p className='mt-1 text-xs text-neutral-400'>{title.match(/\((.*)\)/)?.[1] ?? 0} sessions</p>
                </div>
                <span className='h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white/10' style={{ backgroundColor: color }} />
            </div>
            <div className='relative mt-3 h-[220px] w-full min-w-0 rounded-lg border border-neutral-800 bg-black px-1 py-1'>
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                    <RadarChart data={data} cx="50%" cy="50%" outerRadius="68%">
                        <PolarGrid stroke="#3f3f46" gridType="circle" />
                        <PolarAngleAxis dataKey="skill"
                            tick={{ fill: "#d4d4d8", fontSize: 10, fontWeight: 500 }} />
                        <Radar
                            name={title}
                            dataKey="score"
                            stroke={color}
                            fill={color}
                            fillOpacity={0.15}
                            strokeWidth={2}
                            dot={{ r: 2.5, fill: color, strokeWidth: 0 }} />
                        <Tooltip content={<CustomTooltip/>}/>
                    </RadarChart>
                </ResponsiveContainer>
                {!data?.length && <div className="pointer-events-none absolute inset-0 flex items-center justify-center"><span className="rounded-md border border-neutral-700 bg-neutral-950/90 px-3 py-2 text-xs text-neutral-300">Complete an interview to see your results.</span></div>}
            </div>

        </motion.div>

    )
}

function InterviewGraph({ technicalData, hrData, technicalCount, hrCount }) {
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4'>
            <RadarCard title={`Technical Interviews (${technicalCount})`}
                data={technicalData} color="#f5f5f5" index={0}
            />
            <RadarCard title={`HR Interviews (${hrCount})`}
                data={hrData} color="#a3a3a3" index={1}
            />

        </div>
    )
}

export default InterviewGraph
