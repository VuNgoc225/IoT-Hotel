import React from "react";
import {
    BrowserRouter as Router,
    Switch,
    Route,
    NavLink,
} from "react-router-dom";
import { CollapseExample } from "./collapse";
import { ToggleExample } from "./toggle";

export function Example() {
    return (
        <Router>
            <div className="flex bg-gray-200">
                <div className="flex-1 text-gray-700 text-center bg-gray-400 px-4 py-2 m-2">
                    <NavLink
                        to="/examples/collapse"
                        activeClassName="bg-blue-500 text-white"
                        className="button bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded"
                    >
                        Collapse
                    </NavLink>
                </div>
                <div className="flex-1 text-gray-700 text-center bg-gray-400 px-4 py-2 m-2">
                    <NavLink
                        to="/examples/toggle"
                        activeClassName="bg-blue-500 text-white"
                        className="button bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded"
                    >
                        Toggle
                    </NavLink>
                </div>
            </div>
            <Switch>
                <Route path="/examples/collapse">
                    <CollapseExample />
                </Route>
                <Route path="/examples/toggle">
                    <ToggleExample />
                </Route>
            </Switch>
        </Router>
    );
}
