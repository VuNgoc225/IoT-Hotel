import React from 'react';
import {
  BrowserRouter as Router,
  Redirect,
  Route,
  Switch,
} from 'react-router-dom';
import WebSocket from './components/WebSocket/WebSocket';
import { Example } from './pages/examples';
import { Header } from './pages/header';
import Home from './pages/Home';
import RealRoomPage from './pages/real-room/lazy';
import RoomPage from './pages/room/lazy';
import './app.scss';

function App() {
  return (
    <div className="main-container">
      <Router>
        <Header />
        <Switch>
          <Route exact path="/">
            <div className="">
              <WebSocket />
              <Home />
            </div>
          </Route>
          <Redirect exact from="/examples" to="/examples/collapse" />
          <Route path="/examples">
            <div className="">
              <Example />
            </div>
          </Route>
          <Route path="/room">
            <div className="">
              <RoomPage />
            </div>
          </Route>
          <Route path="/real-room">
            <div className="">
              <WebSocket />
              <RealRoomPage />
            </div>
          </Route>
        </Switch>
      </Router>
    </div>
  );
}

export default App;
