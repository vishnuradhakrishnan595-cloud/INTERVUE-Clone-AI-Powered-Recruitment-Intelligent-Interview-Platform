
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BarChart3, BriefcaseBusiness,
  Check, ChevronDown, ChevronRight, Menu, X, Sparkles,
  Users, BrainCircuit, Target, Clock3, TrendingUp,
  Search, Bell, CircleCheck, Video, ShieldCheck,
  MessageSquare, ClipboardCheck, Zap, Play, Star,
  GraduationCap, Building2, Layers3
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const features = [
  {
    icon: BrainCircuit,
    tag: 'AI TECHNOLOGY',
    title: 'Intelligent candidate screening',
    text: 'Analyze candidate profiles, identify relevant skills, and discover the right talent with AI-assisted screening.'
  },
  {
    icon: Video,
    tag: 'INTERVIEW EXPERIENCE',
    title: 'Human-like interview practice',
    text: 'Prepare candidates with realistic interview experiences, interactive questions, and structured feedback.'
  },
  {
    icon: BarChart3,
    tag: 'PERFORMANCE INSIGHTS',
    title: 'From conversations to insights',
    text: 'Turn interview performance into measurable insights with evaluation scores and detailed reports.'
  }
];

const roles = [
  { icon: Users, title: 'Candidates', text: 'Explore opportunities and manage your applications.' },
  { icon: BriefcaseBusiness, title: 'Recruiters', text: 'Create jobs, review applications, and shortlist talent.' },
  { icon: BrainCircuit, title: 'Interviewers', text: 'Conduct interviews and evaluate candidate performance.' },
  { icon: ShieldCheck, title: 'Administrators', text: 'Manage companies, teams, and platform activity.' }
];

const stats = [
  { label: 'Total interviews', value: '38', change: '+12%' },
  { label: 'Average score', value: '4.7', change: '+8.5%' },
  { label: 'Open positions', value: '24', change: '+18%' },
  { label: 'Candidates', value: '186', change: '+14%' }
];

const activities = [
  { name: 'Sarah Johnson', role: 'Senior React Developer', status: 'Shortlisted', color: 'bg-teal-50 text-teal-700' },
  { name: 'Michael Chen', role: 'Python Developer', status: 'Interview', color: 'bg-amber-50 text-amber-700' },
  { name: 'Emily Davis', role: 'UI/UX Designer', status: 'Reviewed', color: 'bg-sky-50 text-sky-700' }
];

const faqs = [
  {
    q: 'What is INTERVUE?',
    a: 'INTERVUE is an AI-assisted recruitment and interview management platform that connects candidates, recruiters, interviewers, and administrators in one workspace.'
  },
  {
    q: 'How does AI-powered screening work?',
    a: 'The platform simulates candidate screening by comparing skills and job requirements to help recruiters review candidate suitability.'
  },
  {
    q: 'Can candidates practice interviews?',
    a: 'Yes. Candidates can use interview practice features to answer questions and receive simulated feedback on their responses.'
  },
  {
    q: 'What types of assessments are supported?',
    a: 'The platform is designed to support aptitude, technical, HR, communication, and programming assessments.'
  },
  {
    q: 'Does INTERVUE support multiple user roles?',
    a: 'Yes. INTERVUE provides dedicated experiences for candidates, recruiters, interviewers, company administrators, and platform administrators.'
  }
];

const testimonials = [
  {
    quote: 'A unified recruitment workflow makes candidate tracking and interview coordination much easier.',
    name: 'Alex Morgan',
    role: 'Talent Acquisition',
    initials: 'AM'
  },
  {
    quote: 'The structured evaluation experience helps us review candidates with more clarity and consistency.',
    name: 'Jessica Lee',
    role: 'HR Manager',
    initials: 'JL'
  },
  {
    quote: 'Having applications, assessments, and interview progress together makes the process easier to follow.',
    name: 'Daniel Wilson',
    role: 'Technical Interviewer',
    initials: 'DW'
  }
];

