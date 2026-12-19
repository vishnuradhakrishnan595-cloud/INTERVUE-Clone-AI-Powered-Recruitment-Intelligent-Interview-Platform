import { KEYS, getData, setData } from '../utils/storage';

export const demoAccounts = [
  {id:'u1', name:'Alex Morgan', email:'super@intervue.com', password:'Demo@123', role:'Super Admin', company:'INTERVUE', active:true, avatar:''},
  {id:'u2', name:'Sarah Chen', email:'admin@intervue.com', password:'Demo@123', role:'Company Admin', company:'Northstar Labs', active:true, avatar:''},
  {id:'u3', name:'David Kim', email:'hr@intervue.com', password:'Demo@123', role:'HR / Recruiter', company:'Northstar Labs', active:true, avatar:''},
  {id:'u4', name:'Emma Wilson', email:'interviewer@intervue.com', password:'Demo@123', role:'Interviewer', company:'Northstar Labs', active:true, avatar:''},
  {id:'u5', name:'Riya Patel', email:'candidate@intervue.com', password:'Demo@123', role:'Candidate', company:'', active:true, avatar:''},
];

const companies = [
  {id:'c1', name:'Northstar Labs', industry:'Technology', employees:245, status:'Active', plan:'Enterprise'},
  {id:'c2', name:'Meridian Finance', industry:'Fintech', employees:118, status:'Active', plan:'Growth'},
  {id:'c3', name:'Atlas Health', industry:'Healthcare', employees:86, status:'Inactive', plan:'Growth'},
];

const jobs = [
  {id:'j1', title:'Senior Frontend Engineer', department:'Engineering', location:'Bangalore, India', type:'Full-time', level:'Senior', salary:'₹18L–₹28L', description:'Build polished, scalable recruitment experiences.', skills:['React','JavaScript','TypeScript','CSS'], responsibilities:['Own UI architecture','Mentor engineers','Improve performance'], requirements:['5+ years frontend experience','Strong React knowledge'], deadline:'2027-01-30', status:'Open', companyId:'c1', applicants:24},
  {id:'j2', title:'Product Designer', department:'Design', location:'Remote', type:'Full-time', level:'Mid-level', salary:'₹12L–₹20L', description:'Create intuitive workflows for recruiters and candidates.', skills:['Figma','UX Research','Prototyping','Design Systems'], responsibilities:['Design end-to-end flows','Partner with product'], requirements:['3+ years product design','Portfolio of SaaS work'], deadline:'2027-02-15', status:'Open', companyId:'c1', applicants:18},
  {id:'j3', title:'Backend Engineer', department:'Engineering', location:'Hyderabad, India', type:'Contract', level:'Mid-level', salary:'₹14L–₹22L', description:'Develop reliable APIs and data pipelines.', skills:['Node.js','SQL','REST','Docker'], responsibilities:['Build APIs','Design database models'], requirements:['3+ years backend experience'], deadline:'2027-02-28', status:'Open', companyId:'c1', applicants:31},
];

const candidates = [
  {id:'ca1', name:'Riya Patel', email:'candidate@intervue.com', phone:'+91 98765 43210', role:'Frontend Developer', experience:'4 years', skills:['React','JavaScript','CSS','Redux','TypeScript'], status:'Shortlisted', resume:'Riya_Patel_Resume.pdf', location:'Bangalore'},
  {id:'ca2', name:'Marcus Lee', email:'marcus@example.com', phone:'+1 415 555 0193', role:'Product Designer', experience:'5 years', skills:['Figma','UX Research','Prototyping','Design Systems'], status:'Screening', resume:'Marcus_Lee_Resume.pdf', location:'Seattle'},
  {id:'ca3', name:'Aisha Khan', email:'aisha@example.com', phone:'+971 50 123 4567', role:'Backend Engineer', experience:'3 years', skills:['Node.js','SQL','Docker','REST'], status:'Interview', resume:'Aisha_Khan_Resume.pdf', location:'Dubai'},
  {id:'ca4', name:'Noah Williams', email:'noah@example.com', phone:'+44 20 7946 0123', role:'Frontend Developer', experience:'2 years', skills:['React','HTML','CSS'], status:'Rejected', resume:'Noah_Williams_Resume.pdf', location:'London'},
];

