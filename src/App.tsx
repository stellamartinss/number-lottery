import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LotteryProvider } from './context/LotteryContext';
import ManagerPage from './pages/ManagerPage';
import DisplayPage from './pages/DisplayPage';

function App() {
  return (
    <LotteryProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/manager" replace />} />
          <Route path="/manager" element={<ManagerPage />} />
          <Route path="/display" element={<DisplayPage />} />
        </Routes>
      </BrowserRouter>
    </LotteryProvider>
  );
}

export default App;
