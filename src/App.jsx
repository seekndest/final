import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import LiveDrop from './components/LiveDrop';
import CaseList from './components/CaseList';
import CaseOpen from './components/CaseOpen';
import Register from './components/Register';
import Inventory from './components/Inventory';
import ElenaAd from './components/ElenaAd';
import MoneyGame from './components/MoneyGame';
import "./App.css";

function App() {
  const [isGameOpen, setIsGameOpen] = useState(false);

  return (
    <Router>
      <Header onOpenGame={() => setIsGameOpen(true)} />
      <Routes>
        <Route path="/" element={<><LiveDrop /><CaseList /></>} />
        <Route path="/case/:id" element={<CaseOpen />} />
        <Route path="/register" element={<Register />} />
        <Route path="/inventory" element={<Inventory />} />
      </Routes>
      
      {isGameOpen && <MoneyGame onClose={() => setIsGameOpen(false)} />}
      <ElenaAd />
    </Router>
  );
}
export default App;