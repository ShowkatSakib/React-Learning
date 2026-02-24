import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap';
import 'bootstrap/dist/css/bootstrap.css';
import 'milligram/dist/milligram.css'
import './index.css'

//Wrap App With Provider
import UndoRedoProvider from './context/UndoRedoProvider.jsx';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UndoRedoProvider>
      <App />
    </UndoRedoProvider>
  </StrictMode>
)
