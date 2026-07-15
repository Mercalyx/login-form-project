import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Success from './components/Success';
import './App.css';

function App() {
  return (
    <div className="content-section container p-4">
      <h1 className="mb-4">Login</h1>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </div>
  );
}

export default App;
