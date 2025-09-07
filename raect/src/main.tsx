import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.tsx'
//import Card from './Card.tsx';
import Cube from './Cube.tsx';
import Clock from './Clock.tsx';
import Disk from './Disk.tsx';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Card />*/} 
   <Cube />
    <Clock />
    <Disk />
  
   
     </StrictMode>,
);

