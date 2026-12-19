import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import AppLayout from './layouts/AppLayout';
import { Login, Register } from './pages/AuthPages';
import { Dashboard } from './pages/Dashboards';
import { JobsPage,CandidatesPage,ApplicationsPage,InterviewsPage,AssessmentsPage,PracticePage,AdminManagementPage,GenericPage } from './pages/FeaturePages';
import ProfileSettingsPage from './pages/ProfileSettingsPage';
import GuestPage from './pages/GuestPage';

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<GuestPage/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route element={<ProtectedRoute><AppLayout/></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/jobs" element={<JobsPage/>}/>
            <Route path="/candidates" element={<CandidatesPage/>}/>
            <Route path="/applications" element={<ApplicationsPage/>}/>
            <Route path="/interviews" element={<InterviewsPage/>}/>
            <Route path="/assessments" element={<AssessmentsPage/>}/>
            <Route path="/practice" element={<PracticePage/>}/>
            <Route path="/profile" element={<ProfileSettingsPage/>}/>
            <Route path="/settings" element={<ProfileSettingsPage settings admin/>}/>
            <Route path="/notifications" element={<ProfileSettingsPage notifications/>}/>
            <Route path="/companies" element={<AdminManagementPage type="companies"/>}/>
            <Route path="/users" element={<AdminManagementPage type="users"/>}/>
            <Route path="/company-profile" element={<ProfileSettingsPage/>}/>
            <Route path="/team" element={<AdminManagementPage type="users"/>}/>
            <Route path="/analytics" element={<GenericPage title="Recruitment analytics" subtitle="Hiring funnel and workforce insights"/>}/>
            <Route path="/history" element={<InterviewsPage/>}/>
          </Route>
          <Route path="*" element={<Navigate to="/" replace/>}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
