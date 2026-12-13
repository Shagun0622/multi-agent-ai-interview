import { useRef } from 'react'
import { motion } from "motion/react"
import { FiArrowLeft, FiAward, FiCheck, FiTarget, FiTrendingUp, FiX } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import DownloadBtn from '../resume/DownloadBtn'
import { WorkspaceNavToggle } from '../WorkspaceShell'
function Step3report({ report, user, setUser }) {
  const navigate = useNavigate()
  const reportRef = useRef(null)
  return (
    <div className='min-h-screen bg-[#f7f7f7] flex items-center justify-center md:p-5'>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
        <div className='border-b border-slate-200 px-5 py-5 sm:px-8 sm:py-6 flex items-center justify-between'>

          <div>
            <div className="flex items-center gap-2">
            <WorkspaceNavToggle />
            <div onClick={() => navigate("/dashboard")} className='inline-flex items-center gap-2 text-white rounded-full border border-black/20 bg-black px-3 py-1.5 cursor-pointer'>
              <FiArrowLeft size={14} />
            <span className='text-xs text-white'>Back</span>

            </div>
            </div>

            <h1 className='text-2xl font-bold text-black mt-2'>Interview Report</h1>

            <p className='text-sm mb-3 text-slate-500 mt-1.5'>
              A summary of your interview performance and feedback.
            </p>

            <DownloadBtn
              docRef={reportRef}
              user={user}
              setUser={setUser}
            />
          </div>

          <div className='hidden md:flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5'>
            <FiAward className="text-slate-600" size={16} />

            <span className='text-sm text-slate-700'>Completed</span>
          </div>

        </div>


        <div className='p-5 sm:p-8' ref={reportRef}>
          <div className='grid gap-4 md:grid-cols-3'>
            <div className='rounded-xl bg-white border border-slate-200 p-5'>

              <div className='w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center'>
                <FiTarget size={18} />
              </div>

              <p className='mt-5 text-xs font-medium text-slate-500'>Overall score</p>

              <h2 className='mt-2 text-4xl font-semibold tracking-tight text-slate-950'>
                {report.overallScore}

                <span className='text-lg text-slate-500'>/100</span>
              </h2>


            </div>

            <div className='rounded-xl bg-white border border-slate-200 p-5'>
              <div className='w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center'>
                <FiTrendingUp size={18} />
              </div>

              <p className='mt-5 text-xs font-medium text-slate-500'>Questions</p>

              <h2 className='mt-2 text-4xl font-semibold tracking-tight text-slate-950'>{report.questions.length}</h2>
            </div>


            <div className='rounded-xl bg-white border border-slate-200 p-5'>
              <div className='w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center'>
                <FiAward size={18} />
              </div>

              <p className='mt-5 text-xs font-medium text-slate-500'>Status</p>

              <h2 className='mt-2 text-3xl font-semibold tracking-tight text-slate-950'>Completed</h2>
            </div>


          </div>

          <div className='mt-5 rounded-xl bg-white border border-slate-200 p-5 sm:p-6'>
            <h3 className="text-base font-semibold text-slate-900">
              Interview Summary
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              {report.summary}
            </p>

          </div>

          <div className='grid lg:grid-cols-2 gap-5 mt-6'>

            <div className='rounded-xl bg-white border border-slate-200 p-5 sm:p-6'>

              <div className='flex items-center gap-2.5'>
                <div className='w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center'>
                  <FiTrendingUp className='text-slate-700' size={16} />
                </div>
                <h2 className="text-base font-semibold text-slate-900">
                  Strengths
                </h2>
              </div>

              <div className='mt-5 space-y-3'>
                {report.strengths?.length >0 ? (
                  report.strengths?.map((s)=>(
                    <div key={s} className='flex items-start gap-3 rounded-lg bg-slate-50 border border-slate-200 p-3.5'>
                      <div className='w-6 h-6 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0 text-xs'><FiCheck size={14}/></div>

                      <p className='text-sm text-slate-700 leading-6'>{s}</p>
                      </div>
                  ))

                ):(
                  <p className="text-slate-500 text-sm">
                      No strengths were returned for this interview.
                    </p>
                )}
              </div>



            </div>


           <div className='rounded-xl bg-white border border-slate-200 p-5 sm:p-6'>

              <div className='flex items-center gap-2.5'>
                <div className='w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center'>
                  <FiX className='text-slate-700' size={16} />
                </div>
                <h2 className="text-base font-semibold text-slate-900">
                  Areas to Improve
                </h2>
              </div>

              <div className='mt-5 space-y-3'>
                {report.weaknesses?.length >0 ? (
                  report.weaknesses?.map((s)=>(
                    <div key={s} className='flex items-start gap-3 rounded-lg bg-slate-50 border border-slate-200 p-3.5'>
                      <div className='w-6 h-6 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center flex-shrink-0 text-xs'>!</div>

                      <p className='text-sm text-slate-700 leading-6'>{s}</p>
                      </div>
                  ))

                ):(
                  <p className="text-slate-500 text-sm">
                      No areas for improvement were returned for this interview.
                    </p>
                )}
              </div>



            </div>
          </div>

          <div className='mt-5 rounded-xl bg-white border border-slate-200 p-5 sm:p-6'>
          <h3 className="text-base font-semibold text-slate-900">
                Recommendations
              </h3>


              <div className='mt-5 space-y-3'>
                {
                  report.recommendations?.length > 0 ? (
                    report.recommendations?.map((r, i)=>(
                      <div key={i} className='flex items-start gap-3.5 rounded-lg border border-slate-200 bg-slate-50 p-4'>
                        <div className='w-7 h-7 rounded-full bg-black text-white flex items-center justify-center font-semibold flex-shrink-0 text-sm'>{i+1}</div>
                        <p className='text-sm text-slate-700 leading-6'>{r}</p>
                        </div>
                    ))

                  ):(
                    <p className="text-slate-500 text-sm">
                    No recommendations available.</p>
                  )
                }
              </div>
          </div>


          <div className='mt-8'>
             <h3 className="text-xl font-bold text-black mb-5">
                Question Wise Analysis
              </h3>

              <div className='space-y-5'>
                {report.questions?.map((item,index)=>(
                  <div key={index} className='rounded-xl bg-white border border-slate-200 p-5 sm:p-6'>
                    <div>
                      <span className='text-[11px] font-semibold uppercase tracking-widest text-slate-500'>
                        Question {index+1}

                      </span>
                      <h4 className='mt-2.5 text-base font-semibold text-slate-900 leading-7'>{item.question}</h4>
                    </div>

                    <div className='mt-6'>
                      <p className='text-[11px] font-semibold uppercase tracking-widest text-slate-500'>Your answer</p>
                      <p className='mt-2.5 text-sm leading-6 text-slate-700'>
                        {item.userAnswer || "No answer submitted"}
                      </p>
                    </div>

                    <div className='grid md:grid-cols-4 gap-3.5 mt-6'>
                      <div className='rounded-lg border border-slate-200 bg-slate-50 p-3.5'>
                      <p className='text-xs text-slate-500'>Score</p>
                      <h5 className='mt-2 text-xl font-semibold text-slate-950'>
                        {item.feedback?.score ?? 0}
                      </h5>
                      
                      </div>

                      <div className='rounded-lg border border-slate-200 bg-slate-50 p-3.5'>
                      <p className='text-xs text-slate-500'>Clarity</p>
                      <h5 className='mt-2 text-xl font-semibold text-slate-950'>
                        {item.feedback?.clarity ?? 0}
                      </h5>
                      
                      </div>

                      <div className='rounded-lg border border-slate-200 bg-slate-50 p-3.5'>
                      <p className='text-xs text-slate-500'>Relevance</p>
                      <h5 className='mt-2 text-xl font-semibold text-slate-950'>
                        {item.feedback?.relevance ?? 0}
                      </h5>
                      
                      </div>

                      <div className='rounded-lg border border-slate-200 bg-slate-50 p-3.5'>
                      <p className='text-xs text-slate-500'>Communication</p>
                      <h5 className='mt-2 text-xl font-semibold text-slate-950'>
                        {item.feedback?.communication ?? 0}
                      </h5>
                      
                      </div>
                    </div>

                    <div className='mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4'>
                    <p className='text-[11px] font-semibold uppercase tracking-widest text-slate-500'>Feedback</p>
                    <p className='mt-2.5 text-sm leading-6 text-slate-700'>{item.feedback?.feedback ||
                          "No feedback available."}</p>
                    </div>


                    {item.feedback?.improvements?.length > 0 && (
                      <div className='mt-6'>
                         <h5 className="text-sm font-semibold text-slate-900">
                          Suggested Improvements
                        </h5>
                        <div className='mt-3.5 space-y-2.5'>
                          {item.feedback?.improvements?.map((item, i)=>(
                            <div key={i} className='rounded-lg border border-slate-200 bg-slate-50 p-3.5'>
                              <p className='text-sm text-slate-700'>
                               • {item}
                              </p>
                            </div>
                          ))}
                        </div>

                      </div>
                    )}

                  </div>
                ))}
              </div>
          </div>

        </div>

      </motion.div>
    </div>
  )
}

export default Step3report
