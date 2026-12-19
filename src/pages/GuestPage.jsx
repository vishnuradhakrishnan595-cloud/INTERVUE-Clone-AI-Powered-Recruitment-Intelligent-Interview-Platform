
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Sparkles,
  Users,
  BrainCircuit,
  Video,
  ShieldCheck,
  MessageSquare,
  ClipboardCheck,
  Zap,
  Star,
  Search,
  Bell,
  CircleCheck,
  Target,
  Clock3,
  Layers3
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const features = [
  {
    icon: BrainCircuit,
    label: 'AI SCREENING',
    title: 'Smarter candidate discovery',
    description:
      'Analyze resumes, identify relevant skills and discover candidates who match your job requirements.'
  },
  {
    icon: ClipboardCheck,
    label: 'ASSESSMENTS',
    title: 'Structured skill evaluation',
    description:
      'Evaluate technical knowledge, aptitude, communication and problem-solving through assessments.'
  },
  {
    icon: Video,
    label: 'INTERVIEWS',
    title: 'Better interview experiences',
    description:
      'Organize interviews, practice sessions and structured candidate evaluations in one workspace.'
  }
];

const roles = [
  {
    icon: Users,
    title: 'Candidates',
    description: 'Discover opportunities, apply for jobs and track your progress.'
  },
  {
    icon: BriefcaseBusiness,
    title: 'Recruiters',
    description: 'Manage job openings, review applications and shortlist talent.'
  },
  {
    icon: BrainCircuit,
    title: 'Interviewers',
    description: 'Conduct interviews and submit structured candidate feedback.'
  },
  {
    icon: ShieldCheck,
    title: 'Administrators',
    description: 'Manage organizations, teams, users and platform activity.'
  }
];

const stats = [
  { label: 'Total interviews', value: '38', change: '+12%' },
  { label: 'Average score', value: '4.7', change: '+8.5%' },
  { label: 'Open positions', value: '24', change: '+18%' },
  { label: 'Candidates', value: '186', change: '+14%' }
];

const candidates = [
  {
    name: 'Sarah Johnson',
    position: 'Senior React Developer',
    status: 'Shortlisted',
    color: 'bg-violet-50 text-violet-700'
  },
  {
    name: 'Michael Chen',
    position: 'Python Developer',
    status: 'Interview',
    color: 'bg-amber-50 text-amber-700'
  },
  {
    name: 'Emily Davis',
    position: 'UI/UX Designer',
    status: 'Reviewed',
    color: 'bg-indigo-50 text-indigo-700'
  }
];

const faqs = [
  {
    question: 'What is INTERVUE?',
    answer:
      'INTERVUE is an AI-assisted recruitment and interview management platform that brings candidates, recruiters, interviewers and administrators into one connected workspace.'
  },
  {
    question: 'How does candidate screening work?',
    answer:
      'Candidate profiles can be evaluated against job requirements using skills and experience matching. Screening features in the demo may use simulated matching logic.'
  },
  {
    question: 'Can candidates practice interviews?',
    answer:
      'Yes. Candidates can practice answering interview questions and receive feedback to help improve their communication and preparation.'
  },
  {
    question: 'What types of assessments are supported?',
    answer:
      'The platform is designed to support aptitude, technical, HR, communication and programming assessments.'
  },
  {
    question: 'Does INTERVUE support multiple user roles?',
    answer:
      'Yes. INTERVUE includes dedicated workspaces for candidates, recruiters, interviewers, company administrators and platform administrators.'
  }
];

const workflow = [
  {
    number: '01',
    title: 'Create a job',
    description: 'Publish job openings and define the required skills.'
  },
  {
    number: '02',
    title: 'Discover talent',
    description: 'Review applications and identify suitable candidates.'
  },
  {
    number: '03',
    title: 'Evaluate skills',
    description: 'Conduct assessments and organize interviews.'
  },
  {
    number: '04',
    title: 'Make decisions',
    description: 'Compare performance and move forward with confidence.'
  }
];

