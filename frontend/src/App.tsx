import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './App.css'

function App() {
  const x = 10;
  return ({x});
}

export default AppcreateRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)

