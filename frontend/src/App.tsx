import React from 'react';
import { Home } from './pages/Home'
import WebSocket from './components/WebSocket/WebSocket'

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