const applications = [
  {id:'a1', candidateId:'ca1', jobId:'j1', status:'Interview', appliedAt:'2026-12-12', screening:82},
  {id:'a2', candidateId:'ca2', jobId:'j2', status:'Screening', appliedAt:'2026-12-15', screening:76},
  {id:'a3', candidateId:'ca3', jobId:'j3', status:'Shortlisted', appliedAt:'2026-12-17', screening:91},
  {id:'a4', candidateId:'ca4', jobId:'j1', status:'Rejected', appliedAt:'2026-12-10', screening:48},
];

const interviews = [
  {id:'i1', candidateId:'ca1', interviewerId:'u4', jobId:'j1', date:'2026-12-22', time:'10:30', type:'Technical', status:'Upcoming', meeting:'Google Meet', details:'React architecture and system design'},
  {id:'i2', candidateId:'ca3', interviewerId:'u4', jobId:'j3', date:'2026-12-18', time:'14:00', type:'Technical', status:'Completed', meeting:'Zoom', details:'Backend API discussion'},
];

const assessments = [
  {id:'as1', title:'Aptitude Fundamentals', category:'Aptitude', duration:20, questions:[]},
  {id:'as2', title:'React Technical Assessment', category:'Technical', duration:30, questions:[]},
];

const assessmentQuestions = {
  Aptitude:[
    {id:1, question:'A train travels 180 km in 3 hours. What is its average speed?', options:['45 km/h','60 km/h','90 km/h','120 km/h'], answer:1},
    {id:2, question:'If 20% of 250 is 50, what is 15% of 250?', options:['25','35','37.5','40'], answer:2},
    {id:3, question:'Complete the series: 3, 6, 12, 24, ?', options:['36','42','48','56'], answer:2},
  ],
  Technical:[
    {id:1, question:'Which React hook manages local component state?', options:['useMemo','useState','useEffect','useRef'], answer:1},
    {id:2, question:'What does the virtual DOM improve?', options:['Database queries','UI update efficiency','Server speed','CSS parsing'], answer:1},
    {id:3, question:'Which array method creates a new transformed array?', options:['forEach','find','map','some'], answer:2},
  ]
};

export const initializeDemoData = (force=false) => {
  if (force) Object.values(KEYS).forEach(k => localStorage.removeItem(k));
  if (!getData(KEYS.users, null)) setData(KEYS.users, demoAccounts);
  if (!getData(KEYS.companies, null)) setData(KEYS.companies, companies);
  if (!getData(KEYS.jobs, null)) setData(KEYS.jobs, jobs);
  if (!getData(KEYS.candidates, null)) setData(KEYS.candidates, candidates);
  if (!getData(KEYS.applications, null)) setData(KEYS.applications, applications);
  if (!getData(KEYS.interviews, null)) setData(KEYS.interviews, interviews);
  if (!getData(KEYS.assessments, null)) setData(KEYS.assessments, assessments);
  if (!getData(KEYS.results, null)) setData(KEYS.results, []);
  if (!getData(KEYS.evaluations, null)) setData(KEYS.evaluations, []);
  if (!getData(KEYS.notifications, null)) setData(KEYS.notifications, [
    {id:'n1', title:'New application received', message:'Riya Patel applied for Senior Frontend Engineer', type:'application', read:false, createdAt:'2026-12-18T10:20:00'},
    {id:'n2', title:'Interview scheduled', message:'Technical interview for Riya Patel', type:'interview', read:false, createdAt:'2026-12-17T14:30:00'},
  ]);
  if (!getData(KEYS.settings, null)) setData(KEYS.settings, {emailNotifications:true, interviewAlerts:true, applicationAlerts:true});
};

export { assessmentQuestions };
