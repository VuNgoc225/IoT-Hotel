import React from 'react';
import { NavLink } from 'react-router-dom';

export function Header() {
  return (
    <nav className="h-120 py-4 bg-blue-500 flex justify-center">
      <NavLink to="/">
        <img className="h-10" src={process.env.REACT_APP_PUBLIC_URL + "/logo-mansion.png"} alt="Logo" />
      </NavLink>
    </nav>
  );
}
