import React from 'react';
import ReactDOM from 'react-dom/client';
import { HomePage } from './HomePage';
import './home.css';

document.documentElement.classList.remove('no-js');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HomePage />
  </React.StrictMode>,
);
