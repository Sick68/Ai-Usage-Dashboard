import Sidebar from './Components/Sidebar'
import Header from './Components/Header'
import React from 'react'
import Dashboard from './Components/Dashboard'

import './App.css'

function App() {


  return (
    <>
    <div className = "min-h-screen bg-slate-100 ">
    <Header/>
    <div className = "flex min-h-[calc(100vh-64px)]">
    <Sidebar/>
    <main className = "flex-1 p-6">
    <Dashboard/>
    </main>
    </div>
    </div>
    </>
  )
}

export default App
