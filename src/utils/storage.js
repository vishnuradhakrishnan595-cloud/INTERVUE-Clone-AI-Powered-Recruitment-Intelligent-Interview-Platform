export const KEYS = {
  users:'intervue_users', session:'intervue_session', companies:'intervue_companies', jobs:'intervue_jobs',
  candidates:'intervue_candidates', applications:'intervue_applications', assessments:'intervue_assessments',
  results:'intervue_results', interviews:'intervue_interviews', evaluations:'intervue_evaluations',
  notifications:'intervue_notifications', settings:'intervue_settings'
};

export const getData = (key, fallback=[]) => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
};
export const setData = (key, value) => localStorage.setItem(key, JSON.stringify(value));
export const removeData = key => localStorage.removeItem(key);
