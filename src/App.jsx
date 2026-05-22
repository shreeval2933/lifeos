import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Goals from './pages/Goals';
import Activities from './pages/Activities';
import Finance from './pages/Finance';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="goals" element={<Goals />} />
        <Route path="activities" element={<Activities />} />
        <Route path="finance" element={<Finance />} />
      </Route>
    </Routes>
  );
}

export default App;
