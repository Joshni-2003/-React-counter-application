import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Counter from './Components/Counter'
// import Counter from './App'

// import  { React } from './App.jsx'
// import Greeting from './App.jsx'



createRoot(document.getElementById('root')).render(
  
    <>
    <Counter/>
    </>
  
 
)
