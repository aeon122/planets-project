import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import { AuthProvider, useAuth, RequireAuth } from './auth.jsx';

function RoutesWithAuth() {
  const { username } = useAuth();
  return (
    <Routes>
      <Route path='/' element={username ? <Navigate to='/dashboard' replace/> : <Login/>} />
      <Route path='/register' element={<Register/>} />
      <Route path='/dashboard' element={<RequireAuth><Dashboard/></RequireAuth>} />
      <Route path='*' element={<Navigate to='/' replace/>} />
    </Routes>
  );
}

function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <RoutesWithAuth/>
      </BrowserRouter>
    </AuthProvider>
  );
}

createRoot(document.getElementById('root')).render(<App />);
