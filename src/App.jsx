import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ChatPage from './pages/ChatPage';
import MemoryPage from './pages/MemoryPage';
import DiagnosticPage from './pages/DiagnosticPage';

function App() {
return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<ChatPage />} />
          <Route path="memory" element={<MemoryPage />} />
          <Route path="diagnostics" element={<DiagnosticPage />} />
        </Route>
      </Routes>
    </Router>
  );
  
}

export default App
