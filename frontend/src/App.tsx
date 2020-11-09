import React from 'react';
import {
  BrowserRouter as Router,
  Redirect,
  Route,
  Switch,
} from 'react-router-dom';
import RealRoomPage from './pages/real-room/lazy';
import RoomPage from './pages/room/lazy';
import './app.scss';

function App() {
  return (
    <div className="main-container">
      <Router>
        <Switch>
          <Route exact path="/test">
          </Route>
          <Redirect exact from="/examples" to="/examples/collapse" />
          <Route path="/mock">
            <div className="">
              <RoomPage />
            </div>
          </Route>
          <Route path="/">
            <div className="">
              <RealRoomPage />
            </div>
          </Route>
        </Switch>
      </Router>
    </div>
  );
}

export default App;
