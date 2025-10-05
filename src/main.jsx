import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import App from './App.jsx';
import Home from './home.jsx'; 
import Offline from './pages/Offline.jsx';
import Offlinetwo from './pages/Offlinetwo.jsx';
import Mirror from './pages/Mirror.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/home" element={<Home />} />
        <Route path="/offline" element={<Offline />} />
        <Route path="/offlinetwo" element={<Offlinetwo />} />
        <Route path="/mirror" element={<Mirror />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
