import React from 'react';
import WebSocket from './components/WebSocket/WebSocket'
import Home from './pages/Home'

function App() {
  return (
    <div className="">
      <nav className="h-120 py-4 bg-blue-500 flex justify-center">
        <a href="/">
          <img className="h-10" src="/logo-mansion.png" alt="Logo" />
        </a>
      </nav>
      <WebSocket />
      <Home />
    </div>
  );
}

export default App;
