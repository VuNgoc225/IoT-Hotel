import React from 'react';
import logo from './logo.svg';
import './App.css';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';

function App() {
  return (
    <div className="App">
      <Navbar bg="primary" variant="dark">
        <Navbar.Brand href="#home">
          <img
            alt=""
            src="/logo-mansion.png"
            width="30"
            height="30"
            className="d-inline-block align-top"
          />{' '}
          Mansion Smart Hotel
        </Navbar.Brand>
      </Navbar>
    </div>
  );
}

export default App;
