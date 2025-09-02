import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ProgressBar from './pages/Progress-bar';
import './App.css';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Welcome to My TypeScript React App</h1>
      <Button variant="default" className="mb-4">Click Me</Button>
      <Link to="/progress-bar" className="text-blue-500 hover:underline">Go to Progress Bar</Link>
    </div>
  );
};

const ProgressPage: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">Progress Bar Demo</h1>
      <ProgressBar completedTasks={3} totalTasks={5} />
      <Link to="/" className="mt-4 text-blue-500 hover:underline">Back to Home</Link>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/progress-bar" element={<ProgressPage />} />
    </Routes>
  );
};

export default App;
