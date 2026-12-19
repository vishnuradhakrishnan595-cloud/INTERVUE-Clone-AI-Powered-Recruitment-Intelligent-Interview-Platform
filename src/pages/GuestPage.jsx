
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Menu,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Zap,
  BrainCircuit,
  Target,
  Clock3,
  TrendingUp,
  Search,
  Bell,
  CircleCheck,
  MoveUpRight,
  Layers3,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const features = [
  {
    icon: BriefcaseBusiness,
    number: '01',
    title: 'Intelligent recruitment',
    text: 'Create job openings, manage applications, and coordinate your entire recruitment pipeline from one workspace.',
  },
  {
    icon: BrainCircuit,
    number: '02',
    title: 'AI-powered screening',
    text: 'Evaluate candidate skills, identify missing requirements, and discover relevant talent with AI-assisted insights.',
  },
  {
    icon: BarChart3,
    number: '03',
    title: 'Recruitment analytics',
    text: 'Visualize hiring performance, monitor interview progress, and make better decisions using meaningful insights.',
  },
];

const roles = [
  {
    icon: Users,
    title: 'Candidates',
    description: 'Discover opportunities and track applications.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Recruiters',
    description: 'Manage jobs, applications, and shortlists.',
  },
  {
    icon: BrainCircuit,
    title: 'Interviewers',
    description: 'Evaluate candidates and submit feedback.',
  },
  {
    icon: ShieldCheck,
    title: 'Administrators',
    description: 'Manage teams, companies, and platform access.',
  },
];

const stats = [
  { label: 'Open positions', value: '24', change: '+12%' },
  { label: 'Total candidates', value: '186', change: '+18%' },
  { label: 'Interviews', value: '32', change: '+8%' },
];

const activities = [
  { name: 'Sarah Johnson', role: 'Senior React Developer', status: 'Shortlisted', color: 'bg-violet-100 text-violet-700' },
  { name: 'Michael Chen', role: 'Python Developer', status: 'Interview', color: 'bg-indigo-100 text-indigo-700' },
  { name: 'Emily Davis', role: 'UI/UX Designer', status: 'Reviewed', color: 'bg-purple-100 text-purple-700' },
];

