import React, { useState } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

function App() {
  const [activeSection, setActiveSection] = useState('profile');

  const handleSectionChange = (section: string) => {
    console.log('App: Changing section to:', section);
    setActiveSection(section);
  };

  return (
    <div className='app-container'>
      <Navbar />
      <div className='main-layout'>
        <Sidebar 
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
        />
        <Dashboard activeSection={activeSection} />
      </div>
    </div>
  );
}

export default App;
