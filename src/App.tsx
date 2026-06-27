/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Research from './pages/Research';
import People from './pages/People';
import News from './pages/News';
import Login from './pages/Login';
import Students from './pages/Students';

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="research" element={<Research />} />
              <Route path="people" element={<People />} />
              <Route path="news" element={<News />} />
              <Route path="login" element={<Login />} />
              
              <Route element={<ProtectedRoute />}>
                <Route path="students" element={<Students />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}

