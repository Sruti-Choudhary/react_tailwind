import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.tsx'
//import Card from './Card.tsx';
//import Cube from './Cube.tsx';
//import Clock from './Clock.tsx';
//import Disk from './Disk.tsx';
//import Home from './home.tsx';
//import Landingpage from './Landingpage';
//import Schedule from './Schedule.tsx';
//import BirthdayCall from './BirthdayCall';
//import MainRouter from './MainRouter.tsx';
//import App from './App.tsx';
import Git from './git.tsx';
//import DropoutApp from './dropout/DropoutApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
   {/*} <App /> 
    {/* <Card />*/} 
    {/* <Cube />
    <Clock />
    <Disk /> 
 
   {/*  <Schedule /> */}

   {/* <Landingpage /> */}
   {/* <BirthdayCall /> */}
  {/*    <MainRouter/> />
    <App /> 
      {/*<Home /> */}
    
     {/*<DropoutApp />*/}
      <Git /> 
    </StrictMode>,
);