export default function GuestPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const goToApp = () => navigate(user ? '/dashboard' : '/login');

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#17152D] text-white selection:bg-[#7657F6] selection:text-white">

      {/* NAVIGATION */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#17152D]/85 backdrop-blur-2xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">

          <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#967CFF] to-[#6847E9] shadow-[0_8px_30px_rgba(118,87,246,0.35)]">
              <BriefcaseBusiness size={20} />
            </div>
            <div>
              <span className="text-lg font-black tracking-[0.12em]">INTERVUE</span>
              <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-white/40">
                Intelligent Hiring
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-9 text-sm font-medium text-white/55 md:flex">
            <a href="#platform" className="transition hover:text-white">Platform</a>
            <a href="#solutions" className="transition hover:text-white">Solutions</a>
            <a href="#roles" className="transition hover:text-white">For teams</a>
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <Link
              to="/login"
              className="text-sm font-semibold text-white/70 transition hover:text-white"
            >
              Sign in
            </Link>

            <button
              onClick={goToApp}
              className="group flex h-11 items-center gap-2 rounded-xl bg-[#7657F6] px-5 text-sm font-bold shadow-[0_8px_25px_rgba(118,87,246,0.25)] transition hover:-translate-y-0.5 hover:bg-[#896EF7] hover:shadow-[0_12px_35px_rgba(118,87,246,0.4)]"
            >
              {user ? 'Open workspace' : 'Get started'}
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#17152D] px-5 pb-6 pt-4 md:hidden">
            <div className="space-y-1">
              <a onClick={closeMenu} href="#platform" className="block rounded-xl px-4 py-3 text-sm text-white/70 hover:bg-white/5 hover:text-white">
                Platform
              </a>
              <a onClick={closeMenu} href="#solutions" className="block rounded-xl px-4 py-3 text-sm text-white/70 hover:bg-white/5 hover:text-white">
                Solutions
              </a>
              <a onClick={closeMenu} href="#roles" className="block rounded-xl px-4 py-3 text-sm text-white/70 hover:bg-white/5 hover:text-white">
                For teams
              </a>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                to="/login"
                onClick={closeMenu}
                className="grid h-11 place-items-center rounded-xl border border-white/10 text-sm font-bold"
              >
                Sign in
              </Link>
              <button
                onClick={() => {
                  closeMenu();
                  goToApp();
                }}
                className="rounded-xl bg-[#7657F6] text-sm font-bold"
              >
                Get started
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>

        {/* HERO */}
        <section className="relative flex min-h-[850px] items-center overflow-hidden pb-20 pt-32 lg:min-h-[900px]">

          {/* Background effects */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-40 top-10 h-[600px] w-[600px] rounded-full bg-[#7657F6]/20 blur-[140px]" />
            <div className="absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#B8A7FF]/10 blur-[130px]" />
            <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:70px_70px]" />
          </div>

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">

            {/* Hero content */}
            <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">

              <div className="inline-flex items-center gap-2 rounded-full border border-[#B8A7FF]/20 bg-[#7657F6]/10 px-4 py-2 text-xs font-semibold text-[#C6B9FF] shadow-[0_0_30px_rgba(118,87,246,0.08)] sm:text-sm">
                <Sparkles size={15} />
                AI-powered recruitment platform
                <span className="h-1.5 w-1.5 rounded-full bg-[#B8A7FF]" />
              </div>

              <h1 className="mt-8 text-[3.2rem] font-black leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-[4.6rem]">
                Recruitment,
                <br />
                <span className="bg-gradient-to-r from-[#FFFFFF] via-[#C9BCFF] to-[#9278FF] bg-clip-text text-transparent">
                  reimagined.
                </span>
              </h1>

              <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-[#F4F2FA]/60 sm:text-lg lg:mx-0">
                Discover a smarter way to hire. Connect candidates, recruiters,
                interviews, and AI-assisted screening in one intelligent workspace.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <button
                  onClick={goToApp}
                  className="group flex h-14 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#7657F6] to-[#896EF7] px-7 text-sm font-bold shadow-[0_15px_40px_rgba(118,87,246,0.3)] transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(118,87,246,0.4)]"
                >
                  {user ? 'Open workspace' : 'Start hiring'}
                  <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                </button>

                <a
                  href="#platform"
                  className="flex h-14 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-7 text-sm font-bold text-white/80 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                >
                  Explore platform
                  <ChevronRight size={17} />
                </a>
              </div>

              <div className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-medium text-white/45 lg:justify-start">
                {['Unified workspace', 'Multiple user roles', 'Demo-ready platform'].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <Check size={14} className="text-[#B8A7FF]" />
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-14 flex items-center justify-center gap-4 border-t border-white/[0.08] pt-7 lg:justify-start">
                <div className="flex -space-x-2">
                  {['V', 'R', 'C', 'A'].map((letter, index) => (
                    <div
                      key={letter}
                      className={`grid h-9 w-9 place-items-center rounded-full border-2 border-[#17152D] text-xs font-bold ${
                        index % 2 === 0
                          ? 'bg-[#7657F6]'
                          : 'bg-[#B8A7FF] text-[#17152D]'
                      }`}
                    >
                      {letter}
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white/80">One connected platform</p>
                  <p className="mt-1 text-[11px] text-white/40">Built for every stage of hiring</p>
                </div>
              </div>
            </div>

            {/* Dashboard preview */}
            <div className="relative mx-auto w-full max-w-[650px] lg:max-w-none">

              <div className="absolute -inset-10 rounded-full bg-[#7657F6]/15 blur-[90px]" />

              <div className="absolute -right-5 -top-8 z-20 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#282542]/95 p-3 shadow-2xl backdrop-blur-xl sm:flex">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#7657F6]/20 text-[#B8A7FF]">
                  <BrainCircuit size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold">AI Match Score</p>
                  <p className="mt-1 text-lg font-black text-[#B8A7FF]">94.8%</p>
                </div>
              </div>

              <div className="relative rounded-[26px] border border-white/[0.12] bg-white/[0.06] p-2 shadow-[0_35px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-3">

                <div className="overflow-hidden rounded-[19px] bg-[#F4F2FA] text-[#17152D]">

                  {/* Dashboard top bar */}
                  <div className="flex h-14 items-center justify-between border-b border-[#17152D]/[0.07] bg-white px-4 sm:px-5">
                    <div className="flex items-center gap-3">
                      <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#7657F6] text-white">
                        <BriefcaseBusiness size={16} />
                      </div>
                      <div>
                        <p className="text-xs font-black">INTERVUE</p>
                        <p className="text-[9px] text-[#17152D]/40">Recruitment workspace</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Bell size={16} className="text-[#17152D]/45" />
                      <div className="grid h-8 w-8 place-items-center rounded-full bg-[#B8A7FF] text-xs font-black">
                        HR
                      </div>
                    </div>
                  </div>

                  <div className="grid min-h-[420px] grid-cols-[58px_1fr] sm:grid-cols-[145px_1fr]">

                    {/* Sidebar */}
                    <aside className="border-r border-[#17152D]/[0.07] bg-white p-2 sm:p-3">
                      <p className="mb-4 hidden px-2 pt-2 text-[9px] font-bold uppercase tracking-widest text-[#17152D]/30 sm:block">
                        Workspace
                      </p>

                      {[
                        { icon: BarChart3, label: 'Overview' },
                        { icon: BriefcaseBusiness, label: 'Jobs' },
                        { icon: Users, label: 'Candidates' },
                        { icon: BrainCircuit, label: 'AI Screening' },
                        { icon: Layers3, label: 'Interviews' },
                      ].map(({ icon: Icon, label }, index) => (
                        <div
                          key={label}
                          className={`mb-2 flex h-10 items-center justify-center gap-2 rounded-lg px-2 sm:justify-start ${
                            index === 0
                              ? 'bg-[#7657F6] text-white shadow-md shadow-[#7657F6]/20'
                              : 'text-[#17152D]/45'
                          }`}
                        >
                          <Icon size={15} />
                          <span className="hidden text-[10px] font-semibold sm:block">{label}</span>
                        </div>
                      ))}

                      <div className="mt-7 hidden rounded-xl bg-[#F4F2FA] p-3 sm:block">
                        <div className="mb-2 flex items-center gap-2">
                          <Sparkles size={14} className="text-[#7657F6]" />
                          <span className="text-[10px] font-bold">AI Insights</span>
                        </div>
                        <p className="text-[9px] leading-4 text-[#17152D]/50">
                          Discover stronger candidates with intelligent matching.
                        </p>
                      </div>
                    </aside>

                    {/* Main dashboard */}
                    <div className="min-w-0 p-3 sm:p-5">

                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[9px] font-medium text-[#17152D]/40 sm:text-[11px]">
                            Monday, December 19
                          </p>
                          <h3 className="mt-1 text-sm font-black sm:text-xl">Hiring overview</h3>
                        </div>
                        <div className="rounded-lg border border-[#17152D]/10 bg-white px-2 py-1.5 text-[8px] font-semibold text-[#17152D]/55 sm:px-3 sm:text-[10px]">
                          This month
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="mt-5 grid grid-cols-3 gap-2">
                        {stats.map((stat) => (
                          <div key={stat.label} className="rounded-xl border border-[#17152D]/[0.05] bg-white p-2.5 shadow-sm sm:p-3">
                            <p className="text-[8px] font-medium text-[#17152D]/45 sm:text-[10px]">
                              {stat.label}
                            </p>
                            <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                              <p className="text-lg font-black sm:text-2xl">{stat.value}</p>
                              <span className="text-[8px] font-bold text-emerald-600 sm:text-[9px]">
                                {stat.change}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Chart */}
                      <div className="mt-3 rounded-xl border border-[#17152D]/[0.05] bg-white p-3 shadow-sm sm:p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[10px] font-black sm:text-xs">Hiring activity</p>
                            <p className="mt-1 text-[8px] text-[#17152D]/40 sm:text-[10px]">
                              Candidate applications
                            </p>
                          </div>
                          <div className="flex items-center gap-1 text-[9px] font-bold text-[#7657F6]">
                            <TrendingUp size={12} />
                            +18.4%
                          </div>
                        </div>

                        <div className="mt-5 flex h-[100px] items-end gap-2 sm:h-[125px] sm:gap-3">
                          {[35, 55, 45, 72, 57, 86, 68, 100, 78, 91, 75, 96].map((height, index) => (
                            <div key={index} className="flex h-full flex-1 items-end">
                              <div
                                className={`w-full rounded-t-md ${
                                  index === 7 ? 'bg-[#7657F6]' : 'bg-[#B8A7FF]'
                                }`}
                                style={{ height: `${height}%`, opacity: 0.55 + index * 0.035 }}
                              />
                            </div>
                          ))}
                        </div>

                        <div className="mt-2 flex justify-between text-[8px] text-[#17152D]/35">
                          {['01', '05', '10', '15', '20', '25', '30'].map((day) => (
                            <span key={day}>{day}</span>
                          ))}
                        </div>
                      </div>

                      {/* Candidate activity */}
                      <div className="mt-3 rounded-xl border border-[#17152D]/[0.05] bg-white p-3 shadow-sm sm:p-4">
                        <div className="mb-3 flex items-center justify-between">
                          <p className="text-[10px] font-black sm:text-xs">Recent candidates</p>
                          <span className="text-[9px] font-bold text-[#7657F6]">View all</span>
                        </div>

                        <div className="space-y-3">
                          {activities.map((activity, index) => (
                            <div key={activity.name} className="flex items-center justify-between gap-2">
                              <div className="flex min-w-0 items-center gap-2">
                                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#B8A7FF]/30 text-[9px] font-black text-[#7657F6]">
                                  {activity.name.split(' ').map(word => word[0]).join('')}
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-[9px] font-bold sm:text-[10px]">{activity.name}</p>
                                  <p className="truncate text-[8px] text-[#17152D]/40 sm:text-[9px]">{activity.role}</p>
                                </div>
                              </div>
                              <span className={`shrink-0 rounded-full px-2 py-1 text-[7px] font-bold sm:text-[8px] ${activity.color}`}>
                                {activity.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>

              {/* Floating AI notification */}
              <div className="absolute -bottom-7 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#282542]/95 p-4 shadow-2xl backdrop-blur-xl sm:flex">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#B8A7FF]/15 text-[#B8A7FF]">
                  <CircleCheck size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold">Candidate matched</p>
                  <p className="mt-1 text-[10px] text-white/45">Skills successfully evaluated</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* TRUST / VALUE STRIP */}
        <section className="border-y border-white/[0.07] bg-[#1D1A38] py-8">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 sm:px-8 md:grid-cols-4">
            {[
              ['01', 'Recruitment'],
              ['02', 'AI Screening'],
              ['03', 'Assessments'],
              ['04', 'Interviews'],
            ].map(([number, title]) => (
              <div key={title} className="flex items-center justify-center gap-3 md:justify-start">
                <span className="text-xs font-black text-[#B8A7FF]">{number}</span>
                <span className="text-xs font-semibold text-white/60 sm:text-sm">{title}</span>
              </div>
            ))}
          </div>
        </section>

        {/* PLATFORM FEATURES */}
        <section id="platform" className="bg-[#F4F2FA] py-24 text-[#17152D] sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">

            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#7657F6]/15 bg-[#7657F6]/[0.06] px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#7657F6]">
                <Sparkles size={13} />
                The INTERVUE advantage
              </span>

              <h2 className="mt-6 text-3xl font-black tracking-tight sm:text-5xl">
                Everything hiring needs.
                <span className="block text-[#7657F6]">One intelligent platform.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#17152D]/55 sm:text-base">
                Simplify complex recruitment workflows with connected tools
                designed to make every hiring decision more efficient.
              </p>
            </div>

            <div className="mt-16 grid gap-5 md:grid-cols-3">
              {features.map(({ icon: Icon, number, title, text }) => (
                <article
                  key={title}
                  className="group relative overflow-hidden rounded-[24px] border border-[#17152D]/[0.06] bg-white p-7 shadow-[0_15px_50px_rgba(23,21,45,0.04)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_25px_65px_rgba(23,21,45,0.10)] sm:p-9"
                >
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#B8A7FF]/10 blur-2xl transition group-hover:bg-[#7657F6]/15" />

                  <div className="relative flex items-center justify-between">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#7657F6]/10 text-[#7657F6] transition group-hover:bg-[#7657F6] group-hover:text-white">
                      <Icon size={25} />
                    </div>
                    <span className="text-xs font-black tracking-widest text-[#17152D]/20">{number}</span>
                  </div>

                  <h3 className="relative mt-9 text-xl font-black">{title}</h3>
                  <p className="relative mt-4 text-sm leading-7 text-[#17152D]/55">{text}</p>

                  <div className="relative mt-8 flex items-center gap-2 text-xs font-bold text-[#7657F6]">
                    Built for better hiring
                    <MoveUpRight size={15} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WORKFLOW SECTION */}
        <section id="solutions" className="relative overflow-hidden bg-[#282542] py-24 sm:py-28">
          <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#7657F6]/20 blur-[120px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">

            <div>
              <span className="text-xs font-black uppercase tracking-[0.22em] text-[#B8A7FF]">
                A connected hiring journey
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                From first application
                <span className="block text-[#B8A7FF]">to final decision.</span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-white/55 sm:text-base">
                Bring your complete recruitment journey together. Manage
                applications, assess talent, coordinate interviews, and
                make informed hiring decisions without switching between tools.
              </p>

              <button
                onClick={goToApp}
                className="group mt-8 flex h-12 items-center gap-3 rounded-xl bg-[#7657F6] px-6 text-sm font-bold shadow-lg shadow-[#7657F6]/20 transition hover:bg-[#896EF7]"
              >
                Explore INTERVUE
                <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </button>
            </div>

            <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl sm:p-8">
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white/40">RECRUITMENT PIPELINE</p>
                  <h3 className="mt-2 text-xl font-black">Your hiring workflow</h3>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#7657F6]/20 text-[#B8A7FF]">
                  <Target size={22} />
                </div>
              </div>

              {[
                { icon: Search, title: 'Application received', description: 'Collect candidate applications' },
                { icon: BrainCircuit, title: 'AI-assisted screening', description: 'Evaluate skills and candidate fit' },
                { icon: Layers3, title: 'Assessment & evaluation', description: 'Test candidate knowledge' },
                { icon: Clock3, title: 'Interview scheduling', description: 'Coordinate interview sessions' },
                { icon: Check, title: 'Final hiring decision', description: 'Review and select candidates' },
              ].map(({ icon: Icon, title, description }, index) => (
                <div key={title} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                      index === 4 ? 'bg-[#7657F6] text-white' : 'bg-[#B8A7FF]/10 text-[#B8A7FF]'
                    }`}>
                      <Icon size={18} />
                    </div>
                    {index !== 4 && <div className="my-1 h-7 w-px bg-white/10" />}
                  </div>

                  <div className="pb-6">
                    <h4 className="text-sm font-bold">{title}</h4>
                    <p className="mt-1 text-xs text-white/40">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ROLES */}
        <section id="roles" className="bg-[#F4F2FA] py-24 text-[#17152D] sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">

            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#7657F6]">
                Designed for every role
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                One platform.
                <span className="block text-[#7657F6]">Every hiring perspective.</span>
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#17152D]/55 sm:text-base">
                A connected experience with dedicated workspaces for everyone
                involved in the recruitment process.
              </p>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {roles.map(({ icon: Icon, title, description }, index) => (
                <article
                  key={title}
                  className="group rounded-2xl border border-[#17152D]/[0.06] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#7657F6]/25 hover:shadow-xl hover:shadow-[#7657F6]/[0.06]"
                >
                  <div className="flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#7657F6]/10 text-[#7657F6] transition group-hover:bg-[#7657F6] group-hover:text-white">
                      <Icon size={22} />
                    </div>
                    <span className="text-xs font-black text-[#17152D]/20">0{index + 1}</span>
                  </div>

                  <h3 className="mt-7 font-black">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-[#17152D]/50">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-[#17152D] py-24 sm:py-28">
          <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[600px] -translate-x-1/2 rounded-full bg-[#7657F6]/20 blur-[130px]" />

          <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-[#B8A7FF]/20 bg-[#7657F6]/15 text-[#B8A7FF]">
              <Zap size={25} />
            </div>

            <p className="mt-7 text-xs font-black uppercase tracking-[0.22em] text-[#B8A7FF]">
              The future of recruitment starts here
            </p>

            <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              Ready to make hiring
              <span className="block bg-gradient-to-r from-white to-[#B8A7FF] bg-clip-text text-transparent">
                more intelligent?
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
              Experience a unified recruitment platform designed to simplify
              hiring, improve collaboration, and support better decisions.
            </p>

            <button
              onClick={goToApp}
              className="group mt-9 inline-flex h-14 items-center gap-3 rounded-xl bg-gradient-to-r from-[#7657F6] to-[#896EF7] px-8 text-sm font-bold shadow-[0_15px_45px_rgba(118,87,246,0.3)] transition hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(118,87,246,0.4)]"
            >
              {user ? 'Open your workspace' : 'Enter INTERVUE'}
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </button>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-[11px] text-white/40">
              <span className="flex items-center gap-1.5"><Check size={13} className="text-[#B8A7FF]" /> All user roles</span>
              <span className="flex items-center gap-1.5"><Check size={13} className="text-[#B8A7FF]" /> Integrated workflows</span>
              <span className="flex items-center gap-1.5"><Check size={13} className="text-[#B8A7FF]" /> Demo environment</span>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.07] bg-[#17152D]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="flex flex-col items-center justify-between gap-8 py-10 sm:flex-row">
            <Link to="/" className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#7657F6]">
                <BriefcaseBusiness size={19} />
              </div>
              <div>
                <p className="text-sm font-black tracking-[0.12em]">INTERVUE</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Intelligent Hiring
                </p>
              </div>
            </Link>

            <div className="flex flex-wrap justify-center gap-6 text-xs font-medium text-white/45">
              <a href="#platform" className="transition hover:text-white">Platform</a>
              <a href="#solutions" className="transition hover:text-white">Solutions</a>
              <a href="#roles" className="transition hover:text-white">For teams</a>
              <Link to="/login" className="transition hover:text-white">Sign in</Link>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] py-6 text-[11px] text-white/35 sm:flex-row">
            <p>© {new Date().getFullYear()} INTERVUE. All rights reserved.</p>
            <p>Recruitment management, reimagined.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
