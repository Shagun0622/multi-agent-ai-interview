import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from "motion/react"
import { FiPlus } from 'react-icons/fi'
import { useEffect } from 'react'
import { getAllInterviews } from '../apis/interview.api'
import Statbox from '../components/Statbox'
import InterviewGraph from '../components/InterviewGraph'
import { WorkspaceNavToggle } from '../components/WorkspaceShell'

function Dashboard({ user }) {
  const [stats, setStats] = useState({

    totalInterviews: 0,

    totalQuestions: 0,

    completed: 0,

    averageScore: 0,

  });

  const [technicalData, setTechnicalData] = useState([]);

  const [hrData, setHrData] = useState([]);

  const [technicalCount, setTechnicalCount] = useState(0);

  const [hrCount, setHrCount] = useState(0);

  const navigate = useNavigate()

  useEffect(() => {

    const fetchInterviews = async () => {
      const response = await getAllInterviews()
      setStats(response.stats)
      setTechnicalData(response.technicalData)
      setHrData(response.hrData)
      setTechnicalCount(response.technicalCount)
      setHrCount(response.hrCount)
    }

    fetchInterviews()

  }, [])

  return (
      <div className='min-h-screen bg-[#f7f7f7] font-sans text-slate-900'>
      <motion.main className="min-w-0 min-h-screen px-4 py-5 sm:px-6 md:px-8 md:py-8">

        {/* top Area */}
        <div className='flex items-center justify-between mb-6 md:mb-8'>
          <div className='flex items-center gap-2.5'>

            <WorkspaceNavToggle />

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <p className='text-xs font-medium text-slate-500 mb-1'>Your workspace</p>

              <h2 className='text-xl md:text-2xl font-semibold tracking-tight text-slate-950'>Welcome back, {user?.name?.split(" ")[0]}</h2>



            </motion.div>



          </div>
          <button onClick={() => navigate("/interview")} className="hidden items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800 sm:inline-flex">
            <FiPlus size={16} /> New interview
          </button>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4'>

          <Statbox
            label="Total Interviews"

            value={stats?.totalInterviews}

            subHighlight="All Time"

            sub="Interviews Created"

            index={0}
          />

          <Statbox

            label="Questions Solved"

            value={stats?.totalQuestions}

            subHighlight="Answered"

            sub="Across All Interviews"

            index={1}

          />



          <Statbox

            label="Completed"

            value={stats?.completed}

            subHighlight={`${stats?.totalInterviews || 0} Total`}

            sub="Interviews Finished"

            index={2}

          />



          <Statbox

            label="Average Score"

            value={`${Math.round(stats?.averageScore || 0)}/100`}

            subHighlight="Completed Only"

            sub="Average Performance"

            index={3}

          />


        </div>

        <motion.div  
        initial={{ opacity: 0 }}

          animate={{ opacity: 1 }}

          transition={{ duration: 0.4, delay: 0.3 }}

          className="mt-9 mb-4 md:mt-11 md:mb-5">

            <p className='text-neutral-500 text-[10px] font-semibold uppercase tracking-[.14em] mb-1.5'>
            Performance</p>

            <h3 className='text-slate-950 font-semibold text-lg tracking-tight'>Interview history</h3>
            <p className='mt-1 text-sm text-slate-500'>A view of your practice across technical and HR interviews.</p>

        </motion.div>

        

          <InterviewGraph
          technicalData={technicalData}
          technicalCount={technicalCount}
          hrData={hrData}
          hrCount={hrCount}
          />
        

      </motion.main>



    </div>
  )
}

export default Dashboard
