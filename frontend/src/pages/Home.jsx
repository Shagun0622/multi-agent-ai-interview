import React, { useState } from 'react'
import { GiArtificialHive } from 'react-icons/gi'
import { FiArrowRight, FiBarChart2, FiCheck, FiFileText, FiMap, FiMic, FiTarget } from 'react-icons/fi'
import LoginModel from '../components/LoginModel'
import dashboard from '../assets/image.png'

const features = [
    { icon: <FiFileText />, title: 'Build a stronger resume', desc: 'Create an ATS-friendly resume and get a clearer view of where your profile can improve.' },
    { icon: <FiTarget />, title: 'Know your resume score', desc: 'Review strengths, gaps, missing skills, and practical recommendations from your resume analysis.' },
    { icon: <FiMic />, title: 'Practice for the real thing', desc: 'Run technical or HR interview sessions tailored to your target role and resume.' },
    { icon: <FiBarChart2 />, title: 'Learn from every answer', desc: 'See your performance, review feedback, and track your interview history over time.' },
    { icon: <FiMap />, title: 'Follow a focused roadmap', desc: 'Turn your goals into a structured learning plan with clear modules and milestones.' },
]

function Home({ setUser }) {
    const [showLogin, setShowLogin] = useState(false)

    return (
        <div className="min-h-screen overflow-x-hidden bg-white text-[#17202f]">
            <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
                <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
                    <a href="#top" className="flex items-center gap-2.5" aria-label="FresherAI home">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white shadow-sm"><GiArtificialHive size={20} /></span>
                        <span className="text-base font-bold tracking-tight">FresherAI</span>
                    </a>
                    <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 sm:flex">
                        <a className="transition hover:text-slate-950" href="#features">Features</a>
                        <a className="transition hover:text-slate-950" href="#how-it-works">How it works</a>
                    </div>
                    <button onClick={() => setShowLogin(true)} className="inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                        Log in <FiArrowRight size={15} />
                    </button>
                </nav>
            </header>

            <main id="top">
                <section className="relative overflow-hidden bg-[#f7f8fc] px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(15,23,42,0.055),transparent_68%)]" />
                    <div className="relative mx-auto max-w-5xl text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-black" /> Your interview preparation workspace
                        </div>
                        <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-5xl md:text-6xl">
                            Show up to your next interview <span className="font-script text-slate-500">ready.</span>
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                            Build a stronger resume, practice role-specific interviews, and turn feedback into a plan you can follow.
                        </p>
                        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                            <button onClick={() => setShowLogin(true)} className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white shadow-[0_5px_16px_rgba(0,0,0,.15)] hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                                Start preparing <FiArrowRight size={16} />
                            </button>
                            <a href="#features" className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:border-slate-400 hover:bg-slate-50">
                                Explore features
                            </a>
                        </div>

                        <div className="mx-auto mt-14 max-w-5xl text-left sm:mt-16">
                            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_28px_80px_rgba(28,35,60,.13)]">
                                <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-5">
                                    <div className="flex items-center gap-2">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700"><FiBarChart2 size={15} /></span>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-800">Your preparation workspace</p>
                                            <p className="hidden text-[11px] text-slate-500 sm:block">A clear view of your progress and practice</p>
                                        </div>
                                    </div>
                                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-600 sm:text-xs">Personalized practice</span>
                                </div>
                                <img src={dashboard} alt="FresherAI interview preparation dashboard preview" className="block h-auto w-full object-cover object-top grayscale" />
                            </div>
                            <p className="mt-3 text-center text-xs text-slate-500">Resume tools, interview practice, and progress tracking in one place.</p>
                        </div>
                    </div>
                </section>

                <section id="features" className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24">
                    <div className="mx-auto max-w-6xl">
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[.16em] text-neutral-600">One workspace, clear next steps</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-[-.035em] text-slate-950 sm:text-4xl">Prepare with a little more direction.</h2>
                            <p className="mt-4 text-base leading-7 text-slate-600">Bring your resume, practice, and learning goals together so each step helps you move forward.</p>
                        </div>
                        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {features.map((feature) => (
                                <article key={feature.title} className="rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-[0_12px_30px_rgba(31,41,75,.07)] sm:p-6">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100 text-neutral-800">{React.cloneElement(feature.icon, { size: 19, strokeWidth: 1.8 })}</span>
                                    <h3 className="mt-5 text-base font-semibold text-slate-900">{feature.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{feature.desc}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="how-it-works" className="scroll-mt-20 border-y border-slate-200 bg-[#f7f8fc] px-5 py-20 sm:px-8 sm:py-24">
                    <div className="mx-auto max-w-6xl">
                        <div className="text-center">
                            <p className="text-xs font-bold uppercase tracking-[.16em] text-neutral-600">A practical way to prepare</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-[-.035em] text-slate-950 sm:text-4xl">From preparation to progress.</h2>
                        </div>
                        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
                            {[
                                ['01', 'Set your direction', 'Build or analyze your resume and choose the role you want to prepare for.'],
                                ['02', 'Practice with purpose', 'Run a role-specific interview and work through questions in a focused session.'],
                                ['03', 'Use your feedback', 'Review your report and follow a learning roadmap built around your next steps.'],
                            ].map(([number, title, description]) => (
                                <div key={number} className="flex gap-4">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-800">{number}</span>
                                    <div><h3 className="text-base font-semibold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="px-5 py-16 sm:px-8 sm:py-20">
                    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-2xl bg-slate-950 px-6 py-9 text-white sm:flex-row sm:items-center sm:px-10 sm:py-10">
                        <div>
                            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Make your next practice count.</h2>
                            <p className="mt-2 text-sm leading-6 text-slate-300">Start with your resume, your target role, and a plan to improve.</p>
                        </div>
                        <button onClick={() => setShowLogin(true)} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-neutral-100">
                            Start preparing <FiArrowRight size={16} />
                        </button>
                    </div>
                </section>
            </main>

            <footer className="border-t border-slate-200 bg-white px-5 py-7 sm:px-8">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
                    <a href="#top" className="flex items-center gap-2 text-sm font-bold text-slate-800"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black text-white"><GiArtificialHive size={16} /></span>FresherAI</a>
                    <p className="text-xs text-slate-500">© {new Date().getFullYear()} Fresher.AI · All rights reserved</p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-slate-500"><FiCheck className="text-slate-600" size={14} /> Prepare with confidence</p>
                </div>
            </footer>
            {showLogin && <LoginModel onClose={() => setShowLogin(false)} setUser={setUser} />}
        </div>
    )
}

export default Home
