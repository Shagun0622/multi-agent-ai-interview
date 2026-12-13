import { useNavigate } from 'react-router-dom'
import { motion } from "motion/react"
import { useState } from 'react'
import { FiAlertCircle, FiCheckCircle, FiTrendingUp, FiUploadCloud, FiUser, FiZap } from 'react-icons/fi'
import api from '../utils/axios'
import { useDispatch, useSelector } from 'react-redux'
import { setResume } from '../redux/resumeSlice'
import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts"
import { useCoins } from '../apis/user.api'
import { WorkspaceNavToggle } from '../components/WorkspaceShell'
const ScoreRing = ({ score }) => {
    const color = "#111111";
    return (
        <div className='relative flex items-center justify-center'>
            <RadialBarChart
                width={110}
                height={110}
                cx={55}
                cy={55}
                innerRadius={40}
                outerRadius={53}
                startAngle={90}
                endAngle={-270}
                data={[{ value: score, fill: color }]}
                barSize={8}
            >
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar background={{ fill: "#e5e7eb" }} dataKey="value" cornerRadius={8} />

            </RadialBarChart>

            <div className='absolute flex  items-center'>
                <span className='text-lg font-bold text-slate-950 leading-none'>{score}</span>
                <span className='text-[9px] text-slate-500 mt-0.5'>/100</span>
            </div>

        </div>
    )
}

const Tag = ({ text, color }) => {
    const styles = {
        purple: "bg-neutral-100 text-neutral-700 border-neutral-200",
        red: "bg-neutral-100 text-neutral-700 border-neutral-200",
        green: "bg-neutral-100 text-neutral-700 border-neutral-200",
        yellow: "bg-neutral-100 text-neutral-700 border-neutral-200",
    };
    return (
        <div className={`text-[10px] px-1.5 py-1 rounded-md border font-medium ${styles[color]}`}>
            {text}

        </div>
    )
}

const Navbar = ({ label }) => {
    const navigate = useNavigate()
    return (
        <motion.nav
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className='fixed inset-x-0 top-0 z-20 border-b border-black/8 bg-white/80 backdrop-blur-xl md:left-[var(--sidebar-width)]'>
            <div className='mx-auto flex h-12 max-w-7xl items-center gap-2 px-3 sm:px-5'>
                <WorkspaceNavToggle />
                <div onClick={() => navigate("/dashboard")}
                    className='flex cursor-pointer items-center gap-1.5'>
                    <span className='text-sm font-extrabold sm:text-base text-[#0A0A0A]'>FresherAI</span>
                    <span className='hidden rounded bg-black/5 px-1.5 py-0.5 text-[10px] text-black/50 sm:block'>{label}</span>
                </div>

            </div>

        </motion.nav>

    )
}

