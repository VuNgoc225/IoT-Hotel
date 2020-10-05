import React from 'react';
import {
  BrowserRouter as Router,
  Redirect,
  Route,
  Switch,
} from 'react-router-dom';
import WebSocket from './components/WebSocket/WebSocket';
import { Example } from './pages/examples';
import { Header } from './pages/headers';
import Home from './pages/Home';

function App() {
  return (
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
      </Switch>
    </Router>
  );
}

export default App;
