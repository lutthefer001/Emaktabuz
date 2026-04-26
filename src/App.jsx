import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Dashboard } from './pages/Dashboard';
import { AdminPanel } from './pages/AdminPanel';
import { GradingBoard } from './pages/GradingBoard';
import { Login } from './pages/Login';
import { Settings } from './pages/Settings';
import { Trainer } from './pages/Trainer';

function App() {
  return (
    <DataProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />

            {/* Dashboard ruxsat hamma kirganlarga (student, teacher, admin) */}
            <Route path="/" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

            {/* AdminPanel faqat adminlarga ruxsat */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminPanel />
              </ProtectedRoute>
            } />

            {/* GradingBoard faqat teacher va adminlarga ruxsat */}
            <Route path="/grading" element={
              <ProtectedRoute allowedRoles={['admin', 'teacher', 'student']}>
                <GradingBoard />
              </ProtectedRoute>
            } />

            <Route path="/settings" element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            } />

            <Route path="/trainer" element={
              <ProtectedRoute allowedRoles={['admin', 'teacher', 'student']}>
                <Trainer />
              </ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </DataProvider>
  );
}

export default App;
