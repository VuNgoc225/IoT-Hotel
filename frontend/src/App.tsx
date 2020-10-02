import React from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';

import Home from './pages/Home';
import { Header } from './pages/headers';
import { Example } from './pages/examples';

import WebSocket from './components/WebSocket/WebSocket';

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
