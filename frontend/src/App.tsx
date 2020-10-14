import React from 'react';
import {
  BrowserRouter as Router,
  Redirect,
  Route,
  Switch,
} from 'react-router-dom';
import WebSocket from './components/WebSocket/WebSocket';
import RealRoomPage from './pages/real-room/lazy';
import RoomPage from './pages/room/lazy';
import './app.scss';

function App() {
  return (
    <div className="main-container">
      <Router>
        <Switch>
          <Route exact path="/test">
            <div className="">
              <WebSocket />
            </div>
          </Route>
          <Redirect exact from="/examples" to="/examples/collapse" />
          <Route path="/mock">
            <div className="">
              <RoomPage />
            </div>
          </Route>
          <Route path="/">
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