function SectionLabel({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50/80 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] text-violet-700">
      {children}
    </span>
  );
}

function SectionHeading({ label, title, description, centered = false }) {
  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl`}>
      <SectionLabel>{label}</SectionLabel>
      <h2 className="mt-5 text-3xl font-normal leading-[1.2] tracking-[-0.04em] text-[#211B3B] sm:text-4xl lg:text-[46px]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-sm font-normal leading-7 text-[#77728C] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default function GuestPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);

  const { user } = useAuth();
  const navigate = useNavigate();

  const goToApp = () => {
    navigate(user ? '/dashboard' : '/login');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-white font-sans text-[#211B3B] selection:bg-violet-200 selection:text-violet-950">

      {/* NAVIGATION */}

      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#EEEAF5] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">

          <Link to="/" onClick={closeMenu} className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#30245A] text-white">
              <BriefcaseBusiness size={19} strokeWidth={1.7} />
            </div>

            <div>
              <p className="text-[17px] font-semibold tracking-[-0.04em] text-[#211B3B]">
                INTERVUE
              </p>
              <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#938DA8]">
                Intelligent Hiring
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-[13px] font-normal text-[#716B85] lg:flex">
            <a href="#platform" className="transition hover:text-violet-700">Platform</a>
            <a href="#features" className="transition hover:text-violet-700">Features</a>
            <a href="#workflow" className="transition hover:text-violet-700">Workflow</a>
            <a href="#roles" className="transition hover:text-violet-700">For Teams</a>
            <a href="#faq" className="transition hover:text-violet-700">FAQs</a>
          </nav>

          <div className="hidden items-center gap-6 md:flex">
            <Link
              to="/login"
              className="text-sm font-medium text-[#625C77] transition hover:text-violet-700"
            >
              Sign in
            </Link>

            <button
              onClick={goToApp}
              className="flex h-11 items-center gap-2 rounded-xl bg-[#7657E8] px-5 text-xs font-medium text-white shadow-lg shadow-violet-200/60 transition hover:-translate-y-0.5 hover:bg-[#6545D5]"
            >
              {user ? 'Open Workspace' : 'Get Started'}
              <ArrowUpRight size={15} />
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-xl border border-[#EAE6F2] text-[#30245A] md:hidden"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#EEEAF5] bg-white px-5 pb-6 pt-4 shadow-xl md:hidden">
            <div className="space-y-1">
              {[
                ['Platform', '#platform'],
                ['Features', '#features'],
                ['Workflow', '#workflow'],
                ['For Teams', '#roles'],
                ['FAQs', '#faq']
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={closeMenu}
                  className="block rounded-lg px-4 py-3 text-sm text-[#716B85] hover:bg-violet-50"
                >
                  {label}
                </a>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                to="/login"
                onClick={closeMenu}
                className="grid h-11 place-items-center rounded-xl border border-[#EAE6F2] text-sm font-medium"
              >
                Sign in
              </Link>

              <button
                onClick={() => {
                  closeMenu();
                  goToApp();
                }}
                className="rounded-xl bg-[#7657E8] text-sm font-medium text-white"
              >
                Get Started
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>

        {/* HERO */}

        <section className="relative overflow-hidden bg-[#FAF9FD] pb-20 pt-36 sm:pb-28 sm:pt-44">
          <div className="pointer-events-none absolute -right-32 top-12 h-[460px] w-[460px] rounded-full bg-violet-200/40 blur-[120px]" />
          <div className="pointer-events-none absolute -left-40 top-64 h-[380px] w-[380px] rounded-full bg-[#E8E2FF]/60 blur-[110px]" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

            <div className="mx-auto max-w-4xl text-center">

              <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-[10px] font-medium tracking-[0.13em] text-violet-700 shadow-sm">
                <Sparkles size={13} />
                AI-POWERED RECRUITMENT PLATFORM
              </div>

              <h1 className="mt-8 text-[42px] font-normal leading-[1.12] tracking-[-0.055em] text-[#211B3B] sm:text-6xl lg:text-[70px]">
                A smarter way to
                <span className="block text-[#7959E8]">
                  discover and develop talent.
                </span>
              </h1>

              <p className="mx-auto mt-7 max-w-2xl text-sm font-normal leading-8 text-[#77728C] sm:text-base">
                Connect recruitment, candidate screening, assessments and
                interview preparation in one intelligent workspace.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  onClick={goToApp}
                  className="flex h-12 items-center justify-center gap-3 rounded-xl bg-[#7657E8] px-7 text-sm font-medium text-white shadow-xl shadow-violet-200/70 transition hover:-translate-y-0.5 hover:bg-[#6545D5]"
                >
                  {user ? 'Open Workspace' : 'Explore INTERVUE'}
                  <ArrowUpRight size={17} />
                </button>

                <a
                  href="#platform"
                  className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[#E7E2F0] bg-white px-7 text-sm font-medium text-[#514A68] transition hover:border-violet-300 hover:text-violet-700"
                >
                  Discover Platform
                  <ChevronRight size={16} />
                </a>
              </div>

              <div className="mt-9 flex flex-wrap justify-center gap-x-7 gap-y-3 text-xs font-normal text-[#858097]">
                {[
                  'AI-assisted screening',
                  'Skill assessments',
                  'Connected workflows'
                ].map(item => (
                  <span key={item} className="flex items-center gap-2">
                    <CircleCheck size={14} className="text-[#8061E9]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* DASHBOARD PREVIEW */}

            <div className="relative mx-auto mt-20 max-w-5xl">
              <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-r from-violet-200/50 via-[#F2EDFF] to-indigo-200/40 blur-2xl" />

              <div className="relative overflow-hidden rounded-2xl border border-[#E8E3F1] bg-white p-2 shadow-[0_25px_90px_rgba(48,36,90,0.12)] sm:p-3">

                <div className="flex h-12 items-center justify-between border-b border-[#F0EDF5] px-3 sm:px-5">
                  <div className="flex items-center gap-2.5">
                    <div className="grid h-7 w-7 place-items-center rounded-lg bg-[#30245A] text-white">
                      <BriefcaseBusiness size={13} />
                    </div>
                    <span className="text-xs font-semibold text-[#30245A]">INTERVUE</span>
                    <span className="hidden text-[10px] text-[#A19BB1] sm:block">
                      / Recruitment workspace
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Bell size={15} className="text-[#9992A9]" />
                    <div className="grid h-7 w-7 place-items-center rounded-full bg-violet-100 text-[9px] font-semibold text-violet-700">
                      HR
                    </div>
                  </div>
                </div>

                <div className="grid min-h-[390px] grid-cols-[48px_1fr] sm:grid-cols-[165px_1fr]">

                  {/* SIDEBAR */}

                  <aside className="border-r border-[#F0EDF5] bg-[#FBFAFD] p-2 sm:p-3">
                    <p className="mb-4 hidden px-2 pt-2 text-[9px] font-medium uppercase tracking-widest text-[#AAA4B8] sm:block">
                      Workspace
                    </p>

                    {[
                      [BarChart3, 'Overview'],
                      [BriefcaseBusiness, 'Jobs'],
                      [Users, 'Candidates'],
                      [BrainCircuit, 'AI Screening'],
                      [Video, 'Interviews'],
                      [ClipboardCheck, 'Assessments']
                    ].map(([Icon, label], index) => (
                      <div
                        key={label}
                        className={`mb-2 flex h-9 items-center justify-center gap-2 rounded-lg px-2 sm:justify-start ${
                          index === 0
                            ? 'bg-[#30245A] text-white'
                            : 'text-[#89839B]'
                        }`}
                      >
                        <Icon size={14} strokeWidth={1.7} />
                        <span className="hidden text-[10px] font-medium sm:block">
                          {label}
                        </span>
                      </div>
                    ))}

                    <div className="mt-7 hidden rounded-xl border border-violet-100 bg-violet-50/70 p-3 sm:block">
                      <Sparkles size={15} className="text-violet-600" />
                      <p className="mt-2 text-[10px] font-medium text-[#403467]">
                        AI Insights
                      </p>
                      <p className="mt-1 text-[9px] leading-4 text-[#89819E]">
                        Discover suitable candidate matches.
                      </p>
                    </div>
                  </aside>

                  {/* DASHBOARD CONTENT */}

                  <div className="min-w-0 bg-[#FAF9FC] p-3 sm:p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[9px] text-[#9992A9] sm:text-[11px]">
                          Recruitment overview
                        </p>
                        <h3 className="mt-1 text-sm font-medium text-[#30245A] sm:text-xl">
                          Welcome back, HR Team
                        </h3>
                      </div>

                      <div className="rounded-lg border border-[#EAE6F1] bg-white px-2 py-1.5 text-[8px] text-[#89839B] sm:text-[10px]">
                        This month
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
                      {stats.map(stat => (
                        <div
                          key={stat.label}
                          className="rounded-xl border border-[#ECE8F2] bg-white p-3"
                        >
                          <p className="text-[8px] text-[#9992A9] sm:text-[10px]">
                            {stat.label}
                          </p>

                          <div className="mt-2 flex items-center justify-between gap-1">
                            <p className="text-xl font-medium text-[#30245A] sm:text-2xl">
                              {stat.value}
                            </p>
                            <span className="text-[8px] font-medium text-violet-600">
                              {stat.change}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 grid gap-3 lg:grid-cols-[1.3fr_0.7fr]">

                      {/* ACTIVITY CHART */}

                      <div className="rounded-xl border border-[#ECE8F2] bg-white p-3 sm:p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[10px] font-medium text-[#51496C] sm:text-xs">
                              Hiring activity
                            </p>
                            <p className="mt-1 text-[8px] text-[#A19BB1] sm:text-[10px]">
                              Candidate applications
                            </p>
                          </div>

                          <span className="flex items-center gap-1 text-[9px] font-medium text-violet-600">
                            <Target size={12} />
                            +18.4%
                          </span>
                        </div>

                        <div className="mt-5 flex h-24 items-end gap-2 sm:h-32 sm:gap-3">
                          {[35, 55, 45, 72, 57, 86, 68, 100, 78, 91, 75, 96].map((height, index) => (
                            <div key={index} className="flex h-full flex-1 items-end">
                              <div
                                className={`w-full rounded-t-sm ${
                                  index === 7 ? 'bg-[#7657E8]' : 'bg-[#D9D0FA]'
                                }`}
                                style={{ height: `${height}%` }}
                              />
                            </div>
                          ))}
                        </div>

                        <div className="mt-2 flex justify-between text-[8px] text-[#AAA4B8]">
                          {['01', '05', '10', '15', '20', '25', '30'].map(day => (
                            <span key={day}>{day}</span>
                          ))}
                        </div>
                      </div>

                      {/* MATCH RATE */}

                      <div className="rounded-xl border border-[#ECE8F2] bg-white p-3 sm:p-4">
                        <p className="text-[10px] font-medium text-[#51496C] sm:text-xs">
                          Candidate overview
                        </p>

                        <div
                          className="mx-auto mt-4 grid h-28 w-28 place-items-center rounded-full"
                          style={{
                            background:
                              'conic-gradient(#7657E8 0% 76%, #EAE5F7 76% 100%)'
                          }}
                        >
                          <div className="grid h-20 w-20 place-items-center rounded-full bg-white">
                            <div className="text-center">
                              <p className="text-xl font-medium text-[#30245A]">76%</p>
                              <p className="text-[8px] text-[#9992A9]">Match rate</p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 space-y-2 text-[9px] text-[#89839B]">
                          <div className="flex justify-between">
                            <span>Shortlisted</span>
                            <span className="text-violet-600">76%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>In review</span>
                            <span>16%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Pending</span>
                            <span>8%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* RECENT CANDIDATES */}

                    <div className="mt-3 rounded-xl border border-[#ECE8F2] bg-white p-3 sm:p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-[10px] font-medium text-[#51496C] sm:text-xs">
                          Recent candidates
                        </p>
                        <span className="text-[9px] font-medium text-violet-600">
                          View all
                        </span>
                      </div>

                      <div className="space-y-3">
                        {candidates.map(candidate => (
                          <div
                            key={candidate.name}
                            className="flex items-center justify-between gap-2"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet-50 text-[9px] font-medium text-violet-700">
                                {candidate.name
                                  .split(' ')
                                  .map(part => part[0])
                                  .join('')}
                              </div>

                              <div className="min-w-0">
                                <p className="truncate text-[9px] font-medium text-[#51496C] sm:text-[10px]">
                                  {candidate.name}
                                </p>
                                <p className="truncate text-[8px] text-[#A19BB1] sm:text-[9px]">
                                  {candidate.position}
                                </p>
                              </div>
                            </div>

                            <span className={`shrink-0 rounded-full px-2 py-1 text-[7px] font-medium sm:text-[8px] ${candidate.color}`}>
                              {candidate.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* FLOATING NOTIFICATION */}

              <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-xl border border-[#EAE6F2] bg-white p-4 shadow-xl sm:flex">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-600">
                  <CircleCheck size={19} />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#403467]">
                    Candidate matched
                  </p>
                  <p className="mt-1 text-[10px] text-[#9992A9]">
                    Screening completed
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-9 text-center text-[10px] text-[#A29CAF]">
              Dashboard preview · Illustrative demonstration data
            </p>
          </div>
        </section>

        {/* PLATFORM HIGHLIGHTS */}

        <section className="border-y border-[#F0EDF5] bg-white py-8">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 px-5 sm:px-8 md:grid-cols-4">
            {[
              [BrainCircuit, 'AI Screening'],
              [ClipboardCheck, 'Assessments'],
              [Video, 'Interviews'],
              [BarChart3, 'Analytics']
            ].map(([Icon, label]) => (
              <div key={label} className="flex items-center justify-center gap-3 text-[#716B85]">
                <Icon size={18} strokeWidth={1.6} className="text-violet-600" />
                <span className="text-xs font-medium sm:text-sm">{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* PLATFORM FEATURES */}

        <section id="platform" className="bg-white py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">

            <SectionHeading
              label="THE INTERVUE PLATFORM"
              title={
                <>
                  Everything you need.
                  <span className="block text-[#7959E8]">One connected workspace.</span>
                </>
              }
              description="Bring every stage of recruitment together with tools designed to simplify hiring and improve candidate experiences."
              centered
            />

            <div id="features" className="mt-14 grid gap-5 md:grid-cols-3">
              {features.map(({ icon: Icon, label, title, description }) => (
                <article
                  key={title}
                  className="group rounded-2xl border border-[#ECE8F2] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50 sm:p-8"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-violet-50 text-violet-700 transition group-hover:bg-[#7657E8] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>

                  <p className="mt-7 text-[10px] font-medium tracking-[0.15em] text-violet-600">
                    {label}
                  </p>

                  <h3 className="mt-3 text-xl font-medium tracking-[-0.03em] text-[#30245A]">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm font-normal leading-7 text-[#89839B]">
                    {description}
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-xs font-medium text-violet-700">
                    Discover more <ArrowRight size={14} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* AI INTERVIEW PRACTICE */}

        <section className="overflow-hidden bg-[#F8F6FD] py-24 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">

            <div>
              <SectionLabel>
                <Video size={13} /> INTERVIEW PREPARATION
              </SectionLabel>

              <h2 className="mt-6 text-3xl font-normal leading-tight tracking-[-0.045em] text-[#211B3B] sm:text-5xl">
                Build confidence.
                <span className="block text-[#7959E8]">
                  Prepare with purpose.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-[#77728C] sm:text-base">
                Help candidates prepare for real interview situations through
                structured questions, interactive practice and personalized
                feedback.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  ['Practice by category', 'Technical, HR, aptitude and communication.'],
                  ['Improve your responses', 'Understand strengths and areas to improve.'],
                  ['Track your preparation', 'Review practice sessions and progress.']
                ].map(([title, description]) => (
                  <div key={title} className="flex gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-violet-600 shadow-sm">
                      <Check size={17} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#403467]">{title}</p>
                      <p className="mt-1 text-xs leading-6 text-[#89839B]">{description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={goToApp}
                className="mt-9 flex h-12 items-center gap-3 rounded-xl bg-[#7657E8] px-6 text-sm font-medium text-white transition hover:bg-[#6545D5]"
              >
                Explore the Platform <ArrowUpRight size={16} />
              </button>
            </div>

            {/* INTERVIEW VISUAL */}

            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-8 rounded-full bg-violet-200/60 blur-3xl" />

              <div className="relative rounded-[26px] border border-[#E8E1F5] bg-white p-4 shadow-xl shadow-violet-100/60 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#F0EDF5] pb-4">
                  <div>
                    <p className="text-sm font-medium text-[#30245A]">Practice session</p>
                    <p className="mt-1 text-[10px] text-[#9992A9]">Technical interview</p>
                  </div>
                  <span className="rounded-full bg-violet-50 px-3 py-1.5 text-[9px] font-medium text-violet-700">
                    In progress
                  </span>
                </div>

                <div className="mt-5 rounded-xl bg-[#F8F6FD] p-5">
                  <div className="flex items-center gap-2 text-[10px] font-medium text-violet-700">
                    <BrainCircuit size={14} />
                    INTERVIEW ASSISTANT
                  </div>

                  <p className="mt-4 text-sm leading-7 text-[#51496C]">
                    Explain how you would approach designing a scalable REST API
                    for a recruitment platform.
                  </p>

                  <div className="mt-5 flex items-center gap-2">
                    <div className="grid h-8 w-8 place-items-center rounded-full bg-violet-100 text-violet-700">
                      <MessageSquare size={15} />
                    </div>
                    <p className="text-[10px] text-[#9992A9]">
                      Your response is being recorded...
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-[#ECE8F2] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-[#51496C]">
                      Session activity
                    </p>
                    <Clock3 size={15} className="text-[#9992A9]" />
                  </div>

                  <div className="mt-5 flex h-12 items-center gap-1.5">
                    {[25, 40, 30, 65, 45, 85, 55, 70, 35, 90, 50, 75, 40, 60, 30, 70, 45, 80, 35, 60].map((height, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-full bg-violet-400"
                        style={{
                          height: `${height}%`,
                          opacity: 0.45 + height / 200
                        }}
                      />
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[10px] text-[#9992A9]">
                    <span>Practice activity</span>
                    <span className="text-violet-600">00:42</span>
                  </div>
                </div>

                <p className="mt-4 text-center text-[9px] text-[#AAA4B8]">
                  Illustrative interview interface
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PERFORMANCE INSIGHTS */}

        <section className="bg-white py-24 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">

            <div className="rounded-2xl border border-[#ECE8F2] bg-white p-5 shadow-[0_20px_65px_rgba(48,36,90,0.06)] sm:p-7">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-medium tracking-wider text-[#9992A9]">
                    PERFORMANCE REPORT
                  </p>
                  <h3 className="mt-2 text-lg font-medium text-[#30245A]">
                    Candidate evaluation
                  </h3>
                </div>

                <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-600">
                  <BarChart3 size={20} />
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#F8F6FD] p-4">
                  <p className="text-[10px] text-[#89839B]">Total interviews</p>
                  <p className="mt-2 text-3xl font-normal text-[#30245A]">38</p>
                  <p className="mt-1 text-[9px] text-violet-600">+12% this month</p>
                </div>

                <div className="rounded-xl bg-[#F8F6FD] p-4">
                  <p className="text-[10px] text-[#89839B]">Average score</p>
                  <p className="mt-2 text-3xl font-normal text-[#30245A]">4.7</p>
                  <p className="mt-1 text-[9px] text-violet-600">Strong performance</p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[#ECE8F2] p-4">
                <p className="text-xs font-medium text-[#51496C]">
                  Evaluation breakdown
                </p>

                {[
                  ['Technical knowledge', 88],
                  ['Communication', 76],
                  ['Problem solving', 92],
                  ['Role suitability', 84]
                ].map(([label, value]) => (
                  <div key={label} className="mt-5">
                    <div className="mb-2 flex justify-between text-[10px] text-[#77728C]">
                      <span>{label}</span>
                      <span>{value}%</span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-[#EEEAF6]">
                      <div
                        className="h-full rounded-full bg-[#7657E8]"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[9px] text-[#AAA4B8]">
                Illustrative evaluation data
              </p>
            </div>

            <div>
              <SectionLabel>
                <BarChart3 size={13} /> PERFORMANCE INSIGHTS
              </SectionLabel>

              <h2 className="mt-6 text-3xl font-normal leading-tight tracking-[-0.045em] text-[#211B3B] sm:text-5xl">
                Turn candidate performance
                <span className="block text-[#7959E8]">into clear insights.</span>
              </h2>

              <p className="mt-6 text-sm leading-8 text-[#77728C] sm:text-base">
                Make recruitment decisions with structured feedback,
                assessment results and candidate performance comparisons.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  ['Structured evaluations', 'Review candidate performance with consistent criteria.'],
                  ['Candidate comparisons', 'Compare skills, results and interview feedback.'],
                  ['Progress monitoring', 'Keep track of candidate progress throughout hiring.']
                ].map(([title, description]) => (
                  <div key={title} className="flex gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-violet-50 text-violet-600">
                      <Check size={17} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#403467]">{title}</p>
                      <p className="mt-1 text-xs leading-6 text-[#89839B]">{description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={goToApp}
                className="mt-9 flex h-12 items-center gap-3 rounded-xl bg-[#7657E8] px-6 text-sm font-medium text-white transition hover:bg-[#6545D5]"
              >
                Explore Analytics <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* WORKFLOW */}

        <section id="workflow" className="bg-[#F8F6FD] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">

            <SectionHeading
              label="HOW IT WORKS"
              title={
                <>
                  From application
                  <span className="block text-[#7959E8]">to hiring decision.</span>
                </>
              }
              description="A connected process that helps teams manage the complete recruitment journey."
              centered
            />

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {workflow.map((step, index) => (
                <article
                  key={step.number}
                  className="rounded-2xl border border-[#EAE5F2] bg-white p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-violet-600">
                      {step.number}
                    </span>
                    {index !== workflow.length - 1 && (
                      <ArrowRight size={16} className="text-[#C4BBDD]" />
                    )}
                  </div>

                  <h3 className="mt-9 text-lg font-medium text-[#30245A]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs leading-7 text-[#89839B]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ROLES */}

        <section id="roles" className="bg-white py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">

            <SectionHeading
              label="BUILT FOR EVERYONE"
              title={
                <>
                  One platform.
                  <span className="block text-[#7959E8]">Different perspectives.</span>
                </>
              }
              description="Dedicated experiences for every person involved in the recruitment journey."
              centered
            />

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {roles.map(({ icon: Icon, title, description }, index) => (
                <article
                  key={title}
                  className="rounded-2xl border border-[#ECE8F2] bg-white p-6 transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100/50"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-violet-50 text-violet-700">
                    <Icon size={21} strokeWidth={1.6} />
                  </div>

                  <p className="mt-7 text-[10px] font-medium tracking-widest text-[#AAA4B8]">
                    0{index + 1}
                  </p>

                  <h3 className="mt-2 text-base font-medium text-[#30245A]">
                    {title}
                  </h3>

                  <p className="mt-3 text-xs leading-7 text-[#89839B]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}

        <section id="faq" className="bg-[#FAF9FD] py-24 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">

            <div>
              <SectionLabel>
                <MessageSquare size={13} /> SUPPORT
              </SectionLabel>

              <h2 className="mt-6 text-3xl font-normal tracking-[-0.045em] text-[#211B3B] sm:text-5xl">
                Frequently asked questions.
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-8 text-[#77728C]">
                Find answers to common questions about the INTERVUE platform,
                its features and recruitment workflow.
              </p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-[#EAE6F1] bg-white"
                >
                  <button
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? -1 : index)
                    }
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                    aria-expanded={activeFaq === index}
                  >
                    <span className="text-sm font-medium text-[#403467]">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={17}
                      className={`shrink-0 text-violet-600 transition-transform ${
                        activeFaq === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {activeFaq === index && (
                    <div className="border-t border-[#F0EDF5] px-5 py-4 text-xs leading-7 text-[#89839B]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}

        <section className="relative overflow-hidden bg-[#21183F] py-24 sm:py-28">
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-[110px]" />

          <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">

            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-white/10 text-[#C7B9FF]">
              <Zap size={24} strokeWidth={1.6} />
            </div>

            <p className="mt-7 text-[10px] font-medium uppercase tracking-[0.22em] text-[#B8A6FF]">
              THE FUTURE OF RECRUITMENT
            </p>

            <h2 className="mt-5 text-3xl font-normal leading-tight tracking-[-0.04em] text-white sm:text-5xl">
              Make every hiring decision
              <span className="block text-[#BBAAFF]">
                more informed.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm font-normal leading-8 text-white/60">
              Bring recruitment, assessments and interview preparation
              together with INTERVUE.
            </p>

            <button
              onClick={goToApp}
              className="mt-9 inline-flex h-12 items-center gap-3 rounded-xl bg-white px-7 text-sm font-medium text-[#493477] transition hover:-translate-y-0.5 hover:bg-[#F0EBFF]"
            >
              {user ? 'Open Workspace' : 'Get Started'}
              <ArrowUpRight size={17} />
            </button>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="bg-[#FAF9FD]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">

            <div>
              <Link to="/" className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#30245A] text-white">
                  <BriefcaseBusiness size={18} />
                </div>
                <span className="text-lg font-semibold tracking-tight text-[#30245A]">
                  INTERVUE
                </span>
              </Link>

              <p className="mt-5 max-w-xs text-xs leading-7 text-[#89839B]">
                AI-powered recruitment and intelligent interview management.
                One connected platform for the entire hiring journey.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-medium text-[#403467]">Platform</h4>
              <div className="mt-5 space-y-3 text-xs text-[#89839B]">
                <a href="#platform" className="block hover:text-violet-700">Overview</a>
                <a href="#features" className="block hover:text-violet-700">Features</a>
                <a href="#workflow" className="block hover:text-violet-700">Workflow</a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-medium text-[#403467]">Solutions</h4>
              <div className="mt-5 space-y-3 text-xs text-[#89839B]">
                <a href="#roles" className="block hover:text-violet-700">Candidates</a>
                <a href="#roles" className="block hover:text-violet-700">Recruiters</a>
                <a href="#roles" className="block hover:text-violet-700">Interviewers</a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-medium text-[#403467]">Account</h4>
              <div className="mt-5 space-y-3 text-xs text-[#89839B]">
                <Link to="/login" className="block hover:text-violet-700">Login</Link>
                <a href="#faq" className="block hover:text-violet-700">FAQs</a>
                <button onClick={goToApp} className="block hover:text-violet-700">
                  Get Started
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#EAE6F1] py-6 text-[10px] text-[#A29CAF] sm:flex-row">
            <p>© {new Date().getFullYear()} INTERVUE. All rights reserved.</p>
            <p>Intelligent Recruitment. Better Interviews.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
