import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { FlyDollar } from './FlyDollar';
import './styles.css';
createRoot(document.getElementById('root')!).render(<StrictMode><FlyDollar /></StrictMode>);