export default function GuestPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const { user } = useAuth();
  const navigate = useNavigate();

  const goToApp = () => navigate(user ? '/dashboard' : '/login');
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#153B3A] selection:bg-[#B9F0E8] selection:text-[#123C39]">

      {/* NAVBAR */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#E8F0EE] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">

          <Link to="/" onClick={closeMenu} className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#0C8179] text-white">
              <BriefcaseBusiness size={20} />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-[#143E3B]">INTERVUE</span>
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#829B96]">
                Intelligent Hiring
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-[13px] font-semibold text-[#526D68] lg:flex">
            <a href="#platform" className="transition hover:text-[#0C8179]">Platform</a>
            <a href="#solutions" className="transition hover:text-[#0C8179]">Solutions</a>
            <a href="#stories" className="transition hover:text-[#0C8179]">Success Stories</a>
            <a href="#roles" className="transition hover:text-[#0C8179]">For Teams</a>
            <a href="#faq" className="transition hover:text-[#0C8179]">Resources</a>
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <Link to="/login" className="text-sm font-bold text-[#526D68] hover:text-[#0C8179]">
              Login
            </Link>
            <button onClick={goToApp} className="group flex h-11 items-center gap-2 rounded-lg bg-[#087E77] px-5 text-xs font-bold text-white shadow-lg shadow-[#087E77]/15 transition hover:bg-[#066A64]">
              {user ? 'Open Workspace' : 'Request a Demo'}
              <ArrowUpRight size={15} />
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            className="grid h-10 w-10 place-items-center rounded-lg border border-[#E5EFEC] text-[#153B3A] md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#E8F0EE] bg-white px-5 pb-6 pt-4 shadow-xl md:hidden">
            <div className="space-y-1">
              {[
                ['Platform', '#platform'],
                ['Solutions', '#solutions'],
                ['Success Stories', '#stories'],
                ['For Teams', '#roles'],
                ['Resources', '#faq']
              ].map(([label, href]) => (
                <a key={label} href={href} onClick={closeMenu} className="block rounded-lg px-4 py-3 text-sm font-semibold text-[#526D68] hover:bg-[#F0F8F6]">
                  {label}
                </a>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link to="/login" onClick={closeMenu} className="grid h-11 place-items-center rounded-lg border border-[#DDEAE6] text-sm font-bold">
                Login
              </Link>
              <button onClick={() => { closeMenu(); goToApp(); }} className="rounded-lg bg-[#087E77] text-sm font-bold text-white">
                Get Started
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>

        {/* HERO */}
        <section className="relative overflow-hidden bg-[#FBFDFC] pb-20 pt-32 sm:pb-24 sm:pt-36">
          <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-[#D7F6F0] blur-[120px]" />
          <div className="pointer-events-none absolute -left-40 top-40 h-[400px] w-[400px] rounded-full bg-[#EAF7F5] blur-[100px]" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B9E8DF] bg-[#E9F8F5] px-4 py-2 text-[11px] font-bold text-[#087E77]">
                <Sparkles size={14} />
                AI-POWERED INTERVIEW PLATFORM
              </div>

              <h1 className="mt-8 text-4xl font-black leading-[1.12] tracking-[-0.05em] text-[#153C39] sm:text-6xl lg:text-[66px]">
                Develop Job-Ready Talent
                <span className="block text-[#0C9187]">with AI-Powered Interview Prep</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#718680] sm:text-base">
                Bring recruitment, candidate screening, assessments, and interview preparation together in one intelligent platform.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <button onClick={goToApp} className="group flex h-12 items-center justify-center gap-3 rounded-lg bg-[#087E77] px-6 text-sm font-bold text-white shadow-lg shadow-[#087E77]/15 transition hover:-translate-y-0.5 hover:bg-[#066A64]">
                  {user ? 'Open Workspace' : 'Request a Demo'}
                  <ArrowUpRight size={17} />
                </button>
                <a href="#platform" className="flex h-12 items-center justify-center gap-2 rounded-lg border border-[#DDEAE6] bg-white px-6 text-sm font-bold text-[#315C55] transition hover:border-[#0C9187] hover:text-[#087E77]">
                  Explore Platform <ChevronRight size={16} />
                </a>
              </div>

              <div className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-medium text-[#81958F]">
                {['AI-assisted screening', 'Structured assessments', 'Connected workflows'].map(item => (
                  <span key={item} className="flex items-center gap-2">
                    <Check size={14} className="text-[#0C9187]" /> {item}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex items-center justify-center gap-3">
                <div className="flex -space-x-2">
                  {['AM', 'JL', 'RK', 'DW', 'SK'].map((item, i) => (
                    <div key={item} className={`grid h-8 w-8 place-items-center rounded-full border-2 border-white text-[9px] font-black text-white ${['bg-[#167F76]', 'bg-[#5E9C91]', 'bg-[#326A66]', 'bg-[#8BB9AE]', 'bg-[#24534E]'][i]}`}>
                      {item}
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-[#31534E]">One connected platform</p>
                  <p className="text-[10px] text-[#91A39E]">Built for every stage of hiring</p>
                </div>
              </div>
            </div>

            {/* DASHBOARD PREVIEW */}
            <div className="relative mx-auto mt-16 max-w-5xl">
              <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-r from-[#D8F4EE] via-[#EFFAF7] to-[#BDECE2] blur-2xl" />

              <div className="relative overflow-hidden rounded-2xl border border-[#DDEAE6] bg-white p-2 shadow-[0_25px_80px_rgba(24,87,76,0.13)] sm:p-3">
                <div className="flex h-12 items-center justify-between border-b border-[#EDF2F0] px-3 sm:px-5">
                  <div className="flex items-center gap-2">
                    <div className="grid h-7 w-7 place-items-center rounded-lg bg-[#0C8179] text-white">
                      <BriefcaseBusiness size={14} />
                    </div>
                    <span className="text-xs font-black text-[#214842]">INTERVUE</span>
                    <span className="hidden text-[10px] text-[#9AAEA8] sm:block">/ Recruitment Dashboard</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Bell size={15} className="text-[#829A93]" />
                    <div className="grid h-7 w-7 place-items-center rounded-full bg-[#D8F0E9] text-[9px] font-black text-[#087E77]">HR</div>
                  </div>
                </div>

                <div className="grid min-h-[380px] grid-cols-[48px_1fr] sm:grid-cols-[165px_1fr]">
                  <aside className="border-r border-[#EDF2F0] bg-[#FCFEFD] p-2 sm:p-3">
                    <p className="mb-4 hidden px-2 pt-2 text-[9px] font-bold uppercase tracking-widest text-[#9BAFA8] sm:block">Workspace</p>
                    {[
                      [BarChart3, 'Overview'],
                      [BriefcaseBusiness, 'Jobs'],
                      [Users, 'Candidates'],
                      [BrainCircuit, 'AI Screening'],
                      [Video, 'Interviews'],
                      [ClipboardCheck, 'Assessments']
                    ].map(([Icon, label], i) => (
                      <div key={label} className={`mb-2 flex h-9 items-center justify-center gap-2 rounded-lg px-2 sm:justify-start ${i === 0 ? 'bg-[#087E77] text-white' : 'text-[#80958E]'}`}>
                        <Icon size={14} />
                        <span className="hidden text-[10px] font-semibold sm:block">{label}</span>
                      </div>
                    ))}
                    <div className="mt-6 hidden rounded-xl bg-[#EAF7F3] p-3 sm:block">
                      <Sparkles size={15} className="text-[#0C9187]" />
                      <p className="mt-2 text-[10px] font-bold text-[#285C52]">AI Insights</p>
                      <p className="mt-1 text-[9px] leading-4 text-[#7B9990]">Find better candidate matches.</p>
                    </div>
                  </aside>

                  <div className="min-w-0 bg-[#FAFCFB] p-3 sm:p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[9px] text-[#91A49D] sm:text-[11px]">Your recruitment overview</p>
                        <h3 className="mt-1 text-sm font-black text-[#214842] sm:text-xl">Welcome back, HR Team</h3>
                      </div>
                      <div className="rounded-lg border border-[#E5EEEA] bg-white px-2 py-1.5 text-[8px] text-[#80958E] sm:text-[10px]">This month</div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
                      {stats.map(stat => (
                        <div key={stat.label} className="rounded-xl border border-[#EAF0ED] bg-white p-3">
                          <p className="text-[8px] text-[#8EA29A] sm:text-[10px]">{stat.label}</p>
                          <div className="mt-2 flex items-center justify-between gap-1">
                            <p className="text-xl font-black text-[#214842] sm:text-2xl">{stat.value}</p>
                            <span className="text-[8px] font-bold text-[#0C9187]">{stat.change}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 grid gap-3 lg:grid-cols-[1.3fr_0.7fr]">
                      <div className="rounded-xl border border-[#EAF0ED] bg-white p-3 sm:p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[10px] font-black text-[#31564E] sm:text-xs">Hiring activity</p>
                            <p className="mt-1 text-[8px] text-[#91A49D] sm:text-[10px]">Candidate applications</p>
                          </div>
                          <span className="flex items-center gap-1 text-[9px] font-bold text-[#0C9187]"><TrendingUp size={12} /> +18.4%</span>
                        </div>
                        <div className="mt-5 flex h-24 items-end gap-2 sm:h-32 sm:gap-3">
                          {[35, 55, 45, 72, 57, 86, 68, 100, 78, 91, 75, 96].map((height, i) => (
                            <div key={i} className="flex h-full flex-1 items-end">
                              <div className={`w-full rounded-t-sm ${i === 7 ? 'bg-[#087E77]' : 'bg-[#A8DDD0]'}`} style={{ height: `${height}%` }} />
                            </div>
                          ))}
                        </div>
                        <div className="mt-2 flex justify-between text-[8px] text-[#A0B1AA]">
                          {['01', '05', '10', '15', '20', '25', '30'].map(x => <span key={x}>{x}</span>)}
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#EAF0ED] bg-white p-3 sm:p-4">
                        <p className="text-[10px] font-black text-[#31564E] sm:text-xs">Candidate overview</p>
                        <div className="mx-auto mt-4 grid h-28 w-28 place-items-center rounded-full" style={{ background: 'conic-gradient(#0C9187 0% 76%, #D9EEE8 76% 100%)' }}>
                          <div className="grid h-20 w-20 place-items-center rounded-full bg-white">
                            <div className="text-center">
                              <p className="text-xl font-black text-[#214842]">76%</p>
                              <p className="text-[8px] text-[#91A49D]">Match rate</p>
                            </div>
                          </div>
                        </div>
                        <div className="mt-4 space-y-2 text-[9px] text-[#82978F]">
                          <div className="flex justify-between"><span>Shortlisted</span><b className="text-[#087E77]">76%</b></div>
                          <div className="flex justify-between"><span>In review</span><b className="text-[#82978F]">16%</b></div>
                          <div className="flex justify-between"><span>Pending</span><b className="text-[#B5C2BC]">8%</b></div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 rounded-xl border border-[#EAF0ED] bg-white p-3 sm:p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-[10px] font-black text-[#31564E] sm:text-xs">Recent candidates</p>
                        <span className="text-[9px] font-bold text-[#0C9187]">View all</span>
                      </div>
                      <div className="space-y-3">
                        {activities.map(item => (
                          <div key={item.name} className="flex items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2">
                              <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#E2F3EE] text-[9px] font-black text-[#087E77]">
                                {item.name.split(' ').map(x => x[0]).join('')}
                              </div>
                              <div className="min-w-0">
                                <p className="truncate text-[9px] font-bold text-[#31564E] sm:text-[10px]">{item.name}</p>
                                <p className="truncate text-[8px] text-[#9AABA4] sm:text-[9px]">{item.role}</p>
                              </div>
                            </div>
                            <span className={`shrink-0 rounded-full px-2 py-1 text-[7px] font-bold sm:text-[8px] ${item.color}`}>{item.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-xl border border-[#E2EFEB] bg-white p-4 shadow-xl sm:flex">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#E2F5EF] text-[#087E77]">
                  <CircleCheck size={20} />
                </div>
                <div>
                  <p className="text-xs font-black text-[#31564E]">Candidate matched</p>
                  <p className="mt-1 text-[10px] text-[#91A49D]">Screening completed successfully</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURE STRIP */}
        <section className="border-y border-[#EAF1EE] bg-white py-7">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 sm:px-8 md:grid-cols-4">
            {[
              [BrainCircuit, 'AI Screening'],
              [ClipboardCheck, 'Assessments'],
              [Video, 'Interviews'],
              [BarChart3, 'Performance Insights']
            ].map(([Icon, label]) => (
              <div key={label} className="flex items-center justify-center gap-3 text-[#4D7169]">
                <Icon size={18} className="text-[#0C9187]" />
                <span className="text-xs font-bold sm:text-sm">{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* HUMAN-LIKE INTERVIEW PRACTICE */}
        <section id="platform" className="bg-white py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-2 rounded-md bg-[#E6F7F2] px-3 py-2 text-[10px] font-black uppercase tracking-wider text-[#087E77]">
                  <Video size={13} /> AI Interview Practice
                </span>
                <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight text-[#153C39] sm:text-5xl">
                  Human-Like Interview Practice
                  <span className="block text-[#0C9187]">for Every Candidate</span>
                </h2>
                <p className="mt-5 max-w-lg text-sm leading-7 text-[#7C9189]">
                  Prepare for interviews through interactive practice sessions. Build confidence, improve communication, and understand how to present your skills.
                </p>
                <button onClick={goToApp} className="mt-8 flex h-12 items-center gap-3 rounded-lg bg-[#087E77] px-5 text-sm font-bold text-white transition hover:bg-[#066A64]">
                  Explore the Platform <ArrowUpRight size={16} />
                </button>
              </div>

              <div className="relative mx-auto w-full max-w-lg">
                <div className="absolute inset-8 rounded-full bg-[#DDF6EF] blur-3xl" />
                <div className="relative overflow-hidden rounded-[28px] bg-[#EAF7F3] p-4 sm:p-6">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=85"
                    alt="Professional candidate participating in an interview"
                    className="h-[340px] w-full rounded-2xl object-cover object-center sm:h-[390px]"
                  />
                  <div className="absolute bottom-9 left-7 right-7 rounded-xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-black text-[#31564E]">Interview session</p>
                        <p className="mt-1 text-[10px] text-[#91A49D]">Communication assessment</p>
                      </div>
                      <div className="grid h-9 w-9 place-items-center rounded-full bg-[#E4F6F0] text-[#087E77]">
                        <MessageSquare size={17} />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-1.5">
                      {[30, 55, 40, 75, 45, 90, 55, 70, 35, 60, 85, 45, 65, 35, 75, 50].map((h, i) => (
                        <div key={i} className="flex-1 rounded-full bg-[#0C9187]" style={{ height: `${h / 2}px`, opacity: 0.45 + h / 200 }} />
                      ))}
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[9px] font-semibold text-[#82978F]">
                      <span>AI practice session</span>
                      <span className="flex items-center gap-1 text-[#087E77]"><span className="h-1.5 w-1.5 rounded-full bg-[#0C9187]" /> Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PERFORMANCE INSIGHTS */}
        <section id="solutions" className="bg-[#F5FAF8] py-24 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
            <div className="order-2 overflow-hidden rounded-[26px] border border-[#E1ECE7] bg-white p-4 shadow-[0_20px_65px_rgba(33,86,73,0.07)] sm:p-6 lg:order-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#92A69D]">Performance report</p>
                  <h3 className="mt-2 text-lg font-black text-[#214842]">Candidate evaluation</h3>
                </div>
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#E4F5EF] text-[#087E77]"><BarChart3 size={20} /></div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#F2F9F6] p-4">
                  <p className="text-[10px] text-[#81978E]">Total interviews</p>
                  <p className="mt-2 text-3xl font-black text-[#214842]">38</p>
                  <p className="mt-1 text-[9px] font-bold text-[#0C9187]">+12% this month</p>
                </div>
                <div className="rounded-xl bg-[#F2F9F6] p-4">
                  <p className="text-[10px] text-[#81978E]">Average score</p>
                  <p className="mt-2 text-3xl font-black text-[#214842]">4.7</p>
                  <p className="mt-1 text-[9px] font-bold text-[#0C9187]">Strong performance</p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[#EAF0ED] p-4">
                <p className="text-xs font-black text-[#31564E]">Evaluation breakdown</p>
                {[
                  ['Technical knowledge', 88],
                  ['Communication', 76],
                  ['Problem solving', 92],
                  ['Role suitability', 84]
                ].map(([label, value]) => (
                  <div key={label} className="mt-4">
                    <div className="mb-2 flex justify-between text-[10px] font-semibold text-[#71877E]">
                      <span>{label}</span><span>{value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#EAF2EE]">
                      <div className="h-full rounded-full bg-[#0C9187]" style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[9px] text-[#A0B1AA]">Illustrative dashboard data for demonstration.</p>
            </div>

            <div className="order-1 lg:order-2">
              <span className="inline-flex rounded-md bg-[#DFF4ED] px-3 py-2 text-[10px] font-black uppercase tracking-wider text-[#087E77]">
                <BarChart3 size={13} className="mr-2" /> Performance Intelligence
              </span>
              <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight text-[#153C39] sm:text-5xl">
                From Conversation
                <span className="block text-[#0C9187]">to Clear Insights</span>
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#7C9189]">
                Transform interview responses into structured evaluation insights. Review performance, compare candidates, and make informed recruitment decisions.
              </p>

              <div className="mt-7 space-y-5">
                {[
                  ['Deep answer evaluation', 'Review candidate answers and interview performance.'],
                  ['Communication and behaviour', 'Understand communication quality and confidence.'],
                  ['Progress tracking', 'Compare sessions and monitor candidate progress.']
                ].map(([title, text]) => (
                  <div key={title} className="flex gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#E2F5EF] text-[#0C9187]"><Check size={17} /></div>
                    <div>
                      <p className="text-sm font-bold text-[#31564E]">{title}</p>
                      <p className="mt-1 text-xs text-[#91A49D]">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={goToApp} className="mt-8 flex h-12 items-center gap-3 rounded-lg bg-[#087E77] px-5 text-sm font-bold text-white transition hover:bg-[#066A64]">
                See the Platform <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* SUCCESS STORIES */}
        <section id="stories" className="bg-white py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="rounded-md bg-[#E6F7F2] px-3 py-2 text-[10px] font-black uppercase tracking-wider text-[#087E77]">Success Stories</span>
                <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight text-[#153C39] sm:text-5xl">
                  Recruitment that moves
                  <span className="block text-[#0C9187]">talent forward.</span>
                </h2>
                <p className="mt-5 max-w-lg text-sm leading-7 text-[#7C9189]">
                  A connected platform designed to support better candidate experiences, structured assessments, and more organized hiring workflows.
                </p>
                <button onClick={goToApp} className="mt-7 flex items-center gap-2 text-sm font-bold text-[#087E77] hover:gap-3">
                  Discover INTERVUE <ArrowRight size={16} />
                </button>
              </div>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                  alt="Professionals collaborating in a recruitment team"
                  className="h-[300px] w-full object-cover sm:h-[360px]"
                />
              </div>
            </div>

            <div className="mt-20 text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0C9187]">What users value</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-[#153C39] sm:text-4xl">A better experience for every team.</h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {testimonials.map(item => (
                <article key={item.name} className="rounded-2xl border border-[#E8F0EC] bg-[#FBFDFC] p-6">
                  <div className="flex gap-1 text-[#D7A94C]">
                    {[1, 2, 3, 4, 5].map(x => <Star key={x} size={13} fill="currentColor" />)}
                  </div>
                  <p className="mt-5 min-h-[90px] text-sm leading-7 text-[#637C73]">"{item.quote}"</p>
                  <div className="mt-5 flex items-center gap-3 border-t border-[#EAF0ED] pt-5">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-[#DDF3EC] text-xs font-black text-[#087E77]">{item.initials}</div>
                    <div>
                      <p className="text-xs font-black text-[#31564E]">{item.name}</p>
                      <p className="mt-1 text-[10px] text-[#91A49D]">{item.role}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ROLES */}
        <section id="roles" className="bg-[#F5FAF8] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0C9187]">One platform, multiple experiences</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-[#153C39] sm:text-5xl">
                Built for every
                <span className="block text-[#0C9187]">hiring perspective.</span>
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#81958D]">Dedicated workspaces for everyone involved in the recruitment journey.</p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {roles.map(({ icon: Icon, title, text }, i) => (
                <article key={title} className="group rounded-2xl border border-[#E4EEEA] bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#245E50]/5">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#E5F5F0] text-[#087E77] transition group-hover:bg-[#087E77] group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <p className="mt-6 text-[10px] font-black tracking-widest text-[#9BB0A7]">0{i + 1}</p>
                  <h3 className="mt-2 text-base font-black text-[#31564E]">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-[#8A9E95]">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-white py-24 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <span className="rounded-md bg-[#E6F7F2] px-3 py-2 text-[10px] font-black uppercase tracking-wider text-[#087E77]">Support & Resources</span>
              <h2 className="mt-6 text-3xl font-black tracking-tight text-[#153C39] sm:text-5xl">Frequently Asked Questions</h2>
              <p className="mt-5 text-sm leading-7 text-[#81958D]">Learn more about the platform, its features, and the recruitment experience.</p>
              <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-[#087E77]">
                <MessageSquare size={18} /> Need more information?
              </div>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={faq.q} className="overflow-hidden rounded-xl border border-[#E7EFEB] bg-[#FBFDFC]">
                  <button
                    onClick={() => setActiveFaq(activeFaq === i ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                    aria-expanded={activeFaq === i}
                  >
                    <span className="text-sm font-bold text-[#31564E]">{faq.q}</span>
                    <ChevronDown size={17} className={`shrink-0 text-[#0C9187] transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {activeFaq === i && (
                    <div className="border-t border-[#EAF0ED] px-5 py-4 text-xs leading-7 text-[#81958D]">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#0D514C] py-20 sm:py-24">
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#21B7A4]/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#7DDCCB]/15 blur-[100px]" />
          <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/20 bg-white/10 text-[#A9E9DA]">
              <Zap size={25} />
            </div>
            <p className="mt-7 text-[10px] font-black uppercase tracking-[0.25em] text-[#A9E9DA]">The future of recruitment</p>
            <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              Ready to Build Confident,
              <span className="block text-[#9DE6D7]">Job-Ready Talent at Scale?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65">
              Bring hiring, assessments, and interview preparation together with INTERVUE.
            </p>
            <button onClick={goToApp} className="mt-9 inline-flex h-12 items-center gap-3 rounded-lg bg-white px-7 text-sm font-black text-[#087E77] shadow-xl transition hover:-translate-y-1 hover:bg-[#E9F8F4]">
              {user ? 'Open Workspace' : 'Get Started'}
              <ArrowUpRight size={17} />
            </button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#F8FBF9]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <Link to="/" className="flex items-center gap-2.5">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#087E77] text-white">
                  <BriefcaseBusiness size={19} />
                </div>
                <span className="text-lg font-black tracking-tight text-[#153C39]">INTERVUE</span>
              </Link>
              <p className="mt-5 max-w-xs text-xs leading-7 text-[#8A9D95]">
                AI-powered recruitment and intelligent interview management. One connected platform for the entire hiring journey.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-black text-[#31564E]">Platform</h4>
              <div className="mt-5 space-y-3 text-xs text-[#82968D]">
                <a href="#platform" className="block hover:text-[#087E77]">AI Interview Practice</a>
                <a href="#solutions" className="block hover:text-[#087E77]">Performance Insights</a>
                <a href="#roles" className="block hover:text-[#087E77]">User Roles</a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-black text-[#31564E]">Solutions</h4>
              <div className="mt-5 space-y-3 text-xs text-[#82968D]">
                <a href="#roles" className="block hover:text-[#087E77]">For Candidates</a>
                <a href="#roles" className="block hover:text-[#087E77]">For Recruiters</a>
                <a href="#roles" className="block hover:text-[#087E77]">For Interviewers</a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-black text-[#31564E]">Company</h4>
              <div className="mt-5 space-y-3 text-xs text-[#82968D]">
                <a href="#stories" className="block hover:text-[#087E77]">Success Stories</a>
                <a href="#faq" className="block hover:text-[#087E77]">FAQs</a>
                <Link to="/login" className="block hover:text-[#087E77]">Login</Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E7EFEB] py-6 text-[10px] text-[#91A49D] sm:flex-row">
            <p>© {new Date().getFullYear()} INTERVUE. All rights reserved.</p>
            <p>Intelligent Recruitment. Better Interviews.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
