import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MisesAJour from './pages/MisesAJour';
import Recrutement from './pages/Recrutement';
import RapportsStaff from './pages/RapportsStaff';
import RapportsAnimation from './pages/RapportsAnimation';
import RapportsIncident from './pages/RapportsIncident';
import Rec from './pages/Rec';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mises-a-jour" element={<MisesAJour />} />
          <Route path="/recrutement" element={<Recrutement />} />
          <Route path="/rapports-staff" element={<RapportsStaff />} />
          <Route path="/rapports-animation" element={<RapportsAnimation />} />
          <Route path="/rapports-incident" element={<RapportsIncident />} />
          <Route path="/rec" element={<Rec />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
