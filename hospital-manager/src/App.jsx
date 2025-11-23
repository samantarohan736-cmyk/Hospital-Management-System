import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import PatientPortal from './pages/PatientPortal';

const App = () => {
  // Initialize patients from localStorage if available
  const [patients, setPatients] = useState(() => {
    const savedPatients = localStorage.getItem('patients');
    return savedPatients ? JSON.parse(savedPatients) : [];
  });

  // Save patients to localStorage whenever the list changes
  React.useEffect(() => {
    localStorage.setItem('patients', JSON.stringify(patients));
  }, [patients]);

  const addPatient = (patient) => {
    setPatients([patient, ...patients]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/home"
          element={<Home patients={patients} addPatient={addPatient} />}
        />
        <Route
          path="/patient"
          element={<PatientPortal patients={patients} />}
        />
      </Routes>
    </Router>
  );
};

export default App;
