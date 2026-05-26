import { useState } from 'react';
import Header from './components/Header';
import MainContainer from './components/MainContainer';

function App() {
  // Data to be passed down (Parent → Children)
  const userData = {
    name: "Frieren",
    role: "Frontend Developer",
    avatar: "👩‍💻",
    joinDate: "May 2025"
  };

  const stats = [
    { label: "Projects", value: 12 },
    { label: "Tasks", value: 34 },
    { label: "Points", value: 2450 }
  ];

  return (
    <div className="app">
      <Header user={userData} />
      <MainContainer user={userData} stats={stats} />
    </div>
  );
}

export default App;