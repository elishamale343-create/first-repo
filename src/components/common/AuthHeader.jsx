import React from 'react';
import logo from "../../assets/coinbaseLogoNavigation-4.svg";
import { Link } from 'react-router-dom';

export default function AuthHeader() {
  return (
    <header className="auth-header">
      <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
        <img
          src={logo}
          alt="Coinbase"
          style={{ height: '36px', width: 'auto', filter: 'brightness(0) invert(1)' }}
        />
      </Link>
    </header>
  );
}
