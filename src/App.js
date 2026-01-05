import React from 'react';
import Navbar from './Navbar';
import Home from './Home';
import Detect from './Detect';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Navbar Component */}
      <Navbar />

      {/* Header */}
      <header className="app-header">Fake Instagram Detector</header>

      {/* Main container */}
      <div className="container">
        <h2>Check Accounts, Comments & Posts</h2>
        <button>Start Detection</button>
      </div>

      {/* Other components */}
      <Home />
      <Detect />
    </div>
  );
}

export default App;