function Scorer({ user, setUser }) {
    const [file, setFile] = useState(null)
    const [loading, setLoading] = useState(false)
    const dispatch = useDispatch()
    const { resume } = useSelector((state) => state.resume)

    const uploadResume = async () => {
        if (!file) {
            alert("Please select a PDF")
        }
        try {
            setLoading(true)

            try {
                const coinResponse = await useCoins({ coins: 10, action: "resume-scorer" })
                setUser((prev) => ({
                    ...prev, interviewCoin: coinResponse?.interviewCoin,
                }))
            } catch (error) {
                setLoading(false)
                alert("Failed to use coins.")
                return;
            }

            const formData = new FormData()
            formData.append("resume", file)

            const response = await api.post("/api/resume/upload", formData)

            dispatch(setResume(response?.data?.data))
            setLoading(false)



        } catch (error) {
            console.log(error)
            alert("Upload failed")
            setLoading(false)
        }
    }
    // scorer section

    if (resume) return (
        <div className='min-h-screen bg-white text-[#0A0A0A]'>
            <Navbar label="Resume Scorer" />

            <section className='max-w-6xl mx-auto px-3 pt-18 sm:pt-20 pb-8 space-y-3.5'>
                {/* header */}
                <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                    <div>
                        <p className='text-[10px] text-slate-500 tracking-[.14em] font-semibold uppercase mb-1'>Resume analysis</p>
                        <h2 className='text-xl font-semibold tracking-tight text-slate-950'>{resume?.name}</h2>
                        <p className="mt-1 text-sm text-slate-600">A snapshot of your resume against the role suggested by the analysis.</p>

                    </div>
                    <button onClick={() => dispatch(setResume(null))}
                        className='text-xs font-medium text-slate-700 hover:text-black border border-slate-300 hover:border-black px-3 py-2 rounded-lg transition-colors'>Upload another resume</button>
                </div>

                {/* Score */}

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    className='relative overflow-hidden bg-white border border-slate-200 rounded-2xl p-5 flex flex-col items-center gap-5 sm:flex-row shadow-[0_4px_20px_rgba(0,0,0,0.045)]'>

                    <div className='relative'>
                        <ScoreRing score={resume?.score} />

                    </div>
                    <div className='relative'>
                        <p className='text-slate-500 text-xs mb-0.5'>Overall resume score</p>
                        <p className='text-lg sm:text-xl font-semibold mb-1.5 text-slate-950'>
                            {resume.score >= 75 ? "Strong" : resume.score >= 50 ? "Average" : "Needs Work"}
                        </p>
                        <div className='flex items-center gap-1.5'>
                            <FiUser className='text-slate-500 text-xs' />
                            <span className='text-xs text-slate-600'>Suggested role: {resume?.suggestedRole}</span>
                        </div>

                    </div>

                </motion.div >

                {/* Weaknesses & Strengths */}
                <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>


                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.07 }}
                        className='relative overflow-hidden bg-white border border-slate-200 rounded-xl p-5 shadow-sm'>
                        <div className='relative flex items-center gap-1.5 mb-2.5'>
                            <FiCheckCircle className='text-slate-600' size={15} />
                            <span className='text-sm font-semibold text-slate-900'>What’s working</span>
                        </div>



                        <div className='relative flex flex-wrap gap-1.5'>

                            {resume?.strengths?.length ? resume.strengths.map(s => <Tag key={s} text={s} color="green" />) : <p className="text-sm text-slate-500">No strengths were returned for this analysis.</p>}

                        </div>

                    </motion.div>


                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.07 }}
                        className='relative overflow-hidden bg-white border border-slate-200 rounded-xl p-5 shadow-sm'>
                        <div className='relative flex items-center gap-1.5 mb-2.5'>
                            <FiAlertCircle className='text-slate-600' size={15} />
                            <span className='text-sm font-semibold text-slate-900'>Areas to improve</span>
                        </div>

                        <div className='relative flex flex-wrap gap-1.5'>

                            {resume?.weaknesses?.length ? resume.weaknesses.map(s => <Tag key={s} text={s} color="yellow" />) : <p className="text-sm text-slate-500">No improvement areas were returned for this analysis.</p>}

                        </div>

                    </motion.div>

                </div>

                {/* Missing Skills */}

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.09 }}
                    className='relative overflow-hidden bg-white border border-slate-200 rounded-xl p-5 shadow-sm'>
                    <div className='relative flex items-center gap-1.5 mb-2.5'>
                        <FiZap className='text-slate-600' size={15} />
                        <span className='text-sm font-semibold text-slate-900'>Skills to consider adding</span>
                    </div>

                    <div className='relative flex flex-wrap gap-1.5'>

                        {resume?.missingSkills?.length ? resume.missingSkills.map(s => <Tag key={s} text={s} color="red" />) : <p className="text-sm text-slate-500">No missing skills were returned for this analysis.</p>}

                    </div>

                </motion.div>
                {/* Recommendations */}

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.12 }}
                    className='relative overflow-hidden bg-white border border-slate-200 rounded-xl p-5 shadow-sm'>
                    <div className='relative flex items-center gap-1.5 mb-2.5'>
                        <FiTrendingUp className='text-slate-600' size={15} />
                        <span className='text-sm font-semibold text-slate-900'>Recommended next steps</span>
                    </div>

                    <ol className='relative space-y-2'>
                        {resume?.recommendations?.length ? resume.recommendations.map((recommendation, index) => (
                            <li key={`${index}-${recommendation}`} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm leading-6 text-slate-700">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black text-xs font-semibold text-white">{index + 1}</span>
                                <span>{recommendation}</span>
                            </li>
                        )) : <li className="text-sm text-slate-500">No recommendations were returned for this analysis.</li>}
                    </ol>

                </motion.div>



            </section>

        </div>
    )
    //upload section
    return (
        <div className='min-h-screen bg-white text-[#0A0A0A]'>
            <Navbar label="Resume Scorer" />


            <section className='flex min-h-screen items-center justify-center px-3 pt-18 pb-6'>

                <motion.div
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    className='relative w-full max-w-md rounded-2xl overflow-hidden bg-white border border-slate-200 p-5 shadow-[0_12px_40px_rgba(0,0,0,.07)] sm:p-7'>

                    <p className='relative text-[10px] text-slate-500 tracking-[.14em] font-semibold uppercase mb-1.5'>Resume analysis</p>

                    <div className='relative w-full h-1 bg-slate-100 rounded-full mb-5'>
                        <div className='h-1 bg-black rounded-full w-1/2' /></div>

                    <h2 className='relative text-xl font-semibold tracking-tight mb-1 text-slate-950'>
                        Get a clearer view of your resume
                    </h2>
                    <p className='relative text-slate-600 text-sm leading-6 mb-5'>
                        Upload a PDF to review its score, strengths, and suggested improvements.
                    </p>


                    <label className={`relative flex flex-col items-center justify-center w-full h-40 sm:h-48 rounded-2xl border-2 border-dashed cursor-pointer transition-colors
              ${file
                            ? "border-black/50 bg-slate-50"
                            : "border-slate-300 bg-slate-50 hover:border-slate-500"
                        }`}>
                        <FiUploadCloud className={`text-4xl sm:text-5xl mb-2.5 ${file ? "text-black" : "text-slate-400"}`} />
                        <p className="text-sm font-medium text-slate-800">
                            {file ? file.name : "Click or drag PDF here"}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">PDF files only · Maximum 20 MB</p>

                        <input type='file'
                            accept='.pdf'
                            className='hidden'
                            onChange={(e) => setFile(e.target.files[0])}
                        />
                    </label>

                    <motion.button
                        whileHover={{ scale: 1.07 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={uploadResume}
                        disabled={!file || loading} className='relative mt-5 w-full h-11 rounded-lg font-semibold text-sm bg-black text-white hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all'>
                        {loading ? "Analyzing resume…" : "Analyze resume"}

                    </motion.button>



                </motion.div>
            </section>




        </div>
    )
}

export default Scorer
