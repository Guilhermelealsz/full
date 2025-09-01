import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ListarAgenda from './pages/ListarAgenda'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ListarAgenda />
  </StrictMode>,
)
